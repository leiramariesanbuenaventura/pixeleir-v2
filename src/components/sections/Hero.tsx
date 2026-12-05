import Asset from "../elements/Asset";
import Marquee from "../../components/elements/Marquee";
import Letter from "../../components/elements/Letter";
import PillNav from "../elements/Navbar";
import DotField from "../elements/DotField";
import { assets } from "../../assets";

export default function Hero() {
  return (
    <section id="home" className="@container relative">
      <div className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-brand px-4 py-24 sm:px-8 text-center text-white">
        <Asset
          name="heroWave"
          fit="object-cover"
          className="pointer-events-none absolute left-0 h-full w-full"
          fallback="bg-white/5 text-white/60 items-end!"
        />
        {/* DOT FIELD OVERLAY */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <DotField
            dotRadius={1.5}
            dotSpacing={10}
            gradientFrom="#FFFFFF"
            gradientTo="#84AAFF"
            glowColor="#FFC300"
            glowRadius={160}
            glowIntensity={0.6}
            baseOpacity={0.2}
            cursorRadius={220}
            bulgeStrength={0.3}
            holdToZoom={false}
          />
        </div>

        {/* NAVBAR */}
        <div className="absolute inset-x-0 top-0 z-20 flex w-full justify-center px-4 py-8">
          <PillNav
            logo={assets.logo}
            logoAlt="Pixeleir Logo"
            items={[
              { label: "Home", href: "/" },
              { label: "About Me", href: "/About-Me" },
              { label: "Projects", href: "/Projects" },
              { label: "Contact", href: "/Contact" },
            ]}
            activeHref="/"
            itemStyle="plain"
            hoverEffect="glide"
            indicator="dot"
            layout="split"
            surface="none"
            size="sm"
            bounce={0.3}
            stretch={0.61}
            collapse="auto"
            intro
          />
        </div>

        {/* BODY */}
        <div className="flex flex-col justify-center items-center gap-4 w-full lg:absolute lg:inset-x-0">
          <p className="text-xs font-bold leading-normal sm:text-xs md:text-sm lg:text-base">
            Hey,{" "}
            <em>
              I’m <span className="text-sun">Lei</span>
            </em>
            .
          </p>

          <h1 className="text-[9cqw] font-bold leading-[0.958] tracking-[-0.06em] lg:mt-[2.5cqw] lg:text-[5cqw]">
            <span className="block whitespace-nowrap">
              S
              <Letter
                name="heroLetterE1"
                char="e"
                slot={0.5}
                width={0.85}
                height={0.85}
                drop={0.21}
              />
              rving tomo
              <Letter
                name="heroLetterR"
                char="r"
                slot={0.56}
                width={0.85}
                height={0.85}
                drop={0.18}
              />
              row’s
            </span>
            <span className="block whitespace-nowrap">
              t <span> </span>
              <Letter
                name="heroLetterE2"
                char="e"
                slot={0.4}
                width={0.85}
                height={0.85}
                drop={0.25}
              />
              ch
              <span className="pl-[0.25em] lg:pl-[0.4em]">
                <Letter
                  name="heroLetterT"
                  char="t"
                  slot={0.48}
                  width={0.85}
                  height={0.9}
                  drop={0.31}
                />
                oday
              </span>
              <span className="relative ml-[0.1em] inline-block h-[0.72em] w-[1.06em]">
                <span className="absolute -bottom-[0.37em] left-0 block h-[1.23em] w-full animate-float">
                  <Asset
                    name="heroMascot"
                    className="size-full"
                    alt="Pixeleir mascot winking"
                  />
                </span>
              </span>
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-balance  lg:mt-[3.6cqw] lg:max-w-none text-xs leading-normal sm:text-xs md:text-sm lg:text-base">
            <strong className="text-sun">Frontend</strong> by foundation,{" "}
            <strong className="text-sun">Full-Stack</strong> by ambition.
            <em className="block">
              Continuously learning, building, and taking little steps along the
              way
            </em>
          </p>
        </div>
      </div>
      {/* <Marquee className="order-4 w-full pb-4 lg:absolute lg:bottom-[0.8%] lg:left-0 lg:pb-0" /> */}
    </section>
  );
}
