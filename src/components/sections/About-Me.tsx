import Asset from "../elements/Asset";
import Letter from "../../components/elements/Letter";
import Reveal from "../../components/elements/Reveal";
import { links } from "../../assets";
import OptionWheel from "../../components/elements/OptionWheel";
import { ButtonRounded } from "../elements/Button";

export default function AboutMe() {
  return (
    <section id="about" className="@container relative">
      <div className="isolate relative flex flex-col min-h-svh items-center justify-center overflow-hidden bg-brand px-4 py-24 sm:px-8 text-center text-white">
        {/* Blue area with heading and face */}
        <div className="relative h-[110cqw] w-full sm:h-[85cqw] lg:static lg:h-auto">
          <Asset
            name="aboutHair"
            fit="object-cover"
            className="pointer-events-none absolute inset-0 -z-10 size-full object-top"
            fallback="bg-brand text-white items-end! pb-2"
          />

          <h2 className="absolute inset-x-0 top-[18%] z-10 text-center text-white lg:top-[8%] font-bold leading-[0.958] tracking-[-0.06em] lg:mt-[2.5cqw] text-[9cqw] lg:text-[5cqw]">
            <span className="block italic">Let’s talk</span>
            <span className="block whitespace-nowrap font-bold">
              A
              <Letter
                name="aboutLetterB"
                char="b"
                slot={0.7}
                width={0.88}
                height={0.84}
                drop={0.12}
              />
              out M
              <Letter
                name="aboutLetterE"
                char="e"
                slot={0.58}
                width={0.77}
                height={0.77}
                drop={0.05}
              />
            </span>
          </h2>
        </div>

        <div className="text-container-1 px-32 order-2 flex flex-col items-center justify-center gap-4 pt-8 text-brand md:flex-row md:items-start lg:absolute lg:inset-x-0 lg:top-[66.94%] lg:justify-between lg:gap-0 lg:pt-0 lg:pl-[7.08cqw] lg:pr-[7.5cqw]">
          {/* LEFT TEXT */}
          <Reveal
            className="flex flex-row gap-4 order-2 px-8 md:order-2 md:flex-1 lg:w-[32.45cqw] lg:flex-none lg:p-0"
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
            <Asset
              name="asteriskSmall"
              className="absolute right-[-2.1cqw] top-[0.5cqw] hidden! size-[1.3cqw] rounded-full lg:flex!"
              fallback="bg-brand text-transparent"
            />
            <div className="text-left w-full px-4 flex flex-col gap-4">
              <h6 className="text-xs font-bold sm:text-xs md:text-sm lg:text-base">
                The ideas are only as good as the reasoning behind them.
              </h6>
              <p className="max-w-md text-xs leading-normal sm:text-xs md:text-sm lg:max-w-none lg:text-justify lg:text-base">
                They provide direction, but validation, objective reasoning, and
                continuous refinement are{" "}
                <strong>what give those ideas purpose</strong>.
              </p>
            </div>
          </Reveal>

          {/* RIGHT TEXT */}
          <Reveal className="flex flex-row gap-4 order-1 px-8 md:order-1 md:flex-1 lg:w-[30.2cqw] lg:flex-none lg:p-0 justify-center">
            <Asset
              name="asteriskSmall"
              className="size-[1.3cqw] rounded-full"
              fallback="bg-brand text-transparent"
            />
            <div className="text-left w-full flex flex-col gap-4">
              <h6 className="text-xs font-bold sm:text-xs md:text-sm lg:text-base">
                A good design shouldn't only look nice, it should also make
                sense to the people building it
              </h6>
              <p className="max-w-md text-xs leading-normal sm:text-xs md:text-sm lg:max-w-none lg:text-justify lg:text-base">
                I believe that predictions and assumptions are merely{" "}
                <strong>starting points</strong> for a solution, not the
                solution itself.
              </p>
            </div>
          </Reveal>
        </div>

        <ButtonRounded
          label="View my resume"
          size="sm"
          href={links.resume}
          className="order-3 lg:absolute lg:left-1/2 lg:top-[82.2%] lg:-translate-x-1/2"
        />
      </div>
    </section>
  );
}
