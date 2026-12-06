import type { CSSProperties } from "react";
import Asset from "../elements/Asset";
import Marquee from "../elements/Marquee";
import Letter from "../elements/Letter";
import PillNav from "../elements/Navbar";
import DotField from "../elements/DotField";
import StickyNotes from "../elements/StickyNotes";
import { assets } from "../../assets";

export default function BehindTheWork() {
  return (
    <section id="home" className="@container relative">
      <div className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-[#0D0F14] px-4 py-24 sm:px-8 text-center text-[#F4F2EC]">
        {/* DOT FIELD OVERLAY */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <DotField
            dotRadius={1.5}
            dotSpacing={10}
            gradientFrom="#F4F2EC"
            gradientTo="#0D0F14"
            glowColor="#0D0F14"
            glowRadius={160}
            glowIntensity={0.6}
            baseOpacity={0.2}
            cursorRadius={220}
            bulgeStrength={0.3}
            holdToZoom={false}
          />
        </div>

        {/* BODY */}
        <div className="relative flex flex-col justify-center items-center w-full lg:absolute lg:inset-x-0">
          <p className="mx-auto mt-4 max-w-xl text-balance  lg:mt-[3.6cqw] lg:max-w-none text-xs leading-normal sm:text-xs md:text-sm lg:text-base">
            <strong className="text-[#F4F2EC]">Diving deeper</strong> into
            ideation
          </p>

          <h1 className="text-[9cqw] font-bold leading-[0.958] tracking-[-0.06em] lg:mt-[2.5cqw] lg:text-[5cqw] italic">
            <span className="block whitespace-nowrap">
              Thoughts{" "}
              <span className="text-brand">
                B
                <Letter
                  name="behindTheWorkLetterE"
                  char="e"
                  slot={0.6}
                  width={0.8}
                  height={0.8}
                  drop={0.1}
                  color="#F4F2EC"
                />
                hind
              </span>
            </span>
            <span className="block whitespace-nowrap">the work</span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-balance lg:mt-[3.6cqw] lg:max-w-none text-xs leading-normal sm:text-xs md:text-sm lg:text-base">
            <em className="block">Case → Problem → Workflow → Delivery</em>
          </p>
        </div>

        {/* STICKY NOTES BOARD (draggable, sits around the heading) */}
        <StickyNotes />
      </div>
      {/* <Marquee className="order-4 w-full pb-4 lg:absolute lg:bottom-[0.8%] lg:left-0 lg:pb-0" /> */}
    </section>
  );
}
