import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";

/* -------------------------------------------------------------------------- */
/*  Types                                                                     */
/* -------------------------------------------------------------------------- */

/** Paper + ink pairs. Add or tweak freely. */
export const NOTE_COLORS = {
  blue: { paper: "#2166FF", ink: "#F4F2EC" },
  cream: { paper: "#F4F2EC", ink: "#0D0F14" },
  mint: { paper: "#21FFAA", ink: "#0D0F14" },
} as const;

export type NoteColor = keyof typeof NOTE_COLORS;

/** Position/size of a note in one layout. fx / fy are 0..1 of the free space. */
export interface NoteLayout {
  /** 0 = flush left, 1 = flush right (of the space the note can travel in) */
  fx: number;
  /** 0 = flush top, 1 = flush bottom */
  fy: number;
  /** Width as a % of the section width (cqw) */
  width?: number;
  rotate?: number;
  hidden?: boolean;
}

export interface StickyNoteData extends NoteLayout {
  id: string;
  color: NoteColor;
  /** Main text, top-left (editable) */
  text: string;
  /** Small label, bottom-right */
  label?: string;
  /** Floating white caption that travels with the note (wide layout only) */
  caption?: string;
  captionSide?: "left" | "right";
  /** Adds a faint resting glow */
  glow?: boolean;
  /** height / width. Defaults to 1 (square) */
  ratio?: number;
  /** Overrides used below the compact breakpoint (phones + tablets) */
  compact?: Partial<NoteLayout>;
}

export interface StickyNotesProps {
  notes?: StickyNoteData[];
  className?: string;
  /** Below this viewport width the `compact` layout is used. Default 1024 */
  compactBelow?: number;
  /** Load Inter from Google Fonts. Set false if your project already loads it. Default true */
  loadFont?: boolean;
}

/* -------------------------------------------------------------------------- */
/*  Default content (edit / replace via the `notes` prop)                     */
/* -------------------------------------------------------------------------- */

export const defaultNotes: StickyNoteData[] = [
  {
    id: "problem",
    color: "cream",
    text: "Technology should be intuitive, inclusive, and accessible to as many people as possible.",
    label: "Design for Everyone",
    caption: "“Your users' point of view”",
    glow: true,
    fx: 0.05,
    fy: 0.1,
    width: 12,
    rotate: -6,
    compact: { fx: 0.04, fy: 0.02, width: 40 },
  },
  {
    id: "ideas",
    color: "blue",
    text: "Everything should serve a meaningful objective.",
    label: "Build with Purpose",
    fx: 0.17,
    fy: 0.47,
    width: 11.5,
    rotate: 8,
    compact: { hidden: true },
  },
  {
    id: "constraints",
    color: "mint",
    text: "Create solutions with scalability and adaptability in mind, ready for what comes next.",
    label: "Grow Beyond Limits",
    caption: "“Be ready for what comes next”",
    fx: 0.04,
    fy: 0.78,
    width: 12,
    rotate: 9,
    compact: { fx: 0.05, fy: 0.98, width: 38, rotate: 7 },
  },
  {
    id: "feedback",
    color: "mint",
    text: "Treat feedback and criticism as opportunities to refine, rethink, and do better.",
    label: "Improve Through Iteration",
    caption: "“The real work starts after launch.”",
    captionSide: "left",
    glow: true,
    fx: 0.95,
    fy: 0.08,
    width: 12,
    rotate: 9,
    compact: { fx: 0.96, fy: 0.02, width: 36, rotate: 8 },
  },
  {
    id: "iterate",
    color: "cream",
    text: "Recognize that there is always room to improve, regardless of how much experience you have",
    label: "Learn Without Complacency",
    fx: 0.84,
    fy: 0.46,
    width: 11.5,
    rotate: -10,
    compact: { hidden: true },
  },
  {
    id: "delivery",
    color: "blue",
    text: " A solution should not only work well but also make sense and feel natural to the people using it.",
    label: "Balance Function and Form",
    caption: "“I didn’t see the button.”",
    captionSide: "left",
    fx: 0.96,
    fy: 0.8,
    width: 12,
    rotate: -5,
    compact: { fx: 0.95, fy: 0.98, width: 36, rotate: -5 },
  },
  {
    id: "hint",
    color: "blue",
    text: "Approach every challenge with an open mind and the willingness to explore better possibilities.",
    label: "Stay Curious, Keep Creating",
    fx: 0.5,
    fy: 0.97,
    width: 9,
    rotate: 5,
    compact: { hidden: true },
  },
];

