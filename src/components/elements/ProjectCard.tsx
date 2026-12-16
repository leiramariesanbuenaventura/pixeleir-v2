import { forwardRef } from "react";
import Sparkle from "../about/Sparkle";
import { tones, type Project } from "../../projectsData";

type ProjectCardProps = {
  project: Project;
  number: string;
  /** true while this card's page is open (the page is standing in for it) */
  hidden: boolean;
  /** receives the poster element: the surface the page grows out of */
  onOpen: (project: Project, surface: HTMLElement) => void;
};

/**
 * A poster with its caption underneath. Only the poster (data-card-surface)
 * is what the project page expands from; the caption stays put. Hover effects
 * stay inside the poster so its measured rectangle is always the true one.
 */
const ProjectCard = forwardRef<HTMLButtonElement, ProjectCardProps>(
  function ProjectCard({ project, number, hidden, onOpen }, ref) {
    const tone = tones[project.tone];

    return (
      <button
        ref={ref}
        type="button"
        data-project-id={project.id}
        aria-haspopup="dialog"
        aria-label={`${project.title}: open project`}
        onClick={(e) => {
          const surface = e.currentTarget.querySelector<HTMLElement>(
            "[data-card-surface]",
          );
          if (surface) onOpen(project, surface);
        }}
        className="group/card block w-full text-left text-[#F4F2EC] outline-offset-8 focus-visible:outline-2 focus-visible:outline-[#F4F2EC]"
      >
        <span
          data-card-surface
          className="relative flex aspect-[3/4] w-full flex-col justify-between overflow-hidden rounded-[1.5rem] p-4 lg:rounded-[2rem] lg:p-5"
          style={{
            background: tone.bg,
            color: tone.fg,
            visibility: hidden ? "hidden" : "visible",
          }}
        >
          {project.cover ? (
            <img
              src={project.cover}
              alt=""
              draggable={false}
              className="pointer-events-none absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover/card:scale-[1.05] motion-reduce:transition-none"
            />
          ) : (
            <>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-[0.12em] -left-[0.04em] select-none text-[clamp(8rem,34vw,10rem)] font-bold leading-none tracking-[-0.08em] opacity-[0.16] transition-transform duration-700 ease-out group-hover/card:translate-x-2 motion-reduce:transition-none sm:text-[9rem] lg:text-[11rem]"
              >
                {number}
              </span>
              <Sparkle
                color="currentColor"
                className="pointer-events-none absolute left-1/2 top-[38%] size-16 -translate-x-1/2 -translate-y-1/2 transition-transform duration-700 ease-out group-hover/card:rotate-90 motion-reduce:transition-none lg:size-20"
              />
            </>
          )}

          <span className="relative flex items-center justify-between text-xs font-bold md:text-sm">
            <span>({number})</span>
            <span className="rounded-full border-[1.5px] border-current px-2.5 py-1 text-[0.7rem] font-bold leading-none md:text-xs">
              {project.kind}
            </span>
          </span>

          <span className="relative flex justify-end">
            <span
              aria-hidden="true"
              className="grid size-11 place-items-center rounded-full border-[1.5px] border-current text-lg transition-transform duration-500 ease-out group-hover/card:-rotate-45 group-hover/card:scale-110 motion-reduce:transition-none"
            >
              →
            </span>
          </span>
        </span>

        <span className="mt-4 block">
          <span className="block text-xl font-bold leading-tight tracking-[-0.04em] md:text-2xl">
            {project.title}
          </span>
          <span className="mt-1.5 line-clamp-2 block text-xs leading-normal text-[#F4F2EC]/70 md:text-sm">
            {project.tagline}
          </span>
          <span className="mt-3 block text-[0.7rem] font-bold leading-snug md:text-xs">
            <span
              aria-hidden="true"
              className="mr-2 inline-block size-2 rounded-full align-middle"
              style={{ background: tone.bg }}
            />
            {project.stack.slice(0, 3).join(" · ")}
          </span>
        </span>
      </button>
    );
  },
);

export default ProjectCard;
