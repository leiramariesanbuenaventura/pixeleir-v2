import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type Ref,
} from "react";
import { BLUE, deskItems, type CanvasItem } from "./DeskItems";

/**
 * DeskScatter — the interactive hero canvas.
 * Drop it as the first child of the hero's `relative` wrapper. No dependencies.
 * What lives on the canvas is edited in DeskItems.tsx.
 *
 * All screen sizes
 *   • drag any object (it lifts and comes to the front)
 *   • drag the empty background to pan, with a little momentum
 *   • "Reset view" re-centres the view and returns every object
 *   • double-click / double-tap an object to send just that one back
 *   • with a mouse, hovering the hero shifts objects and grid by depth (parallax)
 * < 1024px
 *   • objects are smaller and use the positions in SMALL_POSITIONS
 *   • the canvas pans sideways only, so vertical swipes still scroll the page
 *
 * The layer never blocks your text or buttons: only objects, the toolbar and
 * empty background (via a listener on the hero) respond to the pointer.
 */

/* ------------------------------ settings ---------------------------- */

const DESKTOP = "(min-width: 1024px)";
const RANGE = { x: 0.4, y: 0.35 };
const SMALL_POSITIONS: Record<string, { x: string; y: string }> = {
  comment: { x: "4%", y: "12%" },
  sticky: { x: "74%", y: "13%" },
  cursor: { x: "40%", y: "17%" },
  notebook: { x: "5%", y: "76%" },
  menu: { x: "62%", y: "76%" },
  "svg-1": { x: "43%", y: "75%" },
  "svg-2": { x: "33%", y: "82%" },
};
const DEPTH: Record<string, number> = {
  comment: 28,
  sticky: 20,
  cursor: 40,
  notebook: 16,
  menu: 24,
  "svg-1": 34,
  "svg-2": 12,
};
const DEFAULT_DEPTH = 20;
/** The grid is the furthest layer, so it moves the least. */
const GRID_DEPTH = 6;
/** Grid line colour (r, g, b). */
const LINE = "244, 242, 236";
const LINE_ALPHA = 0.07;

const IGNORE =
  'a, button, input, textarea, select, label, summary, [role="button"], [data-canvas-item], [data-no-pan]';

let topZ = 20; // shared "which object is on top" counter

const clamp = (v: number, lo: number, hi: number) =>
  Math.min(Math.max(v, lo), hi);

