import { forwardRef, type CSSProperties } from "react";
import Letter from "../elements/Letter";
import Reveal from "../elements/Reveal";
import FadeIn from "../about/Reveal";
import { aboutLabel, facts } from "../about/aboutContent";

/* ── Tokens ─────────────────────────────────────────────────────────── */
const INK = "#0D0F14";
const BLUE = "#004FFF";

const lift = (vh: number): CSSProperties => ({
  transform: `translate3d(0, calc((1 - var(--p)) * ${vh}svh * var(--k)), 0)`,
  willChange: "transform",
});

const TOP_PATH =
  "M302.749 148.378C302.749 148.378 253.69 46.2588 193.91 29.9288C145.254 16.6375 115.181 53.358 115.181 53.358M302.749 148.378C302.749 148.378 307.236 135.752 336.378 129.956C355.807 126.091 382.765 133.435 382.765 133.435M302.749 148.378C317.095 182.558 307.337 174.879 285.97 161.159M285.97 161.159C270.89 151.476 250.027 138.784 227.774 135.674M285.97 161.159C227.491 261.542 285.793 296.114 312.817 281.355C340.182 266.409 321.268 216.988 321.268 216.988M285.97 161.159C286.708 159.892 287.464 158.616 288.239 157.328M227.774 135.674C214.126 133.767 199.956 135.464 186.275 143.667C119.465 183.729 159.613 240.531 197.53 219.077C230.569 200.383 236.129 165.707 227.774 135.674ZM227.774 135.674C220.492 109.502 202.643 86.855 183.201 81.383C134.758 67.7486 125.085 138.88 125.085 138.88";
const BOTTOM_PATH =
  "M296.921 547.209C296.921 547.209 397.777 598.817 412.6 658.988C424.666 707.962 387.202 737.104 387.202 737.104M296.921 547.209C296.921 547.209 309.656 543.041 316.182 514.053C320.533 494.728 313.869 467.594 313.869 467.594M296.921 547.209C263.112 532.01 270.544 541.957 283.723 563.662M283.723 563.662C293.025 578.981 305.189 600.155 307.739 622.48M283.723 563.662C181.904 619.602 148.806 560.45 164.239 533.805C179.867 506.825 228.798 526.974 228.798 526.974M283.723 563.662C285.008 562.957 286.303 562.233 287.61 561.49M307.739 622.48C309.302 636.171 307.251 650.294 298.706 663.765C256.979 729.548 201.203 687.986 223.603 650.62C243.12 618.061 277.925 613.373 307.739 622.48ZM307.739 622.48C333.72 630.416 355.912 648.829 360.894 668.402C373.307 717.172 301.955 725.056 301.955 725.056";
const BLUE_PATH =
  "M97.1586 403.586C97.1586 403.586 191.817 477.085 255.612 463.538C307.537 452.512 318.204 402.839 318.204 402.839M97.1586 403.586C97.1586 403.586 98.9758 417.814 74.435 437.539C58.0745 450.689 29.3153 456.818 29.3153 456.818M97.1586 403.586C67.4202 377.974 80.2239 380.545 106.786 383.222M106.786 383.222C125.532 385.111 151.13 387.053 173.463 379.178M106.786 383.222C113.711 258.992 42.6014 254.421 24.3197 281.662C5.8073 309.247 47.0935 347.169 47.0935 347.169M106.786 383.222C106.698 384.789 106.599 386.376 106.486 387.981M173.463 379.178C187.159 374.349 199.627 365.828 208.533 351.339C252.026 280.583 187.326 245.965 162.03 284.899C139.989 318.823 151.314 354.604 173.463 379.178ZM173.463 379.178C192.765 400.593 220.287 413.498 241.112 409.246C293 398.651 268.146 326.096 268.146 326.096";

