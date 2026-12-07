import { useMemo, useState } from "react";
// import FlexCarousel from "../elements/FlexCarousel"; // only used by the commented-out block below
import CircularCarousel from "../elements/CircularCarousel";
import Letter from "../elements/Letter";
import Reveal from "../elements/Reveal";
import { assets, type AssetName } from "../../assets";

const filters = ["All", "Personal", "Academic"];

// DUMMY DATA: replace the titles, subtitles and types with your real projects.
const projects: {
  image: AssetName;
  type: string;
  color: string;
  title: string;
  subtitle: string;
}[] = [
  {
    image: "project1",
    type: "Academic",
    color: "#8a38f5",
    title: "CastCrew",
    subtitle:
      "A Workforce Management System for a cleaning company. A web application that allows the company to manage their workforce, including scheduling, time tracking, and payroll.",
  },
  {
    image: "project2",
    type: "Personal",
    color: "#ffc300",
    title: "Orbit",
    subtitle:
      "The concept emphasizes that while the job application process may involve multiple attempts, waiting periods, and occasional setbacks, having a centralized system helps bring direction and organization to the experience.",
  },
  {
    image: "project3",
    type: "Academic",
    color: "#2166ff",
    title: "Ready Seat Go",
    subtitle:
      "A centralized web-based platform for managing school event reservations, streamlining seat allocation, booking oversight, and event coordination.",
  },
  {
    image: "project4",
    type: "Academic",
    color: "#ffc300",
    title: "Ready Seat Go - Mobile Application",
    subtitle:
      "A convenient mobile reservation app that lets users easily browse school events, reserve seats, and manage their bookings on the go.",
  },
  {
    image: "project5",
    type: "Personal",
    color: "#8a38f5",
    title: "Pixeleir",
    subtitle:
      "A creative portfolio showcasing my journey in web development and UI/UX design, blending technology, functionality, and visual storytelling into one interactive experience.",
  },
];

// A plain colored card, shown while an image path in assets.ts is still ""
function placeholder(color: string, label: string) {
  const ink = color === "#ffc300" ? "#002c8f" : "#ffffff";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000"><rect width="800" height="1000" fill="${color}"/><text x="400" y="510" fill="${ink}" font-family="sans-serif" font-size="52" font-weight="700" text-anchor="middle">${label}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

// Panorama looks through the inside of a cylinder, so the fewer cards on the ring, the
// wider the angle between them and the more the cards near the edges get stretched.
// ~20 cards keeps ~5 in view at a gentle angle, so we repeat the projects up to this count.
const RING_SIZE = 15;

export default function Projects() {
  const [active, setActive] = useState("All");

  const items = useMemo(
    () =>
      projects
        .filter((project) => active === "All" || project.type === active)
        .map((project) => ({
          src:
            assets[project.image] || placeholder(project.color, project.image),
          alt: `${project.title} preview`,
          title: project.title,
          subtitle: project.subtitle,
        })),
    [active],
  );

  // Repeat the projects around the ring (5 projects → 4 laps of 5, so it reads as a loop of 5)
  const slides = useMemo(
    () =>
      items.length === 0
        ? items
        : Array.from(
            { length: Math.ceil(RING_SIZE / items.length) * items.length },
            (_, i) => items[i % items.length],
          ),
    [items],
  );

  return (
    <section id="projects" className="@container relative">
      <div className="relative flex flex-col items-center overflow-hidden bg-[#0D0F14] py-16 text-center text-[#F4F2EC] lg:block lg:aspect-[1920/1080] lg:py-0 gap-8">
        <Reveal className="px-5 lg:absolute lg:inset-x-0 lg:top-[10.18%] lg:z-10">
          <div className="flex justify-center gap-2 text-xs sm:text-xs md:text-sm lg:text-base leading-normal lg:gap-[0.5cqw]">
            {filters.map((filter, index) => (
              <span key={filter} className="flex gap-2 lg:gap-[0.5cqw]">
                {index > 0 && <span aria-hidden>·</span>}
                <button
                  type="button"
                  aria-pressed={active === filter}
                  onClick={() => setActive(filter)}
                  className={`min-h-6 cursor-pointer transition hover:opacity-70 ${active === filter ? "font-bold" : ""}`}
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

        <div className="relative mt-6 h-[420px] w-full sm:h-[480px] lg:absolute lg:inset-x-0 lg:top-[34%] lg:mt-0 lg:h-[62%]">
          <CircularCarousel
            items={slides}
            preset="panorama"
            intro="spin"
            cardWidth={170}
            aspectRatio={0.75}
            gap={24}
            speed={14}
            captions
            tilt={0}
            curve={1}
            autoplay="step"
            interval={3}
            direction="left"
            momentum={0.65}
            snap
            pauseOnHover
            focusOnClick
            draggable
            parallax={0.15}
            stretch={0}
            fadeColor="#ffffff"
            depthFade={0.4}
            innerShade={0.6}
            cornerRadius={12}
          />
        </div>
      </div>
    </section>
  );
}