/** Cell size in whole pixels, scales with the viewport (26–56px). */
const cellFor = (width: number) => Math.round(clamp(width * 0.032, 26, 56));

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
    backgroundPosition:
      "calc(var(--px, 0px) + var(--gx, 0px)) calc(var(--py, 0px) + var(--gy, 0px))",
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
  /** The scaled element: its box matches what you actually see. */
  const bodyRef = useRef<HTMLDivElement>(null);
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
    const body = bodyRef.current;
    if (!el || !body) return;
    onGrab(); // stop any pan momentum
    el.setPointerCapture(e.pointerId);

    const w = getWorld();
    const r = body.getBoundingClientRect();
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
      // the unscaled wrapper ignores the pointer; only the visible body is hit
      className="pointer-events-none absolute w-max touch-none select-none"
      style={{
        left: item.x,
        top: item.y,
        zIndex: z,
        // parallax uses `translate`, so it stacks with the drag `transform`
        translate: `calc(var(--mx, 0) * ${-(DEPTH[item.id] ?? DEFAULT_DEPTH)}px) calc(var(--my, 0) * ${-(DEPTH[item.id] ?? DEFAULT_DEPTH)}px)`,
      }}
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
        ref={bodyRef}
        className={`transition-transform duration-150 ease-out ${
          draggable
            ? `pointer-events-auto ${active ? "cursor-grabbing" : "cursor-grab"}`
            : ""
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

/* -------------------------------- canvas ---------------------------- */

function Canvas({ items, compact }: { items: CanvasItem[]; compact: boolean }) {
  const layerRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const pan = useRef({ x: 0, y: 0 });
  const lim = useRef({ x: 0, y: 0 });
  const raf = useRef(0);
  const reduce = useRef(false);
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
  }, []);

  const stop = useCallback(() => {
    cancelAnimationFrame(raf.current);
    raf.current = 0;
  }, []);

  /** Ease towards a target (reset). */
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
    const update = () => {
      lim.current = {
        x: el.clientWidth * RANGE.x,
        // no vertical canvas on small screens: swipes there scroll the page
        y: compact ? 0 : el.clientHeight * RANGE.y,
      };
      setPan(pan.current.x, pan.current.y);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [compact, setPan]);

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

  // Mouse parallax: ease --mx / --my (-1 to 1) towards the pointer position.
  useEffect(() => {
    const host = layerRef.current?.parentElement;
    if (!host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const target = { x: 0, y: 0 };
    const now = { x: 0, y: 0 };
    let frame = 0;
    let last = 0;

    const write = () => {
      worldRef.current?.style.setProperty("--mx", now.x.toFixed(4));
      worldRef.current?.style.setProperty("--my", now.y.toFixed(4));
      gridRef.current?.style.setProperty("--gx", `${-now.x * GRID_DEPTH}px`);
      gridRef.current?.style.setProperty("--gy", `${-now.y * GRID_DEPTH}px`);
    };
    const halt = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const tick = (t: number) => {
      const dt = clamp(t - last, 0, 50);
      last = t;
      const f = 1 - Math.pow(1 - 0.08, dt / 16.7);
      now.x += (target.x - now.x) * f;
      now.y += (target.y - now.y) * f;
      const done =
        Math.abs(target.x - now.x) < 0.002 &&
        Math.abs(target.y - now.y) < 0.002;
      if (done) Object.assign(now, target);
      write();
      frame = done ? 0 : requestAnimationFrame(tick);
    };
    const start = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const move = (e: PointerEvent) => {
      // hold still while dragging, so objects stay under the cursor
      if (e.pointerType !== "mouse" || e.buttons !== 0) return;
      const r = host.getBoundingClientRect();
      target.x = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1);
      target.y = clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1);
      start();
    };
    const leave = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.buttons !== 0) return;
      target.x = 0;
      target.y = 0;
      start();
    };

    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    host.addEventListener("pointerdown", halt);
    return () => {
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      host.removeEventListener("pointerdown", halt);
      halt();
    };
  }, []);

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
          className="absolute inset-0 [--s:0.45] will-change-transform sm:[--s:0.6] md:[--s:0.65] lg:[--s:0.8] xl:[--s:1]"
        >
          {items.map((item) => (
            <CanvasObject
              // remounts on reset and when crossing the desktop breakpoint
              key={`${item.id}-${resetKey}-${compact}`}
              item={compact ? { ...item, ...SMALL_POSITIONS[item.id] } : item}
              getWorld={getWorld}
              onGrab={stop}
            />
          ))}
        </div>
      </div>

      <nav
        aria-label="Canvas navigation"
        className="pointer-events-none absolute inset-0 z-30"
        style={{ "--accent": BLUE } as CSSProperties}
      >
        <div className="pointer-events-auto absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-2xl border-none lg:py-8">
          <span className="flex items-center gap-1.5 pl-2 pr-1 text-[8px] font-semibold uppercase tracking-[0.12em] opacity-70 md:text-[10px] lg:gap-2 lg:pl-3 lg:pr-2 lg:text-[11px] lg:tracking-[0.16em]">
            <svg
              className="size-2.5 md:size-3 lg:size-3.5"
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
            className="h-8 rounded-xl px-2 text-[8px] font-semibold uppercase tracking-[0.12em] md:text-[10px] lg:h-9 lg:px-3 lg:text-[11px] lg:tracking-[0.16em] transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
          >
            Reset view
          </button>
        </div>
      </nav>
    </>
  );
}

/* -------------------------------- export ---------------------------- */

export default function DeskScatter({
  items = deskItems,
}: {
  items?: CanvasItem[];
}) {
  const desktop = useMediaQuery(DESKTOP);
  return <Canvas items={items} compact={!desktop} />;
}
