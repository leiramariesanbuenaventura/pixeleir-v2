/**
 * All About copy lives here so it can be edited without touching layout code.
 */

export type Tone = "ink" | "blue" | "muted";
export type HeadlineIcon = "code" | "bulb" | "cursor" | "pencil";

export type HeadlinePhrase = {
  text: string;
  tone: Tone;
  icon?: HeadlineIcon;
};

export const aboutLabel = "(01) About";

export const headline: HeadlinePhrase[] = [
  { text: "Hi, I’m Leira, a", tone: "ink" },
  { text: "creative developer", tone: "blue", icon: "code" },
  { text: "who turns", tone: "ink" },
  { text: "quiet ideas", tone: "muted", icon: "bulb" },
  { text: "into interfaces", tone: "ink" },
  { text: "people enjoy using,", tone: "blue", icon: "cursor" },
  { text: "sketched in Figma,", tone: "muted", icon: "pencil" },
  { text: "shipped in code.", tone: "ink" },
];

export type Craft = {
  index: string;
  title: string;
  body: string;
  icon: "pencil" | "code" | "search" | "chat";
  /** Relative parallax drift so each icon moves at its own speed. */
  drift: number;
};

export const facts: { label: string; value: string }[] = [
  {
    label: "Studied",
    value: "BS Computer Science, Application Development",
  },
  {
    label: "Experience",
    value: "Software developer and UX/UI internships",
  },
  {
    label: "Design values",
    value: "Scalability ✦ Accessibility ✦ Iteration",
  },
  {
    label: "Interested in roles",
    value: "Creative Developer ✦ UI/UX Enthusiast ✦ Software Developer",
  },
];

export const marqueeText = "Creative Developer ✦ UI/UX Enthusiast ✦ ";
