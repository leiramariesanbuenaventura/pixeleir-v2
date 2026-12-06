import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  type Ref,
} from "react";
import { BLUE, PAPER, PANEL, deskItems, type CanvasItem } from "./DeskItems";

/**
 * DeskScatter — the interactive hero canvas.
 * Drop it as the first child of the hero's `relative` wrapper. No dependencies.
 * What lives on the canvas is edited in deskItems.tsx.
 *
 * ≥ 1024px
 *   • a grid that scales with the screen and moves with the canvas
 *   • drag any object (stays inside the canvas, lifts and comes to the front)
 *   • drag the empty background to pan, with a little momentum
 *   • arrow panels at the edges glide the view; they hide at the limits
 *   • "Reset view" re-centres the view and returns every object
 *   • double-click an object to send just that one back
 * < 1024px
 *   • nothing is draggable and no listeners are attached; the grid stays as a
 *     static backdrop and a small non-interactive strip shows `mobile` items.
 *
 * The layer never blocks your text or buttons: only objects, the arrow panels
 * and empty background (via a listener on the hero) respond to the pointer.
 */

/* ------------------------------ settings ---------------------------- */

const DESKTOP = "(min-width: 1024px)";
/** How far the canvas extends past each edge, as a fraction of the hero. */
const RANGE = { x: 0.4, y: 0.35 };
/** How far one arrow click moves the view, as a fraction of the hero. */
const STEP = { x: 0.35, y: 0.4 };
/** Grid line colour (r, g, b) and cell size. Cells scale with the viewport. */
const LINE = "244, 242, 236";
const LINE_ALPHA = 0.07; // every grid line, here and in the arrow panels

// ...after `const clamp = ...`
/** Cell size in whole pixels, scales with the viewport (26–56px). */
const cellFor = (width: number) => Math.round(clamp(width * 0.032, 26, 56));
const CELL = "clamp(26px, 3.2vw, 56px)";

const IGNORE =
  'a, button, input, textarea, select, label, summary, [role="button"], [data-canvas-item], [data-no-pan]';

let topZ = 20; // shared "which object is on top" counter

const clamp = (v: number, lo: number, hi: number) =>
  Math.min(Math.max(v, lo), hi);

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(
    () => typeof window !== "undefined" && window.matchMedia(query).matches,
  );
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatches(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return matches;
}

/* -------------------------------- grid ------------------------------ */

