import Asset from "../elements/Asset";
import Letter from "../../components/elements/Letter";
import Reveal from "../../components/elements/Reveal";
import FolderHoverCard, { type Folder } from "../elements/FolderHoverCard";

const otherSkills = [
  "Willingness to learn",
  "Attention to detail",
  "Quick Learner",
  "Adaptable",
  "Collaborative",
];

// "position" places each folder on large screens.
// Edit "summary" and "tools" to change what each hover card shows.
const folders: Folder[] = [
  {
    label: ["Frontend", "Development"],
    position: "lg:left-[62%] lg:top-[18.5%]",
    summary: "Building responsive interfaces.",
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
    label: ["Prototyping"],
    position: "lg:left-[57.15%] lg:top-[45%]",
    summary: "Turning ideas into clickable screens.",
    tools: ["Figma", "Wireframes", "Mobile screens", "Web screens"],
  },
  {
    label: ["Quality", "Assurance"],
    position: "lg:left-[86.4%] lg:top-[11.3%]",
    summary: "Checking that things work and make sense.",
    tools: ["UI/UX audits", "Usability walkthroughs", "JMeter", "WAVE Tool"],
  },
  {
    label: ["UI/UX"],
    position: "lg:left-[88.9%] lg:top-[71.5%]",
    summary: "Designing for the people who use it.",
    tools: ["Figma", "Style guides", "Design handoff"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="@container relative">
      <div
        className="
      flex w-full flex-col items-center justify-center gap-8 overflow-hidden md:gap-24 lg:gap-24 isolate min-h-svh 
        bg-cover bg-center bg-no-repeat
        bg-[#0D0F14]
        md:bg-[url('/assets/illustrations/skills-bg/768x642.svg')]
        lg:bg-[url('/assets/illustrations/skills-bg/1024x655.svg')]
        xl:bg-[url('/assets/illustrations/skills-bg/default.svg')]
        px-4 pb-16 sm:px-8 md:pb-24
        text-center text-[#F4F2EC] md:text-[#0D0F14] xl:text-[#0D0F14] lg:text-[#0D0F14]"
      >
        <Reveal
          className="px-6 py-16 lg:absolute lg:left-[11.2%] lg:top-[25.46%] lg:z-10 lg:w-[42.03%] lg:p-0"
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
          <h2 className="w-full text-left text-[9cqw] lg:text-[5cqw] leading-[0.958] tracking-[-0.06em] py-8">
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
            <p className="max-w-md  lg:max-w-none lg:text-justify text-xs leading-normal sm:text-xs md:text-sm lg:text-base">
              These are the tools I use — from <strong>prototyping </strong>to
              writing clean code and managing infrastructure to debugging,
              automation, and deployment.
            </p>
            <div className="other-skills py-4 text-left">
              <h3 className="max-w-full font-bold text-xs leading-normal sm:text-xs md:text-sm lg:max-w-none lg:text-justify lg:text-base">
                Other Skills
              </h3>
              <ul className="mt-4 flex flex-wrap items-start justify-start gap-3 lg:mt-[0.5cqw] lg:w-[33cqw] lg:justify-start lg:gap-x-[1cqw] lg:gap-y-[1.1cqw]">
                {otherSkills.map((skill) => (
                  <li
                    key={skill}
                    className="flex min-h-6 items-center rounded-full border border-brand bg-brand px-2 text-sm font-bold leading-5 text-white transition hover:-translate-y-1 hover:border-[#F4F2EC] hover:bg-[#F4F2EC] hover:text-[#0D0F14] md:text-sm md:hover:border-[#0D0F14] md:hover:bg-[#0D0F14] md:hover:text-white lg:px-[0.8cqw] lg:py-[0.85cqw] lg:text-[max(10px,0.8cqw)] lg:leading-normal"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        {/* "What tools do i use?" label */}
        <div className="flex flex-row items-start gap-1 mx-auto mt-12 animate-float w-fit lg:absolute lg:left-[10.5%] lg:top-[20%] lg:m-0">
          <p className="mt-1 rounded-lg bg-brand px-4 py-2 text-xs font-semibold text-[#F4F2EC] md:px-8 md:text-sm lg:w-full lg:px-4 lg:text-[max(10px,0.8cqw)] lg:leading-normal">
            Hover over the folders to see what tools I use.
          </p>

          <svg
            width="26"
            height="26"
            viewBox="0 0 26 26"
            aria-hidden="true"
            className="size-5 shrink-0 -rotate-[-160deg]  lg:size-[max(18px,1.4cqw)]"
          >
            <path
              d="M3 2 21 10 12.5 12.5 10 21Z"
              strokeWidth="1.5"
              strokeLinejoin="round"
              style={{ fill: "var(--color-brand)" }}
            />
          </svg>
        </div>
        <ul className="grid grid-cols-2 gap-8 px-6 pt-10 sm:grid-cols-4 lg:contents">
          {folders.map((folder) => (
            <FolderHoverCard key={folder.label.join(" ")} folder={folder} />
          ))}
        </ul>
      </div>
    </section>
  );
}
