import type { CSSProperties } from "react";
import Asset from "../elements/Asset";
import Marquee from "../../components/elements/Marquee";
import Letter from "../../components/elements/Letter";
import PillNav from "../elements/Navbar";
import { assets, links } from "../../assets";
import { ButtonRounded } from "../elements/Button";
import DeskScatter from "../elements/DeskScatter";

export default function Hero() {
  return (
    <section id="home" className="@container relative">
      <div className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-[#0D0F14] px-4 py-24 sm:px-8 text-center text-[#F4F2EC]">
        {/* DESK SCATTER: draggable 3D desk objects (decorative layer) */}
        <DeskScatter />

        {/*
          NAVBAR and BODY use pointer-events-none so their empty areas let
          drags reach the desk objects. Only links, buttons and the menu list
          take pointer input.
        */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex w-full justify-center px-4 py-5 sm:py-8 [&_a]:pointer-events-auto [&_button]:pointer-events-auto [&_ul]:pointer-events-auto">
          <PillNav
            logo={assets.logo}
            logoAlt="Pixeleir Logo"
            items={[
              { label: "Home", href: "#home" },
              { label: "About Me", href: "#about" },
              { label: "Projects", href: "#projects" },
              { label: "Contact", href: "#contact" },
            ]}
            logoHref="#home"
            activeHref="#home"
            // background of the phone menu, so its links stay readable
            style={{ "--pn-panel": "#0040cc" } as CSSProperties}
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
        <div className="pointer-events-none relative z-[15] flex w-full flex-col items-center justify-center gap-4 lg:z-auto">
          <p className="text-xs font-bold leading-normal md:text-sm lg:text-base">
            Hey,{" "}
            <em>
              I’m <span className="text-[#004FFF]">Lei</span>
            </em>
            .
          </p>

          <h1 className="text-[min(9cqw,3.25rem)] font-bold leading-[0.958] tracking-[-0.06em] lg:mt-[2.5cqw] lg:text-[5cqw]">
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

          <p className="mx-auto mt-4 max-w-xs text-balance text-xs leading-normal sm:max-w-xl md:text-sm lg:mt-[3.6cqw] lg:max-w-none lg:text-base">
            <strong className="text-[#004FFF]">Frontend</strong> by foundation,{" "}
            <strong className="text-[#004FFF]">Full-Stack</strong> by ambition.
            <em className="block">
              Continuously learning, building, and taking little steps along the
              way
            </em>
          </p>

          <div className="flex flex-row flex-wrap justify-center gap-3 py-8 [zoom:0.75] sm:gap-4 md:[zoom:0.85] lg:[zoom:1] [&_a]:pointer-events-auto [&_button]:pointer-events-auto">
            <ButtonRounded
              label="See selected works"
              href="#projects"
              variant="solid"
              color="blue"
              showIcon={false}
            />
            <ButtonRounded
              label="Say Hello"
              href="#contact"
              variant="outline"
              color="dirtywhite"
              showIcon={false}
            />
          </div>
        </div>
      </div>
      {/* <Marquee className="order-4 w-full pb-4 lg:absolute lg:bottom-[0.8%] lg:left-0 lg:pb-0" /> */}
    </section>
  );
}
