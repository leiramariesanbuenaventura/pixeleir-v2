/**
 * All project copy and colors live here, so the layout code never needs editing
 * to add, remove or reword a project. Replace the placeholder text freely.
 *
 * Optional images:
 *   cover  card/page artwork, e.g. "/assets/projects/castcrew-cover.png"
 *   shots  screenshots shown on the project page (placeholders appear if empty)
 */

export type ToneKey =
  | "cobalt"
  | "butter"
  | "violet"
  | "coral"
  | "mint"
  | "lilac";

export type Tone = {
  /** surface color of the card and the page header */
  bg: string;
  /** readable text color on `bg` */
  fg: string;
};

/** Cobalt from the portfolio palette plus accents that read well on the ink background. */
export const tones: Record<ToneKey, Tone> = {
  cobalt: { bg: "#004FFF", fg: "#F4F2EC" },
  butter: { bg: "#FFD84D", fg: "#0D0F14" },
  violet: { bg: "#8A38F5", fg: "#F4F2EC" },
  coral: { bg: "#FF7A59", fg: "#0D0F14" },
  mint: { bg: "#7AE0B0", fg: "#0D0F14" },
  lilac: { bg: "#B9A8FF", fg: "#0D0F14" },
};

export type Category = "Personal" | "Academic" | "Internship";

/** Filter order in the section header ("All" is added automatically). */
export const categories: Category[] = ["Personal", "Academic", "Internship"];

export type ProjectLink = { label: string; href: string };

export type Project = {
  id: string;
  title: string;
  tagline: string;
  /** e.g. Thesis, Internship, Personal */
  category: Category;
  kind: string;
  role: string;
  summary: string;
  highlights: string[];
  stack: string[];
  tone: ToneKey;
  links?: ProjectLink[];
  cover?: string;
  shots?: string[];
};

export const projects: Project[] = [
  {
    id: "castcrew",
    category: "Academic",
    title: "CastCrew",
    tagline: "A workforce management system built for a real client.",
    kind: "Thesis",
    role: "Project leader · UI/UX",
    summary:
      "My thesis: a full-stack workforce management system built for a real client. I led the team and owned the interface, turning the client’s day-to-day scheduling and crew coordination needs into screens people could pick up without a manual.",
    highlights: [
      "Led the team as project leader, from planning through delivery.",
      "Designed the interface and user flows before any code was written.",
      "Built on PHP and Laravel, scoped to what the timeline allowed.",
    ],
    stack: ["PHP", "Laravel", "MySQL", "Figma"],
    tone: "cobalt",
  },
  {
    id: "jobquest",
    category: "Personal",
    title: "JobQuest",
    tagline: "A job application tracker framed as a future archive.",
    kind: "Personal project",
    role: "Design · Full-stack",
    summary:
      "A web app for tracking job applications, framed as an archive of the road to getting hired. It tracks each application’s stage and surfaces metrics such as response rate and interview conversion rate.",
    highlights: [
      "Defined the naming, feature set and metric formulas.",
      "Full-stack build with a typed API and a relational database.",
      "Documented with a full GitHub README.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "NestJS", "Prisma"],
    tone: "butter",
  },
  {
    id: "inspire-wms",
    category: "Internship",
    title: "Workforce Management System",
    tagline: "Web and mobile tooling for a workforce platform.",
    kind: "Internship",
    role: "Software developer intern",
    summary:
      "My software developer internship at Inspire Holdings, working on a workforce management system across web and mobile in an Agile team.",
    highlights: [
      "Worked across a Next.js web app, a NestJS backend and an Expo mobile app.",
      "Took part in Agile ceremonies and shipped in short iterations.",
      "Frontend and email template work for LoopWork.",
    ],
    stack: ["Next.js", "NestJS", "Expo", "Agile"],
    tone: "violet",
  },
  {
    id: "loopwork-email",
    category: "Internship",
    title: "LoopWork Email",
    tagline: "A responsive HTML email built from a visual reference.",
    kind: "Internship",
    role: "Frontend",
    summary:
      "An HTML and CSS email template for LoopWork, rebuilt from a visual reference. Email clients are unforgiving, so the work was matching the design closely while keeping it robust across clients and screen sizes.",
    highlights: [
      "Matched the reference closely using email-safe HTML and CSS.",
      "Kept the layout stable across screen sizes.",
    ],
    stack: ["HTML", "CSS"],
    tone: "coral",
  },
  {
    id: "pixeleir",
    category: "Personal",
    title: "Pixeleir",
    tagline: "This portfolio: draggable desk, parallax and folders.",
    kind: "Personal project",
    role: "Design · Development",
    summary:
      "The site you’re on. A hero with a draggable desk scene, a parallax transition into the About section, and a skills shelf made of folders that open on click.",
    highlights: [
      "Designed in Figma, then built component by component.",
      "Scroll-linked parallax driven by CSS variables, with no scroll re-renders.",
      "Respects reduced-motion settings and scales down on small screens.",
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "GSAP"],
    tone: "lilac",
    links: [
      {
        label: "Source on GitHub",
        href: "https://github.com/leiramariesanbuenaventura/pixeleir-v2",
      },
    ],
  },
  {
    id: "merchants-seeker",
    category: "Academic",
    title: "The Merchant’s Seeker",
    tagline: "A Unity game where I led quality assurance.",
    kind: "Academic",
    role: "QA lead",
    summary:
      "A game built in Unity and C# as a team project. I served as QA lead, planning test passes and tracking down bugs so the build stayed playable as features landed.",
    highlights: [
      "Organized test passes and reported issues for the team.",
      "Kept bug tracking clear so fixes were easy to prioritize.",
    ],
    stack: ["Unity", "C#"],
    tone: "mint",
  },
];
