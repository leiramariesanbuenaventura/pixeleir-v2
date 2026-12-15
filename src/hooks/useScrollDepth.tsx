import { useEffect, type RefObject } from "react";

const clamp = (n: number, min = 0, max = 1) => Math.min(max, Math.max(min, n));

/**
 * Drives the Hero -> About depth transition without React re-renders.
 *
 * Writes CSS custom properties straight onto `root`:
 *   --p  arrival progress: 0 when About's top edge enters the viewport,
 *        1 when it reaches the top of the viewport
 *   --q  progress through About: 0 as it enters, 1 as it leaves
 *   --k  motion intensity: 1 desktop, 0.6 tablet, 0.35 phone, 0 reduced motion
 *
 * and two data attributes used by CSS:
 *   data-sticky   "true" when the Hero may pin behind the About sheet
 *   data-covered  "true" once About fully covers the pinned Hero
 *
 * Layers read these with calc(), so scrolling only touches transform/opacity
 * on the compositor. Listeners are attached only while the pair is on screen.
 */
export function useScrollDepth(
  rootRef: RefObject<HTMLElement | null>,
  targetRef: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    const root = rootRef.current;
    const target = targetRef.current;
    if (!root || !target) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const wide = window.matchMedia("(min-width: 1024px)");
    const mid = window.matchMedia("(min-width: 640px)");
    const pinnable = window.matchMedia(
      "(min-width: 768px) and (min-height: 640px)",
    );

    let frame = 0;
    let listening = false;

    const intensity = () =>
      reduce.matches ? 0 : wide.matches ? 1 : mid.matches ? 0.6 : 0.35;

    const write = () => {
      frame = 0;
      const vh = window.innerHeight;
      const rect = target.getBoundingClientRect();
      const k = intensity();
      const p = clamp(1 - rect.top / vh);
      const q = clamp((vh - rect.top) / (vh + rect.height));
      const sticky = k >= 0.6 && pinnable.matches;

      root.style.setProperty("--p", p.toFixed(4));
      root.style.setProperty("--q", q.toFixed(4));
      root.style.setProperty("--k", String(k));
      root.dataset.sticky = String(sticky);
      root.dataset.covered = String(sticky && p >= 0.999);
    };

    const request = () => {
      if (!frame) frame = requestAnimationFrame(write);
    };

    const attach = () => {
      if (listening) return;
      listening = true;
      window.addEventListener("scroll", request, { passive: true });
      window.addEventListener("resize", request);
      request();
    };

    const detach = () => {
      if (!listening) return;
      listening = false;
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };

    // Keep listening while any part of the Hero/About pair is on screen.
    const observer = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? attach() : detach()),
      { rootMargin: "20% 0px 20% 0px" },
    );
    observer.observe(root);

    const mqs = [reduce, wide, mid, pinnable];
    mqs.forEach((mq) => mq.addEventListener("change", request));
    write();

    return () => {
      observer.disconnect();
      detach();
      mqs.forEach((mq) => mq.removeEventListener("change", request));
      if (frame) cancelAnimationFrame(frame);
    };
  }, [rootRef, targetRef]);
}
