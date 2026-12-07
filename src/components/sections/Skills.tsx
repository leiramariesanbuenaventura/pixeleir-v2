import { useEffect, useRef, useState } from "react";
import Letter from "../../components/elements/Letter";
import Reveal from "../../components/elements/Reveal";
import FolderFloat from "../elements/FolderFloat";

const otherSkills = [
  "Willingness to learn",
  "Attention to detail",
  "Quick Learner",
  "Adaptable",
  "Collaborative",
];

type Folder = {
  label: string;
  /** Where the folder's centre sits on large screens */
  position: string;
  tools: string[];
};

const folders: Folder[] = [
  {
    label: "Frontend Development",
    position: "lg:left-[64.2%] lg:top-[18.5%]",
    tools: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "Tailwind CSS",
      "Next.js",
    ],
  },
  {
    label: "Prototyping",
    position: "lg:left-[59.4%] lg:top-[45%]",
    tools: ["Figma", "Wireframes", "Mobile screens", "Web screens"],
  },
  {
    label: "Quality Assurance",
    position: "lg:left-[88.6%] lg:top-[11.3%]",
    tools: ["UI/UX audits", "Usability walkthroughs", "JMeter", "WAVE Tool"],
  },
  {
    label: "UI/UX",
    position: "lg:left-[91%] lg:top-[71.5%]",
    tools: ["Figma", "Style guides", "Design handoff"],
  },
];

const clamp = (v: number, lo: number, hi: number) =>
  Math.min(Math.max(v, lo), hi);

type Fit = { width: number; spread: number; openDown: boolean };

