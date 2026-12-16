import { useLayoutEffect } from "react";

/**
 * While `active`: freezes page scroll (without the layout jump from the
 * disappearing scrollbar) and marks the app root `inert`, so keyboard and
 * screen-reader users stay inside the dialog that is portalled to <body>.
 *
 * Runs as a layout effect so the dialog is measured with the lock in place.
 */
export function useModalLock(active: boolean, rootId = "root") {
  useLayoutEffect(() => {
    if (!active) return;

    const html = document.documentElement;
    const body = document.body;
    const prev = {
      htmlOverflow: html.style.overflow,
      bodyPadding: body.style.paddingRight,
    };

    const gutter = window.innerWidth - html.clientWidth;
    html.style.overflow = "hidden";
    if (gutter > 0) body.style.paddingRight = `${gutter}px`;

    const app = document.getElementById(rootId);
    app?.setAttribute("inert", "");

    return () => {
      html.style.overflow = prev.htmlOverflow;
      body.style.paddingRight = prev.bodyPadding;
      app?.removeAttribute("inert");
    };
  }, [active, rootId]);
}
