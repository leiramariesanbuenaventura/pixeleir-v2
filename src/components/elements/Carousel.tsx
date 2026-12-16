import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useDragScroll } from "../../hooks/useDragScroll";

type CarouselProps = {
  /** accessible name, e.g. "Personal projects" */
  label: string;
  /** scroll back to the start whenever this changes (e.g. the active filter) */
  resetKey?: string;
  /** <li> items; give each one its own width and `snap-start shrink-0` */
  children: ReactNode;
};

/**
 * Full-bleed horizontal carousel: native scrolling with snap points, mouse
 * drag, prev/next buttons and a progress bar. The first card lines up with the
 * page's content edge; the rest run off the right edge to invite scrolling.
 */
export default function Carousel({ label, resetKey, children }: CarouselProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [state, setState] = useState({
    start: true,
    end: false,
    scrollable: false,
  });

  useDragScroll(listRef);

  const update = useCallback(() => {
    const el = listRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const next = {
      scrollable: max > 4,
      start: el.scrollLeft <= 2,
      end: el.scrollLeft >= max - 2,
    };
    setState((prev) =>
      prev.scrollable === next.scrollable &&
      prev.start === next.start &&
      prev.end === next.end
        ? prev
        : next,
    );

    const bar = barRef.current;
    if (bar) {
      const w = max > 0 ? el.clientWidth / el.scrollWidth : 1;
      const x = max > 0 ? el.scrollLeft / max : 0;
      bar.style.width = `${w * 100}%`;
      bar.style.transform = `translateX(${x * (1 / w - 1) * 100}%)`;
    }
  }, []);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;

    let frame = 0;
    const onScroll = () => {
      if (!frame) {
        frame = requestAnimationFrame(() => {
          frame = 0;
          update();
        });
      }
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    Array.from(el.children).forEach((child) => ro.observe(child));
    update();

    return () => {
      el.removeEventListener("scroll", onScroll);
      ro.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [update, children]);

  useEffect(() => {
    listRef.current?.scrollTo({ left: 0 });
  }, [resetKey]);

  const step = (dir: 1 | -1) => {
    const el = listRef.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const amount =
      (first
        ? first.getBoundingClientRect().width + gap
        : el.clientWidth * 0.8) * dir;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    el.scrollBy({ left: amount, behavior: reduced ? "auto" : "smooth" });
  };

  const arrow =
    "grid size-11 place-items-center rounded-full border-[1.5px] border-[#F4F2EC] text-lg leading-none text-[#F4F2EC] transition hover:bg-[#F4F2EC] hover:text-[#0D0F14] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4F2EC] disabled:pointer-events-none disabled:opacity-30 motion-reduce:transition-none sm:size-12";

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      className="w-full [--gutter:1.25rem] sm:[--gutter:2rem] lg:[--gutter:3rem]"
    >
      <ul
        ref={listRef}
        aria-label={label}
        className="flex w-full list-none snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain py-3 [-ms-overflow-style:none] [scrollbar-width:none] data-[dragging=true]:cursor-grabbing data-[dragging=true]:snap-none data-[dragging=true]:select-none lg:cursor-grab lg:gap-7 [&::-webkit-scrollbar]:hidden"
        style={{
          // first card lines up with the content column, the rest bleed off the edge
          paddingInline: "max(var(--gutter), calc((100% - 1104px) / 2))",
          scrollPaddingInline: "max(var(--gutter), calc((100% - 1104px) / 2))",
        }}
      >
        {children}
      </ul>

      <div
        className={`mx-auto mt-6 w-full max-w-[1200px] items-center gap-6 px-5 sm:px-8 lg:px-12 ${state.scrollable ? "flex" : "hidden"}`}
      >
        <span
          aria-hidden="true"
          className="relative h-0.5 flex-1 overflow-hidden rounded-full bg-[#F4F2EC]/20"
        >
          <span
            ref={barRef}
            className="absolute inset-y-0 left-0 w-1/3 rounded-full bg-[#F4F2EC]"
          />
        </span>
        <span className="flex gap-2">
          <button
            type="button"
            aria-label="Previous projects"
            disabled={state.start}
            onClick={() => step(-1)}
            className={arrow}
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            aria-label="Next projects"
            disabled={state.end}
            onClick={() => step(1)}
            className={arrow}
          >
            <span aria-hidden="true">→</span>
          </button>
        </span>
      </div>
    </div>
  );
}
