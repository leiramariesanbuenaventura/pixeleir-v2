/*
 * ALL YOUR ASSETS AND LINKS ARE HERE.
 * 1. Export the asset from Figma (SVG for shapes/letters, PNG for textured art).
 * 2. Put the file in public/assets/
 * 3. Replace "" with its path, e.g. "/assets/hero-wave.svg"
 * While a value is "", a labeled placeholder is shown instead.
 */
export const assets = {
  // Hero
  heroWave: "/assets/illustrations/hero-wave-3840x2160.svg",
  heroMascot: "/assets/illustrations/hero-mascot.svg",
  heroLetterE1: "/assets/illustrations/hero-letter-e1.svg",
  heroLetterR: "/assets/illustrations/hero-letter-r.svg",
  heroLetterE2: "/assets/illustrations/hero-letter-e2.svg",
  heroLetterT: "/assets/illustrations/hero-letter-t.svg",
  logo: "/assets/icons/logo-white.svg",

  //About
  asteriskSmall: "/assets/illustrations/asterisk-small.svg",
};

export type AssetName = keyof typeof assets;

export const links = {
  resume: "/resume.pdf",
  email: "your@email.com",
  linkedin: "https://www.linkedin.com/",
  github: "https://github.com/",
};
