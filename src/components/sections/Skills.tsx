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
    position: "lg:left-[56.4%] lg:top-[45%]",
  },
  { label: ["Prototyping"], position: "lg:left-[63.4%] lg:top-[26.85%]" },
  {
    label: ["Quality", "Assurance"],
    position: "lg:left-[80.4%] lg:top-[5.9%]",
  },
  { label: ["UI/UX"], position: "lg:left-[89%] lg:top-[27.1%]" },
];

export default function Skills() {
  return (
    <section id="skills" className="@container relative">
      <div className="flex flex-col min-h-svh items-center gap-4 justify-center overflow-hidden bg-[#FFFFFF] px-4 py-24 sm:px-8 text-center text-brand">
        <Reveal className="px-6 py-16 lg:absolute lg:left-[11.2%] lg:top-[25.46%] lg:z-10 lg:w-[42.03%] lg:p-0">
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
          <div className="flex flex-col gap-4 text-left w-full">
            <p className="max-w-md text-xs leading-normal sm:text-xs md:text-sm lg:max-w-none lg:text-justify lg:text-base">
              These are the tools I use — from <strong>prototyping </strong>to
              writing clean code and managing infrastructure to debugging,
              automation, and deployment.
            </p>
            <h3 className="max-w-full font-bold text-xs leading-normal sm:text-xs md:text-sm lg:max-w-none lg:text-justify lg:text-base">
              Other Skills
            </h3>
            <ul className="mt-4 flex flex-wrap gap-3 lg:mt-[0.5cqw] lg:w-[33cqw] lg:justify-center lg:gap-x-[1cqw] lg:gap-y-[0.8cqw]">
              {otherSkills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-brand px-4 py-3 text-sm font-bold transition hover:-translate-y-1 hover:bg-brand hover:text-white lg:flex lg:h-[3.18cqw] lg:items-center lg:px-[0.8cqw] lg:py-0 lg:text-[max(11px,0.98cqw)]"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* "What tools do i use?" label */}
        <div className="relative mx-auto mt-12 w-max animate-float lg:absolute lg:left-[51.56%] lg:top-[17.2%] lg:m-0">
          <p className="rounded-lg border border-brand bg-brand/12 px-4 py-2 text-lg lg:flex lg:h-[2.66cqw] lg:w-[16.67cqw] lg:items-center lg:justify-center lg:p-0 lg:text-[1.667cqw]">
            What tools do i use?
          </p>
          <Asset
            name="pointer"
            className="absolute -bottom-4 -right-4 size-4 lg:-bottom-[1.4cqw] lg:-right-[1.2cqw] lg:size-[1.4cqw]"
            fallback="bg-brand text-transparent [clip-path:polygon(0_0,100%_35%,35%_100%)]"
          />
        </div>

        <ul className="grid grid-cols-2 gap-8 px-6 pt-10 sm:grid-cols-4 lg:contents">
          {folders.map((folder) => (
            <li
              key={folder.label.join(" ")}
              className={`group flex flex-col items-center lg:absolute lg:z-10 lg:w-[5.94%] ${folder.position}`}
            >
              <Asset
                name="folder"
                className="h-16 w-20 rounded-lg transition duration-300 group-hover:-translate-y-2 group-hover:-rotate-3 lg:h-[4.8cqw] lg:w-[5.94cqw]"
                fallback="bg-sun text-brand"
              />
              <p className="mt-2 text-center text-base font-bold leading-normal lg:mt-[0.8cqw] lg:w-[14cqw] lg:text-[1.667cqw]">
                {folder.label.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
            </li>
          ))}
        </ul>

        {/* Mascot peeking from the bottom */}
        <div className="relative mt-10 h-[80cqw] w-full lg:static lg:m-0 lg:h-auto">
          <Asset
            name="skillsHair"
            fit="object-fill"
            className="absolute left-[5%] top-0 h-full w-[90%] rounded-t-[50%] lg:left-[48.7%] lg:top-[19.26%] lg:h-[80.74%] lg:w-[51.3%]"
            fallback="bg-brand text-white items-start! pt-[30%] [clip-path:polygon(0_62%,22%_68%,42%_52%,54%_0,64%_22%,80%_44%,100%_56%,100%_100%,28%_100%,8%_80%)]"
          />
          <Asset
            name="skillsFace"
            alt="Illustration of Lei winking"
            className="absolute left-[25%] top-[45%] h-[55%] w-[50%] text-white lg:left-[59.3%] lg:top-[76.9%] lg:h-[51%] lg:w-[24.7%] lg:items-start!"
          />
        </div>
      </div>
    </section>
  );
}
