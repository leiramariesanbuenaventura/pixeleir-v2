import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Sparkle from "../about/Sparkle";
import { useModalLock } from "../../hooks/useModalLock";
import { tones, type Project } from "../../projectsData";

export type Rect = { top: number; left: number; width: number; height: number };

type ProjectDetailProps = {
  project: Project;
  next: Project;
  number: string;
  /** where the card was when it was clicked; only used on first open */
  from: { rect: Rect; radius: number };
  onNavigate: (id: string) => void;
  /** called once the closing animation has finished */
  onClosed: () => void;
  getCard: (id: string) => HTMLElement | null;
};

const EASE = "cubic-bezier(0.76, 0, 0.24, 1)";
const SOFT = "cubic-bezier(0.22, 1, 0.36, 1)";
const OPEN_MS = 720;
const CLOSE_MS = 580;
const FULL = "inset(0px 0px 0px 0px round 0px)";

const prefersReduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** A clip-path that shows exactly `r` (the card), with the card's corner radius. */
function clipFor(layer: HTMLElement, r: Rect, radius: number) {
  const w = layer.clientWidth;
  const h = layer.clientHeight;
  return `inset(${r.top}px ${w - r.left - r.width}px ${h - r.top - r.height}px ${r.left}px round ${radius}px)`;
}

/**
 * Drops a visual copy of the card at its rectangle inside the page, so the
 * card's own text hands over to the page instead of popping out of existence.
 */
function addGhost(
  host: HTMLElement,
  card: HTMLElement,
  r: Rect,
  fade: "in" | "out",
  duration: number,
  delay = 0,
) {
  const ghost = card.cloneNode(true) as HTMLElement;
  ghost.removeAttribute("data-project-id");
  ghost.setAttribute("aria-hidden", "true");
  ghost.setAttribute("tabindex", "-1");
  ghost.setAttribute("inert", "");
  Object.assign(ghost.style, {
    position: "absolute",
    top: `${r.top}px`,
    left: `${r.left}px`,
    width: `${r.width}px`,
    height: `${r.height}px`,
    margin: "0",
    aspectRatio: "auto",
    visibility: "visible",
    pointerEvents: "none",
  });
  host.appendChild(ghost);
  ghost.animate(
    fade === "out"
      ? [{ opacity: 1 }, { opacity: 0 }]
      : [{ opacity: 0 }, { opacity: 1 }],
    { duration, delay, easing: "ease-out", fill: "both" },
  );
}

