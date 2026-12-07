import Letter from "../../components/elements/Letter";
import Reveal from "../../components/elements/Reveal";

/**
 * From md (768px) up, the section is a "frame" with exactly the same aspect
 * ratio as the background illustration for that breakpoint. The image therefore
 * never gets cropped or over-scaled, and the section height follows the width.
 *
 * Heading and text are positioned as a % of the frame (and sized in cqw), so
 * they move and scale together with the illustration and stay clear of the
 * face in the middle.
 *
 * ── TUNING KNOBS (md and up) ───────────────────────────────────────────────
 *  aspect-[w/h]   must match each SVG's viewBox:  md 768/642, lg 1024/655,
 *                 xl 1920/1080  (check default.svg's viewBox and edit xl).
 *  --head-top     where the "Let's talk About Me" heading starts (% of height)
 *  --text-top     where the two text columns start, i.e. just below the face
 *                 (% of height). Raise it if text touches the face, lower it
 *                 if there is too much empty space or the text runs off the
 *                 bottom.
 *
 * ── SPACING ────────────────────────────────────────────────────────────────
 *  Both text blocks share the same classes (below), so they always match.
 *  under md       one centered column, side padding comes from the section only
 *  md             px 3cqw
 *  lg             px 5cqw (equals 64px at 1280, so it flows into xl)
 *  xl             px-16
 */
const textBlock =
  "flex w-full flex-col items-start gap-4 text-left md:gap-[1.2cqw] md:px-[3cqw] lg:px-[5cqw] xl:px-16";

const textHeading =
  "w-full text-sm font-bold md:text-[clamp(14px,1.9cqw,18px)] lg:text-[clamp(14px,1.4cqw,20px)] xl:text-[clamp(16px,1.15cqw,24px)]";

const textBody =
  "text-xs leading-normal md:text-[clamp(12px,1.45cqw,14px)] lg:text-justify lg:text-[clamp(12px,1.05cqw,16px)] xl:text-[clamp(13px,0.95cqw,18px)]";

export default function AboutMe() {
  return (
    <section id="about" className="@container relative">
      <div
        className="
          isolate flex w-full flex-col items-center justify-center gap-12 overflow-hidden
          min-h-svh bg-[#0D0F14] bg-cover bg-center bg-no-repeat
          px-6 py-16 sm:px-8
          text-center text-[#F4F2EC]

          md:relative md:block md:min-h-0 md:p-0
          md:aspect-[768/642]
          md:bg-[url('/assets/illustrations/aboutme-bg/768x642.svg')]
          md:text-[#0D0F14]
          md:[--head-top:10%] md:[--text-top:64%]

          lg:aspect-[1024/655]
          lg:bg-[url('/assets/illustrations/aboutme-bg/1024x655.svg')]
          lg:[--head-top:12%] lg:[--text-top:67%]

          xl:aspect-[1920/1080]
          xl:bg-[url('/assets/illustrations/aboutme-bg/default.svg')]
          xl:[--head-top:14%] xl:[--text-top:70%]
        "
      >
        {/* Heading: in normal flow on mobile, pinned over the illustration from md up */}
        <div className="relative w-full md:absolute md:inset-x-0 md:top-[var(--head-top)] md:z-10">
          <h2
            className="
              relative z-10 text-center font-bold text-white
              text-[11cqw] leading-[0.958] tracking-[-0.06em]
              sm:text-[9cqw]
              md:text-[6.5cqw]
              lg:text-[5cqw]
            "
          >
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

        {/* Text columns: stacked on mobile, side by side from md up, placed below the face */}
        <div
          className="
            text-container-1 mx-auto flex w-full max-w-md flex-col items-start justify-between gap-8
            md:absolute md:inset-x-0 md:top-[var(--text-top)] md:w-[88%] md:max-w-none md:flex-row md:gap-[4cqw]
            lg:w-[80%] lg:gap-[6cqw]
          "
        >
          {/* Shows second: below on mobile, right column from md up */}
          <Reveal
            className="order-2 flex w-full flex-row justify-center md:flex-1"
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
            <div className={textBlock}>
              <h3 className={textHeading}>
                Good design is not just about aesthetics; it should also make
                sense to the people who bring it to life.
              </h3>
              <p className={textBody}>
                Ideas provide direction, but validation, objective reasoning,
                and continuous refinement are{" "}
                <strong>what turn them into meaningful solutions</strong>.
              </p>
            </div>
          </Reveal>

          {/* Shows first: on top on mobile, left column from md up */}
          <Reveal className="flex w-full flex-row justify-center md:flex-1">
            <div className={textBlock}>
              <h3 className={textHeading}>
                Good ideas need more than creativity; they need sound reasoning.
              </h3>
              <p className={textBody}>
                I see predictions and assumptions as{" "}
                <strong>starting points for exploration</strong>, not as
                conclusions. Every idea deserves to be questioned, tested, and
                refined before becoming a solution.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