function LogoArrangement({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 442 794"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`overflow-visible ${className ?? ""}`}
    >
      <path d={TOP_PATH} stroke={INK} strokeWidth={43} />
      <path d={BOTTOM_PATH} stroke={INK} strokeWidth={41} />
      <path d={BLUE_PATH} stroke={BLUE} strokeWidth={39} />
    </svg>
  );
}

const Intro = () => (
  <p className="max-w-[40ch] text-sm leading-snug md:text-base lg:text-lg">
    <strong className="font-bold">Hi, I’m </strong>
    <strong className="font-bold text-[#004FFF]">Leira</strong>, a creative
    developer who turns <strong className="font-bold">quiet ideas into</strong>{" "}
    <strong className="font-bold text-[#004FFF]">
      interfaces people enjoy using
    </strong>
    , sketched in Figma, shipped in code.
  </p>
);

const About = forwardRef<HTMLElement>(function About(_, ref) {
  return (
    <section
      ref={ref}
      id="about"
      aria-labelledby="about-title"
      className="@container relative z-10 bg-[#0D0F14] min-[426px]:px-[4%] min-[426px]:pb-[8svh] min-[426px]:pt-[6svh]"
    >
      {/* Dark fold that trails behind the card at the Hero seam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[3%] -top-[5svh] h-40 rounded-t-[2rem] bg-[#0D0F14] sm:inset-x-[2%] md:rounded-t-[3.5rem]"
        style={lift(9)}
      />

      <div
        className="relative z-10 overflow-hidden rounded-t-[2rem] bg-[#F4F2EC] text-[#0D0F14] min-[426px]:rounded-[2rem] md:rounded-[3.5rem]"
        style={lift(4)}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden min-[426px]:block"
        >
          <LogoArrangement className="absolute left-[62%] top-[43%] w-[48%] -translate-y-[45%]" />
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col gap-10 px-6 pb-14 pt-16 min-[426px]:w-[76%] min-[426px]:gap-12 min-[426px]:pb-20 min-[426px]:pl-[11%] min-[426px]:pr-0 min-[426px]:pt-20 md:gap-14 md:pb-28 md:pt-28">
          {/* Header — same structure as the Projects header */}
          <div className="flex flex-col gap-3 lg:gap-[1cqw]">
            <FadeIn>
              <p className="flex items-center gap-2 text-xs font-bold leading-normal text-brand md:text-sm lg:text-base">
                {aboutLabel}
              </p>
            </FadeIn>

            <Reveal className="w-full">
              <h2
                id="about-title"
                className="text-[9cqw] font-bold leading-[0.958] tracking-[-0.06em] lg:mt-[2.5cqw] lg:text-[5cqw]"
              >
                <span className="block italic font-normal">Let’s talk</span>
                <span className="block whitespace-nowrap font-bold">
                  A
                  <Letter
                    name="aboutLetterB"
                    char="b"
                    slot={0.65}
                    width={0.85}
                    height={0.9}
                    drop={0.15}
                  />
                  out M
                  <Letter
                    name="aboutLetterE"
                    char="e"
                    slot={0.65}
                    width={0.85}
                    height={0.85}
                    drop={0.15}
                  />
                </span>
              </h2>
            </Reveal>
          </div>

          <FadeIn>
            <Intro />
          </FadeIn>

          <FadeIn>
            <dl
              className="grid gap-x-6 gap-y-5 min-[426px]:[grid-template-columns:repeat(var(--n),minmax(0,1fr))]"
              style={{ "--n": facts.length } as CSSProperties}
            >
              {facts.map((fact) => (
                <div key={fact.label} className="flex flex-col gap-0.5">
                  <dt className="text-[0.7rem] font-bold text-[#0D0F14]/45 md:text-xs">
                    <span aria-hidden="true">-</span>
                    {fact.label}
                  </dt>
                  <dd className="text-[0.7rem] font-bold leading-snug text-[#004FFF] md:text-sm">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </FadeIn>
        </div>
      </div>
    </section>
  );
});

export default About;