/* -------------------------------------------------------------------------- */
/*  Helpers                                                                   */
/* -------------------------------------------------------------------------- */

const CORNER = "clamp(10px, 1em, 14px)"; // rounded paper corners
const PAD = 16; // px of breathing room from the section edges (also keeps rotated corners from clipping)
const KEY_STEP = 0.03;
const MAX_TILT = 10; // degrees of 3D tilt
const FONT =
  'Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
const INTER_CSS =
  "@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');";

const clamp = (n: number, lo: number, hi: number) =>
  Math.min(hi, Math.max(lo, n));
const clamp01 = (n: number) => clamp(n, 0, 1);
const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

type Pos = { fx: number; fy: number };
type Layout = "wide" | "compact";
/** rx / ry in degrees, px / py = light position in % of the paper */
type Tilt = { id: string; rx: number; ry: number; px: number; py: number };

function useIsCompact(breakpoint: number) {
  const query = `(max-width: ${breakpoint - 1}px)`;
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

function resolve(note: StickyNoteData, layout: Layout) {
  const c = layout === "compact" ? note.compact : undefined;
  return {
    fx: c?.fx ?? note.fx,
    fy: c?.fy ?? note.fy,
    width: c?.width ?? (layout === "compact" ? 38 : (note.width ?? 12)),
    rotate: c?.rotate ?? note.rotate ?? 0,
    hidden: c?.hidden ?? false,
  };
}

function PencilIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[58%] w-[58%]"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25Zm17.71-10.21a1 1 0 0 0 0-1.42l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.82Z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[58%] w-[58%]"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Component                                                                 */
/* -------------------------------------------------------------------------- */

export default function StickyNotes({
  notes = defaultNotes,
  className = "",
  compactBelow = 1024,
  loadFont = true,
}: StickyNotesProps) {
  const compact = useIsCompact(compactBelow);
  const layout: Layout = compact ? "compact" : "wide";

  const canvasRef = useRef<HTMLDivElement>(null);
  const settleTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  const drag = useRef<{
    id: string;
    startX: number;
    startY: number;
    lastX: number;
    lastY: number;
    start: Pos;
    freeW: number;
    freeH: number;
  } | null>(null);

  // Moved positions are kept per layout so rotating a tablet doesn't lose them.
  const [moved, setMoved] = useState<Record<Layout, Record<string, Pos>>>({
    wide: {},
    compact: {},
  });
  const [edits, setEdits] = useState<Record<string, string>>({});
  const [editingId, setEditingId] = useState<string | null>(null);
  // Last id = frontmost
  const [order, setOrder] = useState<string[]>(() => notes.map((n) => n.id));
  const [activeId, setActiveId] = useState<string | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [tilt, setTilt] = useState<Tilt | null>(null);

  const posOf = (note: StickyNoteData): Pos =>
    moved[layout][note.id] ?? {
      fx: resolve(note, layout).fx,
      fy: resolve(note, layout).fy,
    };

  const bringToFront = useCallback((id: string) => {
    setOrder((o) =>
      o[o.length - 1] === id ? o : [...o.filter((x) => x !== id), id],
    );
    setActiveId(id);
  }, []);

  const setPos = useCallback(
    (id: string, pos: Pos) =>
      setMoved((m) => ({ ...m, [layout]: { ...m[layout], [id]: pos } })),
    [layout],
  );

  // Deselect when clicking anywhere that is not a note
  useEffect(() => {
    const onDown = (e: globalThis.PointerEvent) => {
      if (!(e.target as HTMLElement).closest?.("[data-sticky-note]")) {
        setActiveId(null);
      }
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);

  useEffect(() => () => clearTimeout(settleTimer.current), []);

  /* ---------------------------- edit handlers ------------------------------ */

  const textOf = (n: StickyNoteData) => edits[n.id] ?? n.text;

  const toggleEdit = (note: StickyNoteData) => {
    if (editingId === note.id) {
      setEdits((m) => ({ ...m, [note.id]: textOf(note).trim() || note.text }));
      setEditingId(null);
    } else {
      bringToFront(note.id);
      setEditingId(note.id);
    }
  };

  /* ---------------------------- pointer handlers --------------------------- */

  const onPointerDown = (
    e: PointerEvent<HTMLDivElement>,
    note: StickyNoteData,
  ) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    // Buttons and the text editor must not start a drag
    if ((e.target as HTMLElement).closest("[data-no-drag]")) return;
    const el = e.currentTarget;
    const canvas = canvasRef.current;
    if (!canvas) return;

    el.setPointerCapture(e.pointerId);
    bringToFront(note.id);
    setDraggingId(note.id);

    drag.current = {
      id: note.id,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastY: e.clientY,
      start: posOf(note),
      freeW: Math.max(1, canvas.clientWidth - el.offsetWidth - PAD * 2),
      freeH: Math.max(1, canvas.clientHeight - el.offsetHeight - PAD * 2),
    };
  };

  const onPointerMove = (
    e: PointerEvent<HTMLDivElement>,
    note: StickyNoteData,
  ) => {
    const d = drag.current;

    // Dragging: move the note and lean it in the direction of travel
    if (d) {
      setPos(d.id, {
        fx: clamp01(d.start.fx + (e.clientX - d.startX) / d.freeW),
        fy: clamp01(d.start.fy + (e.clientY - d.startY) / d.freeH),
      });
      if (!reducedMotion()) {
        const vx = e.clientX - d.lastX;
        const vy = e.clientY - d.lastY;
        d.lastX = e.clientX;
        d.lastY = e.clientY;
        setTilt((t) => ({
          id: d.id,
          ry: clamp((t?.ry ?? 0) * 0.5 + vx * 0.9, -MAX_TILT, MAX_TILT),
          rx: clamp((t?.rx ?? 0) * 0.5 - vy * 0.9, -MAX_TILT, MAX_TILT),
          px: 50 + clamp(vx * 4, -40, 40),
          py: 40 + clamp(vy * 4, -30, 30),
        }));
        // Settle flat when the pointer stops moving
        clearTimeout(settleTimer.current);
        settleTimer.current = setTimeout(
          () => setTilt((t) => (t ? { ...t, rx: 0, ry: 0 } : t)),
          90,
        );
      }
      return;
    }

    // Hovering with a mouse: tilt toward the cursor like a card under light
    if (e.pointerType === "mouse" && !reducedMotion()) {
      const rect = e.currentTarget.getBoundingClientRect();
      const nx = clamp(((e.clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
      const ny = clamp(((e.clientY - rect.top) / rect.height) * 2 - 1, -1, 1);
      setTilt({
        id: note.id,
        ry: nx * MAX_TILT,
        rx: -ny * MAX_TILT,
        px: (nx + 1) * 50,
        py: (ny + 1) * 50,
      });
    }
  };

  const endDrag = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    clearTimeout(settleTimer.current);
    drag.current = null;
    setDraggingId(null);
    setTilt(null);
  };

  const onKeyDown = (
    e: KeyboardEvent<HTMLDivElement>,
    note: StickyNoteData,
  ) => {
    // Ignore keys typed into the editor or pressed on the edit button
    if (e.target !== e.currentTarget) return;
    const delta: Record<string, [number, number]> = {
      ArrowLeft: [-KEY_STEP, 0],
      ArrowRight: [KEY_STEP, 0],
      ArrowUp: [0, -KEY_STEP],
      ArrowDown: [0, KEY_STEP],
    };
    const step = delta[e.key];
    if (!step) return;
    e.preventDefault();
    const p = posOf(note);
    setPos(note.id, {
      fx: clamp01(p.fx + step[0]),
      fy: clamp01(p.fy + step[1]),
    });
  };

  /* --------------------------------- render -------------------------------- */

  return (
    <div
      ref={canvasRef}
      // The layer itself ignores the pointer, so page scroll, text selection and
      // links underneath keep working. Only the notes capture input.
      className={`pointer-events-none absolute inset-0 z-20 overflow-hidden ${className}`}
    >
      {loadFont && <style>{INTER_CSS}</style>}
      {notes.map((note) => {
        const r = resolve(note, layout);
        if (r.hidden) return null;

        const { fx, fy } = posOf(note);
        const { paper, ink } = NOTE_COLORS[note.color];
        const ratio = note.ratio ?? 1;
        const min = compact ? 136 : 118;
        const max = compact ? 200 : 250;
        const W = `clamp(${min}px, ${r.width}cqw, ${max}px)`;
        const H = `calc(${W} * ${ratio})`;

        const isEditing = editingId === note.id;
        const isDragging = draggingId === note.id;
        const isActive = activeId === note.id;
        const isHover = hoverId === note.id && !isDragging;
        const t = tilt?.id === note.id ? tilt : null;
        const rotate =
          isDragging || isEditing
            ? r.rotate * 0.3
            : isHover
              ? r.rotate * 0.6
              : r.rotate;
        const scale = isDragging ? 1.06 : isHover ? 1.025 : 1;
        const side = note.captionSide ?? "right";

        const style: CSSProperties = {
          width: W,
          height: H,
          left: `calc(${PAD}px + (100% - ${W} - ${PAD * 2}px) * ${fx})`,
          top: `calc(${PAD}px + (100% - ${H} - ${PAD * 2}px) * ${fy})`,
          zIndex: order.indexOf(note.id) + 1,
          fontSize: `clamp(11px, calc(${W} / 13), 17px)`,
          fontFamily: FONT,
          transform: `perspective(700px) rotate(${rotate}deg) rotateX(${t?.rx ?? 0}deg) rotateY(${t?.ry ?? 0}deg) scale(${scale})`,
          touchAction: "none",
          borderRadius: CORNER,
        };

        const depth = "0 1px 0 rgba(0,0,0,.10), 0 2px 0 rgba(0,0,0,.06)"; // paper thickness
        const lift = isDragging
          ? "0 26px 30px -12px rgba(0,0,0,.65)"
          : isHover || isActive
            ? "0 12px 18px -8px rgba(0,0,0,.55)"
            : "0 6px 10px -5px rgba(0,0,0,.5)";
        const glow =
          isActive || isDragging
            ? ", 0 0 38px 8px rgba(255,255,255,.28)"
            : isHover
              ? ", 0 0 30px 4px rgba(255,255,255,.2)"
              : note.glow
                ? ", 0 0 30px 2px rgba(255,255,255,.13)"
                : "";

        return (
          <div
            key={note.id}
            data-sticky-note
            role="group"
            tabIndex={0}
            aria-label={`Sticky note: ${textOf(note)}. Drag, or use arrow keys to move.`}
            style={style}
            onPointerDown={(e) => onPointerDown(e, note)}
            onPointerMove={(e) => onPointerMove(e, note)}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onPointerEnter={(e) =>
              e.pointerType === "mouse" && setHoverId(note.id)
            }
            onPointerLeave={() => {
              setHoverId((h) => (h === note.id ? null : h));
              if (!drag.current) setTilt((x) => (x?.id === note.id ? null : x));
            }}
            onFocus={() => bringToFront(note.id)}
            onKeyDown={(e) => onKeyDown(e, note)}
            onDragStart={(e) => e.preventDefault()}
            className={[
              "pointer-events-auto absolute select-none outline-none",
              "transition-transform ease-out motion-reduce:transition-none",
              isDragging
                ? "cursor-grabbing duration-100"
                : "cursor-grab duration-200",
              "focus-visible:[outline:2px_solid_#F4F2EC] focus-visible:[outline-offset:4px]",
            ].join(" ")}
          >
            {/* Contact shadow that sits under the lower edge of the paper */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -z-10 bg-black/60 transition-all duration-200 motion-reduce:transition-none"
              style={{
                left: "8%",
                right: "8%",
                bottom: isDragging ? "-9%" : "-3%",
                height: "16%",
                filter: `blur(${isDragging ? 12 : 7}px)`,
                opacity: isDragging ? 0.55 : 0.8,
                transform: `translateX(${-(t?.ry ?? 0) * 0.8}px)`,
              }}
            />

            {/* Paper */}
            <div
              className="relative flex h-full w-full flex-col overflow-hidden "
              style={{
                borderRadius: CORNER,
                padding: "clamp(12px, 1.3em, 16px)", // 12-16px inner padding
                backgroundColor: paper,
                color: ink,
                backgroundImage:
                  "linear-gradient(180deg, rgba(255,255,255,.16) 0%, rgba(255,255,255,0) 35%, rgba(0,0,0,.07) 100%)",
                boxShadow: `${depth}, ${lift}${glow}`,
                transition: "box-shadow 180ms ease-out",
              }}
            >
              {/* Moving specular highlight, gives the paper a surface */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-200 motion-reduce:hidden"
                style={{
                  opacity: t ? 1 : 0,
                  background: `radial-gradient(circle at ${t?.px ?? 50}% ${t?.py ?? 50}%, rgba(255,255,255,.38), rgba(255,255,255,0) 62%)`,
                  mixBlendMode: "soft-light",
                }}
              />

              {/* Text / editor */}
              {isEditing ? (
                <textarea
                  data-no-drag
                  autoFocus
                  value={textOf(note)}
                  maxLength={60}
                  onChange={(e) =>
                    setEdits((m) => ({ ...m, [note.id]: e.target.value }))
                  }
                  onKeyDown={(e) => e.key === "Escape" && toggleEdit(note)}
                  aria-label="Edit note text"
                  className="relative min-h-0 w-full flex-1 cursor-text resize-none select-text bg-transparent text-[1.12em] font-semibold leading-[1.15] tracking-[-0.01em] outline-none"
                  style={{ color: ink }}
                />
              ) : (
                <p className="relative min-h-0 flex-1 overflow-hidden text-[1.12em] font-semibold leading-[1.15] tracking-[-0.01em]">
                  {textOf(note)}
                </p>
              )}

              {/* Footer: edit button (left, on hover) + label (right) */}
              <div className="relative mt-[0.5em] flex items-end justify-between gap-2">
                <button
                  type="button"
                  data-no-drag
                  onClick={() => toggleEdit(note)}
                  aria-label={isEditing ? "Save note" : "Edit note"}
                  className={[
                    "flex h-[1.9em] w-[1.9em] shrink-0 cursor-pointer items-center justify-center rounded-[8px] bg-black/10 transition-opacity duration-150 hover:bg-black/20 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-1 motion-reduce:transition-none",
                    isHover || isActive || isEditing
                      ? "opacity-100"
                      : "opacity-0",
                  ].join(" ")}
                  style={{ color: ink }}
                >
                  {isEditing ? <CheckIcon /> : <PencilIcon />}
                </button>
                {note.label && (
                  <span className="max-w-[60%] text-right text-[0.66em] font-medium leading-tight">
                    {note.label}
                  </span>
                )}
              </div>
            </div>

            {/* Floating caption, stays upright while the note is tilted */}
            {!compact && note.caption && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute w-[9em] text-[0.8em] leading-snug text-[#F4F2EC]/90 transition-transform duration-200 motion-reduce:transition-none"
                style={{
                  top: "8%",
                  [side]: "calc(100% + 1em)",
                  transform: `rotate(${-rotate}deg)`,
                  transformOrigin:
                    side === "right" ? "left center" : "right center",
                  textAlign: side === "right" ? "left" : "right",
                }}
              >
                {note.caption}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}
