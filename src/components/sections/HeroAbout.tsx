import { useRef, type CSSProperties } from "react";
import Hero from "./Hero";
import About from "./About-Me";
import { useScrollDepth } from "../../hooks/useScrollDepth";

/**
 * Renders Hero and About as one continuous scene.
 *
 * On tablet and desktop the Hero pins while the About sheet slides over it,
 * the Hero dims as it recedes, and layers inside About (cobalt fold, sparkles,
 * hinge) travel at different speeds. On phones and under reduced motion the
 * sections simply stack, with the seam layers resting in place.
 *
 * Hero.tsx itself is untouched: swap <Hero /> for <HeroAbout /> in App.tsx.
 */
export default function HeroAbout() {
  const rootRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLElement>(null);

  useScrollDepth(rootRef, aboutRef);

  return (
    <div
      ref={rootRef}
      data-sticky="false"
      data-covered="false"
      className="group relative overflow-x-clip bg-[#0D0F14]"
      style={{ "--p": 0, "--q": 0, "--k": 1 } as CSSProperties}
    >
      {/* Hero layer: pins behind About where there is room, hides once covered */}
      <div className="relative z-0 group-data-[covered=true]:invisible group-data-[sticky=true]:sticky group-data-[sticky=true]:top-0">
        <Hero />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 bg-[#0D0F14]"
          style={{ opacity: "calc(var(--p) * var(--k) * 0.6)" }}
        />
      </div>

      <About ref={aboutRef} />
    </div>
  );
}