export default function ProjectDetail({
  project,
  next,
  number,
  from,
  onNavigate,
  onClosed,
  getCard,
}: ProjectDetailProps) {
  const tone = tones[project.tone];
  const nextTone = tones[next.tone];

  const layerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const ghostRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const opened = useRef(false);
  const closing = useRef(false);
  const shownId = useRef(project.id);

  // latest props for callbacks that must stay stable
  const latest = useRef({ project, getCard, onClosed });
  latest.current = { project, getCard, onClosed };

  useModalLock(true);

  /** Fades the page content in; elements marked data-enter rise in one by one. */
  const playContent = useCallback((delay: number) => {
    const scroller = scrollRef.current;
    if (!scroller || prefersReduced()) return;
    scroller.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 380,
      delay,
      easing: "ease-out",
      fill: "backwards",
    });
    scroller.querySelectorAll<HTMLElement>("[data-enter]").forEach((el, i) => {
      el.animate(
        [
          { opacity: 0, transform: "translateY(28px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        {
          duration: 700,
          delay: delay + 80 + i * 70,
          easing: SOFT,
          fill: "backwards",
        },
      );
    });
  }, []);

  // OPEN: the page grows out of the card
  useLayoutEffect(() => {
    if (opened.current) return;
    opened.current = true;

    const layer = layerRef.current;
    const host = ghostRef.current;
    if (!layer || !host) return;
    closeBtnRef.current?.focus({ preventScroll: true });

    if (prefersReduced()) {
      layer.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 180,
        easing: "ease-out",
      });
      return;
    }

    layer.animate(
      [
        { clipPath: clipFor(layer, from.rect, from.radius) },
        { clipPath: FULL },
      ],
      { duration: OPEN_MS, easing: EASE },
    );
    const card = latest.current.getCard(latest.current.project.id);
    if (card) addGhost(host, card, from.rect, "out", 260);
    playContent(OPEN_MS * 0.38);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // NEXT PROJECT: swap content in place, no re-expansion
  useEffect(() => {
    if (shownId.current === project.id) return;
    shownId.current = project.id;
    scrollRef.current?.scrollTo({ top: 0 });
    headingRef.current?.focus({ preventScroll: true });
    playContent(40);
  }, [project.id, playContent]);

  // CLOSE: the page folds back into the card
  const requestClose = useCallback(() => {
    if (closing.current) return;
    closing.current = true;

    const layer = layerRef.current;
    const scroller = scrollRef.current;
    const host = ghostRef.current;
    const {
      project: current,
      getCard: find,
      onClosed: finish,
    } = latest.current;
    if (!layer || !scroller || !host) {
      finish();
      return;
    }

    const card = find(current.id);
    if (prefersReduced() || !card) {
      layer
        .animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: 160,
          easing: "ease-in",
          fill: "forwards",
        })
        .finished.then(finish, finish);
      return;
    }

    // if the card is scrolled out of view (e.g. after "Next project"), bring it back
    let r = card.getBoundingClientRect();
    if (
      r.top < 0 ||
      r.bottom > window.innerHeight ||
      r.left < 0 ||
      r.right > document.documentElement.clientWidth
    ) {
      card.scrollIntoView({
        block: "center",
        inline: "center",
        behavior: "instant" as ScrollBehavior,
      });
      r = card.getBoundingClientRect();
    }
    const rect: Rect = {
      top: r.top,
      left: r.left,
      width: r.width,
      height: r.height,
    };
    const radius = parseFloat(getComputedStyle(card).borderTopLeftRadius) || 0;

    scroller.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 200,
      easing: "ease-in",
      fill: "forwards",
    });
    closeBtnRef.current?.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 150,
      fill: "forwards",
    });
    addGhost(host, card, rect, "in", 220, CLOSE_MS - 260);

    layer
      .animate(
        [{ clipPath: FULL }, { clipPath: clipFor(layer, rect, radius) }],
        {
          duration: CLOSE_MS,
          easing: EASE,
          fill: "forwards",
        },
      )
      .finished.then(finish, finish);
  }, []);

  // Esc closes; Tab stays inside the dialog
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        requestClose();
        return;
      }
      if (e.key !== "Tab") return;
      const layer = layerRef.current;
      if (!layer) return;
      const items = Array.from(
        layer.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => !el.closest('[aria-hidden="true"]'));
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      const outside = !active || !layer.contains(active);
      if (e.shiftKey && (active === first || outside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || outside)) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [requestClose]);

  const frames: (string | null)[] = project.shots?.length
    ? project.shots
    : [null, null];

  return createPortal(
    <div
      ref={layerRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-title"
      className="fixed inset-0 z-[100] overflow-hidden"
      style={{
        background: tone.bg,
        color: tone.fg,
        transition: "background-color 500ms ease, color 500ms ease",
      }}
    >
      <button
        ref={closeBtnRef}
        type="button"
        onClick={requestClose}
        className="absolute left-4 top-4 z-30 inline-flex items-center gap-2 rounded-full border-2 border-[#0D0F14] bg-[#F4F2EC] px-4 py-2.5 text-sm font-bold leading-none text-[#0D0F14] shadow-[3px_3px_0_#0D0F14] outline-offset-4 transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#0D0F14] motion-reduce:transition-none sm:left-8 sm:top-8"
      >
        <span aria-hidden="true">←</span>
        All projects
      </button>

      {/* host for the card copies that hand over between card and page */}
      <div
        ref={ghostRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20"
      />

      <div
        ref={scrollRef}
        className="absolute inset-0 overflow-y-auto overscroll-contain"
      >
        {/* HEADER: same surface as the card, so the two read as one object */}
        <header className="relative flex min-h-[64svh] flex-col justify-end overflow-hidden px-5 pb-16 pt-28 sm:px-8 sm:pb-20 lg:min-h-[72svh] lg:px-12 lg:pb-24">
          {project.cover && (
            <img
              src={project.cover}
              alt=""
              className="pointer-events-none absolute inset-0 size-full object-cover opacity-40"
            />
          )}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-[0.04em] top-[10%] select-none text-[clamp(9rem,34vw,26rem)] font-bold leading-none tracking-[-0.08em] opacity-[0.12]"
          >
            {number}
          </span>
          <Sparkle
            color="currentColor"
            className="pointer-events-none absolute right-[8%] top-[22%] size-8 sm:size-12 lg:size-14"
          />

          <div className="relative mx-auto w-full max-w-[1200px]">
            <p
              data-enter
              className="mb-4 flex flex-wrap items-center gap-3 text-xs font-bold md:text-sm"
            >
              <span>({number})</span>
              <span className="rounded-full border-[1.5px] border-current px-3 py-1 leading-none">
                {project.kind}
              </span>
            </p>
            <h2
              ref={headingRef}
              id="project-title"
              tabIndex={-1}
              data-enter
              className="text-[clamp(2.6rem,10vw,8.5rem)] font-bold leading-[0.92] tracking-[-0.065em] outline-none"
            >
              {project.title}
            </h2>
            <p
              data-enter
              className="mt-5 max-w-xl text-base leading-normal md:text-xl"
            >
              {project.tagline}
            </p>
          </div>
        </header>

        {/* BODY: paper sheet overlapping the header, like the About section */}
        <div className="relative -mt-8 rounded-t-[2rem] bg-[#F4F2EC] text-[#0D0F14] md:-mt-12 md:rounded-t-[3.5rem]">
          <div className="mx-auto grid max-w-[1200px] gap-12 px-5 pb-20 pt-12 sm:px-8 md:pt-16 lg:grid-cols-12 lg:gap-12 lg:px-12 lg:pb-28">
            <dl
              data-enter
              className="grid grid-cols-2 gap-x-6 gap-y-7 self-start lg:sticky lg:top-28 lg:col-span-4 lg:grid-cols-1"
            >
              <div>
                <dt className="text-xs font-bold text-[#0D0F14]/50">— Role</dt>
                <dd className="mt-1 text-sm font-bold text-[#004FFF] md:text-base">
                  {project.role}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold text-[#0D0F14]/50">— Type</dt>
                <dd className="mt-1 text-sm font-bold text-[#004FFF] md:text-base">
                  {project.kind}
                </dd>
              </div>
              <div className="col-span-2 lg:col-span-1">
                <dt className="text-xs font-bold text-[#0D0F14]/50">— Stack</dt>
                <dd className="mt-2 flex flex-wrap gap-1.5">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border-[1.5px] border-[#0D0F14] px-3 py-1 text-xs font-bold leading-none"
                    >
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
              {project.links?.length ? (
                <div className="col-span-2 lg:col-span-1">
                  <dt className="text-xs font-bold text-[#0D0F14]/50">
                    — Links
                  </dt>
                  <dd className="mt-2 flex flex-col gap-2">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex w-fit items-center gap-2 text-sm font-bold text-[#004FFF] underline decoration-2 underline-offset-4 md:text-base"
                      >
                        {link.label} <span aria-hidden="true">↗</span>
                      </a>
                    ))}
                  </dd>
                </div>
              ) : null}
            </dl>

            <div className="flex flex-col gap-14 lg:col-span-8">
              <section data-enter aria-labelledby="overview-title">
                <h3
                  id="overview-title"
                  className="text-xs font-bold text-[#004FFF]"
                >
                  Overview
                </h3>
                <p className="mt-4 text-[clamp(1.25rem,2.6vw,2rem)] font-bold leading-[1.15] tracking-[-0.035em]">
                  {project.summary}
                </p>
              </section>

              <section data-enter aria-labelledby="did-title">
                <h3 id="did-title" className="text-xs font-bold text-[#004FFF]">
                  What I did
                </h3>
                <ol className="mt-4 divide-y-2 divide-[#0D0F14]/10 border-y-2 border-[#0D0F14]/10">
                  {project.highlights.map((line, i) => (
                    <li
                      key={line}
                      className="flex gap-4 py-4 text-sm leading-normal md:text-base"
                    >
                      <span className="w-6 shrink-0 text-xs font-bold text-[#0D0F14]/40">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {line}
                    </li>
                  ))}
                </ol>
              </section>

              <section data-enter aria-label="Project visuals">
                <div className="grid gap-5 sm:grid-cols-2">
                  {frames.map((src, i) =>
                    src ? (
                      <img
                        key={src}
                        src={src}
                        alt={`${project.title} screenshot ${i + 1}`}
                        className="aspect-[16/10] w-full rounded-2xl border-2 border-[#0D0F14] object-cover"
                      />
                    ) : (
                      <div
                        key={i}
                        className="flex aspect-[16/10] flex-col overflow-hidden rounded-2xl border-2 border-[#0D0F14]"
                        style={{ background: tone.bg, color: tone.fg }}
                      >
                        <div className="flex items-center gap-1.5 border-b-2 border-[#0D0F14] bg-[#F4F2EC] px-3 py-2">
                          <span className="size-2.5 rounded-full bg-[#0D0F14]" />
                          <span className="size-2.5 rounded-full bg-[#0D0F14]/40" />
                          <span className="size-2.5 rounded-full bg-[#0D0F14]/40" />
                        </div>
                        <div className="grid flex-1 place-items-center text-xs font-bold opacity-80">
                          Screenshot placeholder
                        </div>
                      </div>
                    ),
                  )}
                </div>
              </section>
            </div>
          </div>
        </div>

        {/* NEXT: another card-sized surface, so browsing feels continuous */}
        <button
          type="button"
          onClick={() => onNavigate(next.id)}
          className="group/next block w-full px-5 py-14 text-left outline-offset-[-6px] focus-visible:outline-2 focus-visible:outline-current sm:px-8 lg:px-12 lg:py-20"
          style={{ background: nextTone.bg, color: nextTone.fg }}
        >
          <span className="mx-auto flex max-w-[1200px] items-end justify-between gap-6">
            <span>
              <span className="block text-xs font-bold md:text-sm">
                Next project
              </span>
              <span className="mt-2 block text-[clamp(2rem,7vw,5.5rem)] font-bold leading-[0.95] tracking-[-0.06em]">
                {next.title}
              </span>
            </span>
            <span
              aria-hidden="true"
              className="grid size-12 shrink-0 place-items-center rounded-full border-[1.5px] border-current text-xl transition-transform duration-500 ease-out group-hover/next:translate-x-1 motion-reduce:transition-none sm:size-14"
            >
              →
            </span>
          </span>
        </button>
      </div>
    </div>,
    document.body,
  );
}
