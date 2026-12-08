/*
 * ALL YOUR ASSETS AND LINKS ARE HERE.
 * 1. Export the asset from Figma (SVG for shapes/letters, PNG for textured art).
 * 2. Put the file in public/assets/
 * 3. Replace "" with its path, e.g. "/assets/hero-wave.svg"
 * While a value is "", a labeled placeholder is shown instead.
 */
export const assets = {
  // Hero
  heroWave: "/assets/illustrations/hero-wave.svg",
  heroMascot: "/assets/illustrations/hero-mascot.svg",
  heroLetterE1: "/assets/illustrations/hero-letter-e1.svg",
  heroLetterR: "/assets/illustrations/hero-letter-r.svg",
  heroLetterE2: "/assets/illustrations/hero-letter-e2.svg",
  heroLetterT: "/assets/illustrations/hero-letter-t.svg",
  logo: "/assets/icons/logo-white.svg",

  //About
  aboutHair: "/assets/illustrations/about-hair.svg", // textured blue background (export as PNG)
  aboutLetterB: "/assets/illustrations/about-letter-b.svg",
  aboutLetterE: "/assets/illustrations/about-letter-e.svg",
  asteriskSmall: "/assets/illustrations/asterisk-small.svg",

  // Skills
  skillsBg: "/assets/illustrations/skills-bg.svg",
  folder: "/assets/illustrations/skills-folder.svg",
  pointer: "/assets/illustrations/skills-arrow-head.svg",
  skillsLetterA: "/assets/illustrations/skills-letter-a.svg",
  skillsLetterE: "/assets/illustrations/skills-letter-e.svg",

  // Projects and Designs
  letterM: "/assets/illustrations/projects-letter-m.svg",
  projectsLetterE: "/assets/illustrations/projects-letter-e.svg",
  designsLetterE: "/assets/illustrations/designs-letter-e.svg",
  project1: "/assets/illustrations/projects-bg/castcrew-project1.webp",
  project2: "/assets/illustrations/projects-bg/orbit-project-2.webp",
  project3: "/assets/illustrations/projects-bg/pixeleir-project-3.webp",
  project4: "/assets/illustrations/projects-bg/readyseatgomob-project-4.webp",
  project5: "/assets/illustrations/projects-bg/readyseatgoweb-project-5.webp",
  creative1: "",
  creative2: "",
  creative3: "",
  creative4: "",
  email1: "",
  email2: "",
  email3: "",
  email4: "",
  redesign1: "",
  redesign2: "",
  redesign3: "",
  redesign4: "",

  //Desk Scatter
  deskSvg1: "/assets/illustrations/desk-scatter/stickynote-white.svg",
  deskSvg2: "/assets/illustrations/desk-scatter/stickynote-blue.svg",
  deskSvg3: "/assets/illustrations/desk-scatter/stickynote-white.svg",
  deskSvg4: "/assets/illustrations/desk-scatter/stickynote-white.svg",

  // Contact
  contactBg: "/assets/illustrations/contact-bg.svg",
  linkedin: "/assets/illustrations/linkedin-logo.svg",
  github: "/assets/illustrations/github-logo.svg",
  contactLetterE: "/assets/illustrations/contact-letter-e.svg",
  contactLetterU: "/assets/illustrations/contact-letter-u.svg",

  behindTheWorkLetterE: "/assets/illustrations/behindtheworks-letter-e.svg",
};

export type AssetName = keyof typeof assets;

export const links = {
  resume: "/resume.pdf",
  email: "leiramariesanbuenaventura@gmail.com",
  linkedin: "www.linkedin.com/in/leiramarie-san-buenaventura-9777b4398",
  github: "https://github.com/leiramariesanbuenaventura",
};
