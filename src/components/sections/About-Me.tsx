import { forwardRef, type CSSProperties } from "react";
import Asset from "../elements/Asset";
import Sparkle from "../about/Sparkle";
import Reveal from "../about/Reveal";
import {
  IconBulb,
  IconChat,
  IconCode,
  IconCursor,
  IconPencil,
  IconSearch,
} from "../about/icons";
import {
  aboutLabel,
  facts,
  headline,
  marqueeText,
  type Craft,
  type HeadlineIcon,
  type Tone,
} from "../about/aboutContent";

const BUTTER = "#FFD84D";

/**
 * Parallax helpers. Everything is scaled by --k (motion intensity), so reduced
 * motion and small screens collapse to the resting position automatically.
 */
const lift = (vh: number): CSSProperties => ({
  transform: `translate3d(0, calc((1 - var(--p)) * ${vh}svh * var(--k)), 0)`,
  willChange: "transform",
});

const toneClass: Record<Tone, string> = {
  ink: "text-[#0D0F14]",
  blue: "text-[#004FFF]",
  muted: "text-[#0D0F14]/35",
};

const headlineIcons: Record<HeadlineIcon, typeof IconCode> = {
  code: IconCode,
  bulb: IconBulb,
  cursor: IconCursor,
  pencil: IconPencil,
};

const craftIcons: Record<Craft["icon"], typeof IconCode> = {
  pencil: IconPencil,
  code: IconCode,
  search: IconSearch,
  chat: IconChat,
};

const About = forwardRef<HTMLElement>(function About(_, ref) {
  let wordIndex = 0;

  return (
    <section
      ref={ref}
      id="about"
      aria-labelledby="about-title"
      className="relative z-10 bg-[#0D0F14]"
    >
      {/* ── SEAM: layers that straddle Hero and About ─────────────────── */}
      {/* Cobalt fold: trails behind the paper sheet, then settles as a band */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[3%] -top-[5svh] h-40 rounded-t-[2rem] bg-[#0D0F14] sm:inset-x-[2%] md:rounded-t-[3.5rem]"
        style={lift(9)}
      />
      {/* ── PAPER SHEET ───────────────────────────────────────────────── */}
      <div
        className="relative z-10 overflow-hidden rounded-t-[2rem] bg-[#F4F2EC] text-[#0D0F14] md:rounded-t-[3.5rem]"
        style={lift(4)}
      >
        <div className="relative mx-auto flex w-full max-w-[1200px] flex-col gap-14 px-5 pb-28 pt-20 sm:px-8 md:gap-16 md:pb-40 md:pt-28 lg:pt-32">
          {/* Headline */}
          <div>
            <Reveal>
              <p className="mb-5 text-xs font-bold leading-normal md:text-sm lg:text-base">
                <span className="text-[#004FFF]">{aboutLabel}</span>
              </p>
            </Reveal>

            <h2
              id="about-title"
              className="w-full text-center text-[clamp(2rem,6.4vw,4.75rem)] font-black leading-[0.98] tracking-[-0.055em] sm:max-w-[22ch] lg:max-w-[26ch]"
            >
              {headline.map((phrase, i) => {
                const Icon = phrase.icon ? headlineIcons[phrase.icon] : null;
                const words = phrase.text.split(" ");
                return (
                  <span key={i} className={toneClass[phrase.tone]}>
                    {words.map((word, w) => (
                      <Reveal
                        as="span"
                        key={w}
                        delay={Math.min(wordIndex++, 24) * 35}
                        className="inline-block"
                      >
                        {word}
                        {" "}
                      </Reveal>
                    ))}
                    {Icon && (
                      <Reveal
                        as="span"
                        delay={Math.min(wordIndex++, 24) * 35}
                        className="inline-block"
                      >
                        <Icon className="mr-[0.2em] inline-block size-[0.72em] align-[-0.06em]" />
                      </Reveal>
                    )}
                  </span>
                );
              })}
            </h2>
          </div>
          {/* Fact strip */}
          <Reveal>
            <dl className="grid gap-x-8 gap-y-6 border-t-2 border-[#0D0F14] pt-6 sm:grid-cols-2 lg:grid-cols-4">
              {facts.map((fact) => (
                <div key={fact.label} className="flex flex-col gap-1">
                  <dt className="text-xs font-bold text-[#0D0F14]/50">
                    <span aria-hidden="true">— </span>
                    {fact.label}
                  </dt>
                  <dd className="text-sm font-bold leading-snug text-[#004FFF] md:text-base">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
});

export default About;
