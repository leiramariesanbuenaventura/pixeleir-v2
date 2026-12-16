import { useCallback, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Letter from "../elements/Letter";
import Reveal from "../elements/Reveal";
import FadeIn from "../about/Reveal";
import Sparkle from "../about/Sparkle";
import Carousel from "../elements/Carousel";
import ProjectCard from "../elements/ProjectCard";
import ProjectDetail, { type Rect } from "../elements/ProjectDetail";
import { categories, projects, type Project } from "../../projectsData";

type Active = { id: string; rect: Rect; radius: number };

const filters = ["All", ...categories];

/** Numbers follow the full list, so a project keeps its number when filtered. */
const numberOf = (project: Project) =>
  String(projects.findIndex((p) => p.id === project.id) + 1).padStart(2, "0");

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState<Active | null>(null);
  const cards = useRef(new Map<string, HTMLButtonElement>());
  const activeRef = useRef<Active | null>(null);
  activeRef.current = active;

  const visible = useMemo(
    () => projects.filter((p) => filter === "All" || p.category === filter),
    [filter],
  );

  // the page grows out of (and folds back into) the poster, not the whole card
  const getCard = useCallback(
    (id: string) =>
      cards.current
        .get(id)
        ?.querySelector<HTMLElement>("[data-card-surface]") ?? null,
    [],
  );

  const open = useCallback((project: Project, el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    setActive({
      id: project.id,
      rect: { top: r.top, left: r.left, width: r.width, height: r.height },
      radius: parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0,
    });
  }, []);

  const navigate = useCallback((id: string) => {
    setActive((a) => (a ? { ...a, id } : a));
  }, []);

  const closed = useCallback(() => {
    const id = activeRef.current?.id;
    // commit synchronously so the card is back before focus returns to it
    flushSync(() => setActive(null));
    if (id) cards.current.get(id)?.focus({ preventScroll: true });
  }, []);

  // "Next project" stays inside the current filter, so its card is always on screen
  const index = active ? visible.findIndex((p) => p.id === active.id) : -1;
  const current = index >= 0 ? visible[index] : null;
  const next = current ? visible[(index + 1) % visible.length] : null;

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="@container relative"
    >
      <div className="relative overflow-hidden bg-[#0D0F14] text-[#F4F2EC]">
        <div className="flex w-full flex-col items-center gap-10 pb-24 pt-16 text-center md:gap-12 md:pb-32 md:pt-24 lg:gap-[4cqw] lg:pt-[8cqw]">
          <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col items-center gap-3 lg:gap-[1cqw]">
              <FadeIn>
                <p className="flex items-center justify-center gap-2 text-xs font-bold leading-normal md:text-sm lg:text-base text-brand">
                  (03) Projects
                </p>
              </FadeIn>

              <Reveal className="w-full">
                <h2
                  id="projects-title"
                  className="text-[9cqw] font-bold leading-[0.958] tracking-[-0.06em] lg:mt-[2.5cqw] lg:text-[5cqw]"
                >
                  <span className="block italic">Explore</span>
                  <span className="block whitespace-nowrap font-bold">
                    <Letter
                      name="letterM"
                      char="m"
                      slot={0.6}
                      width={1.2}
                      height={1.2}
                      drop={0.3}
                    />
                    y proj
                    <Letter
                      name="projectsLetterE"
                      char="e"
                      slot={0.5}
                      width={0.93}
                      height={0.93}
                      drop={0.2}
                    />
                    cts
                  </span>
                </h2>
              </Reveal>
            </div>
          </div>

          <Carousel label={`${filter} projects`} resetKey={filter}>
            {visible.map((project, i) => (
              <FadeIn
                as="li"
                key={project.id}
                delay={Math.min(i, 4) * 90}
                className="w-[72vw] max-w-[18rem] shrink-0 snap-start text-left sm:w-64 md:w-72 lg:w-80 lg:max-w-none"
              >
                <ProjectCard
                  ref={(el) => {
                    if (el) cards.current.set(project.id, el);
                    else cards.current.delete(project.id);
                  }}
                  project={project}
                  number={numberOf(project)}
                  hidden={active?.id === project.id}
                  onOpen={open}
                />
              </FadeIn>
            ))}
          </Carousel>
        </div>
      </div>

      {active && current && next && (
        <ProjectDetail
          project={current}
          next={next}
          number={numberOf(current)}
          from={{ rect: active.rect, radius: active.radius }}
          onNavigate={navigate}
          onClosed={closed}
          getCard={getCard}
        />
      )}
    </section>
  );
}
