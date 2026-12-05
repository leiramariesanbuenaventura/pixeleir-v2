import Asset from "../elements/Asset";
import Letter from "../../components/elements/Letter";
import Reveal from "../../components/elements/Reveal";

const otherSkills = [
  "Willingness to learn",
  "Attention to detail",
  "Quick Learner",
  "Adaptable",
  "Collaborative",
];

// "position" places each folder on large screens
const folders = [
  {
    label: ["Frontend", "Development"],
    position: "lg:left-[57.15%] lg:top-[45%]",
  },
  { label: ["Prototyping"], position: "lg:left-[64.15%] lg:top-[26.85%]" },
  {
    label: ["Quality", "Assurance"],
    position: "lg:left-[81.15%] lg:top-[5.9%]",
  },
  { label: ["UI/UX"], position: "lg:left-[89.75%] lg:top-[27.1%]" },
];

export default function Skills() {
  return (
    <section id="skills" className="@container relative">
      <div className="relative isolate flex flex-col min-h-svh items-center gap-4 justify-center overflow-hidden bg-[#FFFFFF] px-4 py-24 sm:px-8 text-center text-brand">
        {/* BACKGROUND IMAGE */}
        <Asset
          name="skillsBg"
          fit="object-cover"
          className="pointer-events-none absolute inset-0 -z-10 size-full"
          fallback="border border-dashed border-brand/40 text-brand items-end! pb-2"
        />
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
          <div className="flex flex-col gap-4 text-left w-3/4 pr-16">
            <p className="max-w-md  lg:max-w-none lg:text-justify text-xs leading-normal sm:text-xs md:text-sm lg:text-base">
              These are the tools I use — from <strong>prototyping </strong>to
              writing clean code and managing infrastructure to debugging,
              automation, and deployment.
            </p>
            <div className="other-skills py-4 text-left">
              <h3 className="max-w-full font-bold text-xs leading-normal sm:text-xs md:text-sm lg:max-w-none lg:text-justify lg:text-base">
                Other Skills
              </h3>
              <ul className="mt-4 flex flex-wrap items-start justify-start gap-3 lg:mt-[0.5cqw] lg:w-[33cqw] lg:justify-start lg:gap-x-[1cqw] lg:gap-y-[0.8cqw]">
                {otherSkills.map((skill) => (
                  <li
                    key={skill}
                    className="flex min-h-6 items-center rounded-full border border-brand px-2 text-sm font-bold leading-5 transition hover:-translate-y-1 hover:bg-brand hover:text-white md:text-sm lg:px-[0.8cqw] lg:py-[0.85cqw] lg:text-[max(10px,0.8cqw)] lg:leading-normal"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        {/* "What tools do i use?" label */}
        <div className="relative mx-auto mt-12 w-max animate-float lg:absolute lg:left-[51.56%] lg:top-[17.2%] lg:m-0">
          <p className="rounded-lg border border-brand bg-brand/12 px-3 py-1.5 md:text-sm lg:text-[max(10px,0.8cqw)] lg:leading-normal lg:px-4 lg:py-2 lg:text-base">
            What tools do i use?
          </p>
          <Asset
            name="pointer"
            className="absolute -bottom-3 -right-3 size-3 lg:-bottom-4 lg:-right-4 lg:size-4"
            fallback="bg-brand text-transparent [clip-path:polygon(0_0,100%_35%,35%_100%)]"
          />
        </div>

        <ul className="grid grid-cols-2 gap-8 px-6 pt-10 sm:grid-cols-4 lg:contents">
          {folders.map((folder) => (
            <li
              key={folder.label.join(" ")}
              className={`group flex flex-col items-center lg:absolute lg:z-10 lg:w-[4.45cqw] ${folder.position}`}
            >
              <Asset
                name="folder"
                className="h-10 w-12 rounded-md md:h-12 md:w-15 transition duration-300 group-hover:-translate-y-2 group-hover:-rotate-3 lg:h-[3.6cqw] lg:w-[4.45cqw]"
                fallback="bg-sun text-brand"
              />
              <p className="mt-2 text-center text-xs font-bold leading-normal md:text-sm lg:mt-[0.6cqw] lg:w-[14cqw] lg:text-sm">
                {folder.label.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