function GridBackdrop({ gridRef }: { gridRef?: Ref<HTMLDivElement> }) {
  const [cell, setCell] = useState(() =>
    cellFor(typeof window === "undefined" ? 1280 : window.innerWidth),
  );
  useEffect(() => {
    const update = () => setCell(cellFor(window.innerWidth));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const line = `rgba(${LINE}, ${LINE_ALPHA})`;
  const mask =
    "radial-gradient(ellipse 90% 85% at 50% 50%, #000 45%, transparent 100%)";
  const style = {
    backgroundImage: `linear-gradient(${line} 1px, transparent 1px), linear-gradient(90deg, ${line} 1px, transparent 1px)`,
    backgroundSize: `${cell}px ${cell}px`,
    backgroundPosition: "var(--px, 0px) var(--py, 0px)",
    maskImage: mask,
    WebkitMaskImage: mask,
  } as CSSProperties;

  return (
    <div
      ref={gridRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
      style={style}
    />
  );
}

/* ----------------------------- one object --------------------------- */

type WorldRect = { left: number; right: number; top: number; bottom: number };
type Drag = {
  px: number;
  py: number;
  ox: number;
  oy: number;
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
};

function CanvasObject({
  item,
  getWorld,
  onGrab,
}: {
  item: CanvasItem;
  getWorld: () => WorldRect;
  onGrab: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const off = useRef({ x: 0, y: 0 });
  const drag = useRef<Drag | null>(null);
  const [active, setActive] = useState(false);
  const [z, setZ] = useState(() => item.z ?? ++topZ);
  const draggable = item.draggable !== false;

  const write = () => {
    if (ref.current)
      ref.current.style.transform = `translate3d(${off.current.x}px, ${off.current.y}px, 0)`;
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const el = ref.current;
    if (!el) return;
    onGrab(); // stop any pan momentum
    el.setPointerCapture(e.pointerId);

    const w = getWorld();
    const r = el.getBoundingClientRect();
    const slack = 24;
    const { x, y } = off.current;
    drag.current = {
      px: e.clientX,
      py: e.clientY,
      ox: x,
      oy: y,
      minX: x + (w.left - slack - r.left),
      maxX: x + (w.right + slack - r.right),
      minY: y + (w.top - slack - r.top),
      maxY: y + (w.bottom + slack - r.bottom),
    };
    setZ(++topZ);
    setActive(true);
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    off.current = {
      x: clamp(
        d.ox + e.clientX - d.px,
        Math.min(d.minX, d.maxX),
        Math.max(d.minX, d.maxX),
      ),
      y: clamp(
        d.oy + e.clientY - d.py,
        Math.min(d.minY, d.maxY),
        Math.max(d.minY, d.maxY),
      ),
    };
    write();
  };

  const endDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    drag.current = null;
    setActive(false);
    if (ref.current?.hasPointerCapture(e.pointerId))
      ref.current.releasePointerCapture(e.pointerId);
  };

  return (
    <div
      ref={ref}
      data-canvas-item={item.id}
      className={`absolute w-max touch-none select-none ${
        draggable ? "pointer-events-auto cursor-grab" : "pointer-events-none"
      }`}
      style={{ left: item.x, top: item.y, zIndex: z }}
      {...(draggable && {
        onPointerDown,
        onPointerMove,
        onPointerUp: endDrag,
        onPointerCancel: endDrag,
        onDoubleClick: () => {
          off.current = { x: 0, y: 0 };
          write();
        },
      })}
      onDragStart={(e) => e.preventDefault()}
    >
      <div
        className={`transition-transform duration-150 ease-out ${
          active ? "cursor-grabbing" : ""
        }`}
        style={{
          transform: `scale(calc(var(--s) * ${active ? 1.04 : 1}))`,
          transformOrigin: "top left",
        }}
      >
        <div style={{ transform: `rotate(${item.rotate ?? 0}deg)` }}>
          {item.content}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ arrow panels ------------------------ */

const ARROWS = {
  left: "M14 5 7 12l7 7",
  right: "m10 5 7 7-7 7",
  up: "M5 14l7-7 7 7",
  down: "m5 10 7 7 7-7",
} as const;

type Dir = keyof typeof ARROWS;

const miniGrid = `linear-gradient(rgba(${LINE}, ${LINE_ALPHA}) 1px, transparent 1px), linear-gradient(90deg, rgba(${LINE}, ${LINE_ALPHA}) 1px, transparent 1px)`;
const panelStyle = {
  "--accent": BLUE,
  background: PANEL,
  backgroundImage: miniGrid,
  backgroundSize: "8px 8px",
  color: PAPER,
  borderColor: `rgba(${LINE}, 0.14)`,
} as CSSProperties;

const chipPlace: Record<Dir, string> = {
  left: "left-4 top-1/2 -translate-y-1/2",
  right: "right-4 top-1/2 -translate-y-1/2",
  up: "left-1/2 top-[104px] -translate-x-1/2",
  down: "bottom-[76px] left-1/2 -translate-x-1/2",
};

function ArrowPanel({
  dir,
  enabled,
  onClick,
}: {
  dir: Dir;
  enabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={`Pan canvas ${dir}`}
      disabled={!enabled}
      onClick={onClick}
      className={`pointer-events-auto absolute grid size-10 place-items-center rounded-xl border transition-[opacity,border-color,color] duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] disabled:pointer-events-none disabled:opacity-0 ${chipPlace[dir]}`}
      style={panelStyle}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d={ARROWS[dir]} />
      </svg>
    </button>
  );
}

/* -------------------------------- canvas ---------------------------- */

function Canvas({ items }: { items: CanvasItem[] }) {
  const layerRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const pan = useRef({ x: 0, y: 0 });
  const lim = useRef({ x: 0, y: 0 });
  const raf = useRef(0);
  const reduce = useRef(false);
  const [can, setCan] = useState({
    left: false,
    right: false,
    up: false,
    down: false,
  });
  const [resetKey, setResetKey] = useState(0);

  /** The one place that moves the canvas (and the grid with it). */
  const setPan = useCallback((x: number, y: number) => {
    const cx = clamp(x, -lim.current.x, lim.current.x);
    const cy = clamp(y, -lim.current.y, lim.current.y);
    pan.current = { x: cx, y: cy };
    if (worldRef.current)
      worldRef.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
    gridRef.current?.style.setProperty("--px", `${Math.round(cx)}px`);
    gridRef.current?.style.setProperty("--py", `${Math.round(cy)}px`);
    const next = {
      left: cx < lim.current.x - 1,
      right: cx > -lim.current.x + 1,
      up: cy < lim.current.y - 1,
      down: cy > -lim.current.y + 1,
    };
    setCan((p) =>
      p.left === next.left &&
      p.right === next.right &&
      p.up === next.up &&
      p.down === next.down
        ? p
        : next,
    );
  }, []);

  const stop = useCallback(() => {
    cancelAnimationFrame(raf.current);
    raf.current = 0;
  }, []);

  /** Ease towards a target (arrow buttons, reset). */
  const glide = useCallback(
    (tx: number, ty: number) => {
      stop();
      tx = clamp(tx, -lim.current.x, lim.current.x);
      ty = clamp(ty, -lim.current.y, lim.current.y);
      if (reduce.current) return setPan(tx, ty);
      let last = performance.now();
      const tick = (now: number) => {
        // time-based, so it feels the same on 60Hz and 120Hz screens
        const dt = Math.min(now - last, 50);
        last = now;
        const f = 1 - Math.pow(1 - 0.16, dt / 16.7);
        const dx = tx - pan.current.x;
        const dy = ty - pan.current.y;
        if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) {
          setPan(tx, ty);
          raf.current = 0;
          return;
        }
        setPan(pan.current.x + dx * f, pan.current.y + dy * f);
        raf.current = requestAnimationFrame(tick);
      };
      raf.current = requestAnimationFrame(tick);
    },
    [setPan, stop],
  );

  /** Carry on moving after a flick, slowing down. Velocity is px per ms. */
  const coast = useCallback(
    (vx: number, vy: number) => {
      stop();
      let last = performance.now();
      const tick = (now: number) => {
        const dt = Math.min(now - last, 32);
        last = now;
        const k = Math.pow(0.92, dt / 16.7);
        vx *= k;
        vy *= k;
        const nx = pan.current.x + vx * dt;
        const ny = pan.current.y + vy * dt;
        if (nx <= -lim.current.x || nx >= lim.current.x) vx = 0;
        if (ny <= -lim.current.y || ny >= lim.current.y) vy = 0;
        setPan(nx, ny);
        if (Math.abs(vx) < 0.02 && Math.abs(vy) < 0.02) {
          raf.current = 0;
          return;
        }
        raf.current = requestAnimationFrame(tick);
      };
      raf.current = requestAnimationFrame(tick);
    },
    [setPan, stop],
  );

  /** Screen-space rectangle objects may be dragged within (the whole canvas). */
  const getWorld = useCallback((): WorldRect => {
    const b = layerRef.current!.getBoundingClientRect();
    return {
      left: b.left + pan.current.x - lim.current.x,
      right: b.right + pan.current.x + lim.current.x,
      top: b.top + pan.current.y - lim.current.y,
      bottom: b.bottom + pan.current.y + lim.current.y,
    };
  }, []);

  // Keep the pan limits in step with the hero's size.
  useEffect(() => {
    const el = layerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      lim.current = {
        x: el.clientWidth * RANGE.x,
        y: el.clientHeight * RANGE.y,
      };
      setPan(pan.current.x, pan.current.y);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [setPan]);

  // Drag the empty background to pan. The listener sits on the hero, so the
  // text and buttons above the layer keep working: we simply ignore them.
  useEffect(() => {
    const host = layerRef.current?.parentElement;
    if (!host) return;
    reduce.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const prev = { cursor: host.style.cursor, touch: host.style.touchAction };
    host.style.cursor = "grab";
    host.style.touchAction = "pan-y"; // touch: sideways pans, vertical still scrolls the page

    type Pan = {
      id: number;
      sx: number;
      sy: number;
      ox: number;
      oy: number;
      lx: number;
      ly: number;
      lt: number;
      vx: number;
      vy: number;
    };
    let g: Pan | null = null;

    const down = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      if ((e.target as Element).closest(IGNORE)) return;
      stop();
      host.setPointerCapture(e.pointerId);
      g = {
        id: e.pointerId,
        sx: e.clientX,
        sy: e.clientY,
        ox: pan.current.x,
        oy: pan.current.y,
        lx: e.clientX,
        ly: e.clientY,
        lt: e.timeStamp,
        vx: 0,
        vy: 0,
      };
      host.style.cursor = "grabbing";
      host.style.userSelect = "none";
    };
    const move = (e: PointerEvent) => {
      if (!g || e.pointerId !== g.id) return;
      const dt = Math.max(e.timeStamp - g.lt, 1);
      g.vx = 0.7 * g.vx + 0.3 * ((e.clientX - g.lx) / dt);
      g.vy = 0.7 * g.vy + 0.3 * ((e.clientY - g.ly) / dt);
      g.lx = e.clientX;
      g.ly = e.clientY;
      g.lt = e.timeStamp;
      setPan(g.ox + e.clientX - g.sx, g.oy + e.clientY - g.sy);
    };
    const up = (e: PointerEvent) => {
      if (!g || e.pointerId !== g.id) return;
      const held = e.timeStamp - g.lt;
      const { vx, vy } = g;
      g = null;
      if (host.hasPointerCapture(e.pointerId))
        host.releasePointerCapture(e.pointerId);
      host.style.cursor = "grab";
      host.style.userSelect = "";
      if (
        !reduce.current &&
        held < 80 &&
        (Math.abs(vx) > 0.05 || Math.abs(vy) > 0.05)
      )
        coast(vx, vy);
    };

    host.addEventListener("pointerdown", down);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerup", up);
    host.addEventListener("pointercancel", up);
    return () => {
      host.removeEventListener("pointerdown", down);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerup", up);
      host.removeEventListener("pointercancel", up);
      host.style.cursor = prev.cursor;
      host.style.touchAction = prev.touch;
      host.style.userSelect = "";
      stop();
    };
  }, [coast, setPan, stop]);

  const go = (dx: number, dy: number) => {
    const el = layerRef.current;
    if (!el) return;
    glide(
      pan.current.x + dx * el.clientWidth * STEP.x,
      pan.current.y + dy * el.clientHeight * STEP.y,
    );
  };

  const resetView = () => {
    glide(0, 0);
    setResetKey((k) => k + 1); // remounts the objects → back to their spots
  };

  return (
    <>
      <GridBackdrop gridRef={gridRef} />

      <div ref={layerRef} className="pointer-events-none absolute inset-0 z-10">
        {/* soft key light from the top-left (fixed to the screen) */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 62% 58% at 20% 8%, rgba(255,255,255,0.06), rgba(255,255,255,0) 70%)",
          }}
        />
        <div
          ref={worldRef}
          className="absolute inset-0 [--s:0.8] will-change-transform xl:[--s:1]"
        >
          {items.map((item) => (
            <CanvasObject
              key={`${item.id}-${resetKey}`}
              item={item}
              getWorld={getWorld}
              onGrab={stop}
            />
          ))}
        </div>
      </div>

      <nav
        aria-label="Canvas navigation"
        className="pointer-events-none absolute inset-0 z-30"
      >
        <div className="pointer-events-auto absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-2xl border-none py-8">
          <span className="flex items-center gap-2 pl-3 pr-2 text-[11px] font-semibold uppercase tracking-[0.16em] opacity-70">
            <svg
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M8 1.5v13M1.5 8h13M8 1.5 6 3.5M8 1.5l2 2M8 14.5l-2-2M8 14.5l2-2M1.5 8l2-2M1.5 8l2 2M14.5 8l-2-2M14.5 8l-2 2" />
            </svg>
            Drag to move
          </span>
          <span className="h-5 w-px" />
          <button
            type="button"
            onClick={resetView}
            className="h-9 rounded-xl px-3 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
          >
            Reset view
          </button>
        </div>
      </nav>
    </>
  );
}

/* ---------------------------- small screens ------------------------- */

/** Under 1024px: no dragging, just a quiet static strip of `mobile` items. */
function MobileStrip({ items }: { items: CanvasItem[] }): ReactNode {
  const shown = items.filter((i) => i.mobile && i.size);
  if (!shown.length) return null;
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none order-last mt-2 flex w-full flex-wrap items-end justify-center gap-3"
    >
      {shown.map((i) => {
        const s = i.mobileScale ?? 0.42;
        const [w, h] = i.size!;
        return (
          <div key={i.id} style={{ width: w * s, height: h * s }}>
            <div
              style={{
                width: w,
                height: h,
                transform: `scale(${s}) rotate(${i.rotate ?? 0}deg)`,
                transformOrigin: "top left",
              }}
            >
              {i.content}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* -------------------------------- export ---------------------------- */

export default function DeskScatter({
  items = deskItems,
}: {
  items?: CanvasItem[];
}) {
  const desktop = useMediaQuery(DESKTOP);
  return desktop ? (
    <Canvas items={items} />
  ) : (
    <>
      <GridBackdrop />
      <MobileStrip items={items} />
    </>
  );
}