/** Places one FolderFloat and sizes it from where it sits in the section. */
function SkillFolder({ folder }: { folder: Folder }) {
  const ref = useRef<HTMLLIElement>(null);
  const [fit, setFit] = useState<Fit>({
    width: 120,
    spread: 82,
    openDown: false,
  });

  useEffect(() => {
    const li = ref.current;
    const section = li?.closest("section");
    if (!li || !section) return;

    const measure = () => {
      const s = section.getBoundingClientRect();
      const r = li.getBoundingClientRect();
      const desktop = window.matchMedia("(min-width: 1024px)").matches;
      const center = r.left + r.width / 2 - s.left;

      const next: Fit = {
        width: desktop ? Math.round(clamp(s.width * 0.085, 96, 160)) : 120,
        // narrower near the edges, so tags don't get cut off
        spread: Math.round(
          clamp(Math.min(center, s.width - center) - 28, 82, 180),
        ),
        // folders near the top open downward
        openDown: desktop && r.top - s.top < s.height * 0.3,
      };

      setFit((prev) =>
        prev.width === next.width &&
        prev.spread === next.spread &&
        prev.openDown === next.openDown
          ? prev
          : next,
      );
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(section);
    return () => ro.disconnect();
  }, []);

  return (
    <li
      ref={ref}
      className={`relative z-10 flex justify-center has-[[data-open]]:z-30 lg:absolute lg:-translate-x-1/2 ${folder.position}`}
    >
      <FolderFloat
        // remount on size changes so the tags are measured again
        key={`${fit.width}-${fit.spread}-${fit.openDown}`}
        items={folder.tools}
        label={folder.label}
        sublabel={`${folder.tools.length} tools`}
        trigger="click"
        closeOnSelect={false}
        width={fit.width}
        height={Math.round(fit.width * 0.74)}
        radius={Math.round(fit.width * 0.08)}
        spread={fit.spread}
        lift={22}
        openDown={fit.openDown}
        folderColor="#0036b3"
        frontColor="#004FFF"
        paperColor="#e0e9ff"
        itemColor="#004FFF"
        itemTextColor="#ffffff"
        labelColor="#ffffff"
        className="text-[11px]! lg:text-[clamp(11px,0.85cqw,14px)]!"
      />
    </li>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="@container relative">
      <div
        className="
          isolate flex min-h-svh w-full flex-col items-center justify-center gap-8 overflow-hidden
          bg-[#0D0F14] bg-cover bg-center bg-no-repeat
          px-6 py-16 sm:px-8 md:gap-12 md:py-24
          text-center text-[#F4F2EC]

          md:bg-[url('/assets/illustrations/skills-bg/768x642.svg')]
          md:text-[#0D0F14]

          lg:min-h-0 lg:aspect-[1024/655] lg:p-0
          lg:bg-[url('/assets/illustrations/skills-bg/1024x655.svg')]

          xl:aspect-[1920/1080]
          xl:bg-[url('/assets/illustrations/skills-bg/default.svg')]
        "
      >
        <Reveal
          className="w-full max-w-md md:max-w-xl lg:absolute lg:left-[11.2%] lg:top-[25.46%] lg:z-10 lg:w-[42.03%] lg:max-w-none"
          highlightColor=""
          mode="scrub"
          splitBy="words"
          effect="fade"
          stagger={0.05}
          duration={0.8}
          smoothing={0}
          baseOpacity={0.1}
          baseRotation={3}
          baseOffset={0}
          enableBlur
          blurStrength={4}
        >
          <h2 className="w-full pb-6 text-left text-[min(9cqw,3.25rem)] leading-[0.958] tracking-[-0.06em] lg:py-8 lg:text-[5cqw]">
            <span className="block italic">Bringing</span>
            <span className="block whitespace-nowrap font-bold">
              ide
              <Letter
                name="skillsLetterA"
                char="a"
                slot={0.6}
                width={0.76}
                height={0.79}
                drop={0.11}
              />
              s to lif
              <Letter
                name="skillsLetterE"
                char="e"
                slot={0.54}
                width={0.68}
                height={0.68}
                drop={0.07}
              />
            </span>
          </h2>
          <div className="flex w-full flex-col gap-4 text-left lg:w-3/4 lg:pr-16">
            <p className="text-xs leading-normal md:text-sm lg:text-justify lg:text-base">
              These are the tools I use — from <strong>prototyping </strong>to
              writing clean code and managing infrastructure to debugging,
              automation, and deployment.
            </p>
            <div className="other-skills py-2 text-left lg:py-4">
              <h3 className="text-xs font-bold leading-normal md:text-sm lg:text-base">
                Other Skills
              </h3>
              <ul className="mt-3 flex flex-wrap items-start justify-start gap-2 lg:mt-[0.5cqw] lg:w-[33cqw] lg:gap-x-[1cqw] lg:gap-y-[1.1cqw]">
                {otherSkills.map((skill) => (
                  <li
                    key={skill}
                    className="flex min-h-6 items-center rounded-full border border-brand bg-brand px-2.5 text-[12px] leading-5 text-white transition hover:-translate-y-1 hover:border-[#F4F2EC] hover:bg-[#F4F2EC] hover:text-[#0D0F14] md:text-xs md:hover:border-[#0D0F14] md:hover:bg-[#0D0F14] md:hover:text-white lg:px-[0.8cqw] lg:py-[0.85cqw] lg:text-[max(10px,0.8cqw)] lg:leading-normal"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        {/* "What tools do i use?" label */}
        {/* <div className="mx-auto flex w-fit animate-float flex-row items-start gap-1 lg:absolute lg:left-[10.5%] lg:top-[20%] lg:m-0">
          <p className="mt-1 rounded-lg bg-brand px-3 py-1.5 text-[11px] font-semibold text-[#F4F2EC] md:px-4 md:py-2 md:text-xs lg:w-full lg:text-[max(10px,0.8cqw)] lg:leading-normal">
            <span className="lg:hidden">Tap</span>
            <span className="hidden lg:inline">Click</span> the folders to see
            what tools I use.
          </p>

          <svg
            width="26"
            height="26"
            viewBox="0 0 26 26"
            aria-hidden="true"
            className="size-4 shrink-0 rotate-[160deg] md:size-5 lg:size-[max(18px,1.4cqw)]"
          >
            <path
              d="M3 2 21 10 12.5 12.5 10 21Z"
              strokeWidth="1.5"
              strokeLinejoin="round"
              style={{ fill: "var(--color-brand)" }}
            />
          </svg>
        </div> */}

        <ul className="grid w-full max-w-md grid-cols-2 justify-items-center gap-x-4 gap-y-6 sm:max-w-2xl sm:grid-cols-4 lg:contents">
          {folders.map((folder) => (
            <SkillFolder key={folder.label} folder={folder} />
          ))}
        </ul>
      </div>
    </section>
  );
}
