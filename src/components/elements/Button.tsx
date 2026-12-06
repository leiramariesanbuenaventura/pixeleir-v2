import type { CSSProperties, MouseEventHandler, ReactNode } from "react";
import { ArrowUpIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type ButtonRoundedVariant = "solid" | "outline" | "ghost" | "link";
export type ButtonRoundedSize = "sm" | "md" | "lg";
export type ButtonRoundedColor =
  | "yellow"
  | "blue"
  | "purple"
  | "mint"
  | "dirtywhite"
  | "cream";

export type ButtonRoundedProps = {
  label: string;
  /** With an href it renders a link, without one it renders a <button> */
  href?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
  /**
   * solid   – filled pill (default)
   * outline – coloured border, fills on hover
   * ghost   – no fill, soft tint on hover
   * link    – plain underlined text with an arrow
   */
  variant?: ButtonRoundedVariant;
  /** Colour theme, works with every variant. Default "yellow" */
  color?: ButtonRoundedColor;
  /** sm = text-xs, md = text-sm (default), lg = text-sm on mobile, text-base from md up */
  size?: ButtonRoundedSize;
  /** Show the arrow circle. Default true */
  showIcon?: boolean;
  /** Swap the arrow for any icon / node */
  icon?: ReactNode;
  /** Force new-tab behaviour. By default only absolute http(s) links open in a new tab */
  external?: boolean;
  /** Only used when there is no href */
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
};

/**
 * bg  – fill colour
 * ink – text/icon colour placed on top of the fill
 * fg  – text/border colour used on the page background (outline, ghost, link)
 * To add a colour, add a name to ButtonRoundedColor and an entry here.
 */
const COLORS: Record<
  ButtonRoundedColor,
  { bg: string; ink: string; fg: string }
> = {
  yellow: { bg: "#FFC300", ink: "#0040CC", fg: "#0040CC" },
  blue: { bg: "#004FFF", ink: "#FFFFFF", fg: "#004FFF" },
  purple: { bg: "#8A38F5", ink: "#FFFFFF", fg: "#8A38F5" },
  mint: { bg: "#21FFAA", ink: "#0D0F14", fg: "#0D0F14" },
  cream: { bg: "#F4F2EC", ink: "#0D0F14", fg: "#F4F2EC" }, // for dark backgrounds
  dirtywhite: { bg: "#F4F2EC", ink: "#333333", fg: "#F4F2EC" }, // for light backgrounds
};

// The colour is fed in through CSS variables (--btn, --ink, --fg), so each variant is
// written once. Class names are complete strings so Tailwind can find them.
// `group-hover` lets hovering either the label or the circle animate both.
const VARIANTS: Record<ButtonRoundedVariant, { pill: string; circle: string }> =
  {
    solid: {
      pill: "bg-[var(--btn)] text-[var(--ink)]",
      circle: "bg-[var(--btn)] text-[var(--ink)]",
    },
    outline: {
      pill: "border-1 border-[var(--btn)] text-[var(--fg)] group-hover:bg-[var(--btn)] group-hover:text-[var(--ink)]",
      circle:
        "border-1 border-[var(--btn)] text-[var(--fg)] group-hover:bg-[var(--btn)] group-hover:text-[var(--ink)]",
    },
    ghost: {
      pill: "text-[var(--fg)] group-hover:bg-[color-mix(in_srgb,var(--btn)_15%,transparent)]",
      circle:
        "bg-[color-mix(in_srgb,var(--btn)_15%,transparent)] text-[var(--fg)] group-hover:bg-[color-mix(in_srgb,var(--btn)_30%,transparent)]",
    },
    link: {
      pill: "px-0 text-[var(--fg)] underline underline-offset-4 decoration-[color-mix(in_srgb,var(--fg)_40%,transparent)] group-hover:decoration-[var(--fg)]",
      circle: "text-[var(--fg)]",
    },
  };

const SIZES: Record<
  ButtonRoundedSize,
  { pill: string; circle: string; glyph: string }
> = {
  sm: {
    pill: "h-8 px-4 text-xs md:h-9",
    circle: "size-8 md:size-9",
    glyph: "size-3.5 md:size-4",
  },
  md: {
    pill: "h-10 px-5 text-sm md:h-11 md:px-6",
    circle: "size-10 md:size-11",
    glyph: "size-4 md:size-[1.125rem]",
  },
  lg: {
    pill: "h-12 px-6 text-sm md:h-14 md:px-8 md:text-base",
    circle: "size-12 md:size-14",
    glyph: "size-[1.125rem] md:size-5",
  },
};

export function ButtonRounded({
  label,
  href,
  onClick,
  variant = "solid",
  color = "yellow",
  size = "md",
  showIcon = true,
  icon,
  external,
  type = "button",
  disabled,
  className,
}: ButtonRoundedProps) {
  const isLink = variant === "link";
  const v = VARIANTS[variant];
  const s = SIZES[size];
  const c = COLORS[color];

  const vars = {
    "--btn": c.bg,
    "--ink": c.ink,
    "--fg": c.fg,
  } as CSSProperties;

  const content = (
    <>
      <span
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-full font-semibold leading-none transition-colors",
          s.pill,
          v.pill,
          isLink && "h-auto", // link variant: just text, no fixed height
        )}
      >
        {label}
      </span>

      {showIcon && (
        <span
          aria-hidden="true"
          className={cn(
            "inline-flex shrink-0 items-center justify-center rounded-full transition-colors",
            !isLink && s.circle,
            v.circle,
          )}
        >
          {icon ?? (
            <ArrowUpIcon
              className={cn(
                s.glyph,
                "transition-transform group-hover:rotate-45 motion-reduce:transition-none",
              )}
            />
          )}
        </span>
      )}
    </>
  );

  const rootClass = cn(
    "group inline-flex items-center gap-2 transition",
    "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--fg)]",
    "disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50",
    isLink
      ? "rounded-md"
      : "rounded-full hover:scale-105 active:scale-95 motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:active:scale-100",
    className,
  );

  if (href) {
    const openNew = external ?? /^https?:\/\//i.test(href);
    return (
      <a
        href={href}
        onClick={onClick as MouseEventHandler<HTMLAnchorElement>}
        target={openNew ? "_blank" : undefined}
        rel={openNew ? "noreferrer" : undefined}
        aria-disabled={disabled || undefined}
        className={rootClass}
        style={vars}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick as MouseEventHandler<HTMLButtonElement>}
      disabled={disabled}
      className={rootClass}
      style={vars}
    >
      {content}
    </button>
  );
}
