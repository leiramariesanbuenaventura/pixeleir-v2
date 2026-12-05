import { useState } from "react";
import Asset from "../elements/Asset";
import Letter from "../../components/elements/Letter";
import Reveal from "../../components/elements/Reveal";
import type { AssetName } from "../../assets";

const filters = ["All", "Personal", "Academic"];

// Change "type" to match your real projects.
// "position" places each card on large screens.
const projects: {
  image: AssetName;
  type: string;
  color: string;
  position: string;
}[] = [
  {
    image: "project1",
    type: "Personal",
    color: "bg-grape",
    position:
      "lg:left-[15.64%] lg:top-[61.25%] lg:w-[12.89%] lg:-rotate-[21.4deg]",
  },
  {
    image: "project2",
    type: "Academic",
    color: "bg-sun",
    position:
      "lg:left-[23.85%] lg:top-[49.24%] lg:z-10 lg:w-[18.56%] lg:-rotate-[12.4deg]",
  },
  {
    image: "project3",
    type: "Personal",
    color: "bg-card",
    position: "lg:left-[40.16%] lg:top-[45.28%] lg:z-20 lg:w-[20%]",
  },
  {
    image: "project4",
    type: "Academic",
    color: "bg-sun",
    position:
      "lg:left-[57.8%] lg:top-[49.24%] lg:z-10 lg:w-[18.56%] lg:rotate-[12.4deg]",
  },
  {
    image: "project5",
    type: "Personal",
    color: "bg-grape",
    position:
      "lg:left-[71.8%] lg:top-[61.25%] lg:w-[12.89%] lg:rotate-[16.6deg]",
  },
];

export default function Projects() {
  const [active, setActive] = useState("All");

  return (
    <section id="projects" className="@container relative">
      <div className="relative flex flex-col items-center overflow-hidden bg-white py-16 text-center text-brand lg:block lg:aspect-[1920/1080] lg:py-0">
        <Reveal className="px-5 lg:absolute lg:inset-x-0 lg:top-[10.18%]">
          <div className="flex justify-center gap-2 text-xs sm:text-xs md:text-sm lg:text-base leading-normal lg:gap-[0.5cqw]">
            {filters.map((filter, index) => (
              <span key={filter} className="flex gap-2 lg:gap-[0.5cqw]">
                {index > 0 && <span aria-hidden>·</span>}
                <button
                  type="button"
                  aria-pressed={active === filter}
                  onClick={() => setActive(filter)}
                  className={`cursor-pointer transition hover:opacity-70 ${active === filter ? "font-bold" : ""}`}
                >
                  {filter}
                </button>
              </span>
            ))}
          </div>
          <h2 className="text-[9cqw] font-bold leading-[0.958] tracking-[-0.06em] lg:mt-[2.5cqw] lg:text-[5cqw]">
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

        {/* Swipeable row on phones, fanned cards on large screens */}
        <ul className="mt-10 flex w-full snap-x snap-mandatory gap-4 overflow-x-auto px-[18%] py-4 lg:contents">
          {projects.map((project) => (
            <li
              key={project.image}
              className={`aspect-square w-[64cqw] max-w-80 shrink-0 snap-center transition duration-300 hover:-translate-y-3 lg:absolute lg:max-w-none ${project.position} ${active === "All" || active === project.type ? "" : "opacity-30"}`}
            >
              <Asset
                name={project.image}
                fit="object-cover"
                alt={`${project.type} project`}
                className={`size-full rounded-[32px] text-white lg:rounded-[1.667cqw] ${project.color}`}
                fallback={project.color}
              />
            </li>
          ))}
        </ul>

        <p className="mt-8 max-w-xl px-6 text-xs leading-normal sm:text-xs md:text-sm lg:text-base lg:absolute lg:left-[22.86%] lg:top-[88.8%] lg:m-0 lg:w-[57.3%] lg:max-w-none px-24 lg:text-justify">
          These are my <strong>outputs mix</strong>, mix of things I've built to
          learn, to ship, and to solve real problems, on my own and with teams.
        </p>
      </div>
    </section>
  );
}
