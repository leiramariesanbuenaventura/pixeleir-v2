/**
 * deskItems.tsx — everything that lives ON the canvas.
 *
 * This is the only file you need to touch to add, move or remove objects.
 * The canvas engine (grid, panning, dragging, arrows) is in DeskScatter.tsx.
 *
 * HOW TO ADD YOUR OWN SVG
 *  1. Export the SVG and put it in public/assets/ (like your other art).
 *  2. In src/assets.ts set one of the desk slots, e.g.
 *         deskSvg1: "/assets/illustrations/my-star.svg",
 *     (add these four keys once, next to the others):
 *         deskSvg1: "", deskSvg2: "", deskSvg3: "", deskSvg4: "",
 *     While a slot is "" a labelled placeholder is shown, exactly like the
 *     rest of your site.
 *  3. Position / size / tilt it in the `svgSlots` list below.
 *
 * HOW TO ADD ANY OTHER ELEMENT
 *  Add an entry to `customItems`:
 *      { id: "my-badge", x: "50%", y: "88%", content: <MyBadge /> }
 *  `x` / `y` are CSS left/top inside the hero. Use values outside 0–100%
 *  (e.g. "-22%" or "112%") to park an item off-screen until the visitor pans.
 */
import type { ReactNode } from "react";
import Asset from "./Asset";
import { assets, type AssetName } from "../../assets";

/* ------------------------------ tokens ------------------------------ */

export const INK = "#0D0F14";
export const PAPER = "#F4F2EC";
export const PANEL = "#16181D";
/** Follows your Tailwind `--color-brand` (#004FFF). Change it in index.css. */
export const BLUE = "var(--color-brand, #004FFF)";
const tint = (pct: number) =>
  `color-mix(in srgb, ${BLUE} ${pct}%, transparent)`;
const HAND = "'Caveat', 'Inter', cursive";

/** Show dashed placeholders for empty SVG slots (turn off before you ship). */
export const SHOW_EMPTY_SLOTS = true;

/* ------------------------------ types ------------------------------- */

export type CanvasItem = {
  id: string;
  /** CSS left / top of the resting position, relative to the hero. */
  x: string;
  y: string;
  content: ReactNode;
  /** Extra tilt in degrees. */
  rotate?: number;
  /** Initial stacking order (higher sits on top). */
  z?: number;
  /** Set false to pin an item in place (it won't intercept the pointer). */
  draggable?: boolean;
  /** Natural size in px. Required only if `mobile` is set. */
  size?: [number, number];
  /** Show this item in the small static strip under 1024px. */
  mobile?: boolean;
  /** Scale used in that strip (default 0.42). */
  mobileScale?: number;
};

/* ----------------------------- SVG slots ---------------------------- */

type SvgSlotOptions = {
  id: string;
  /** Key from src/assets.ts */
  asset: AssetName;
  x: string;
  y: string;
  /** [width, height] in px at full size. */
  size?: [number, number];
  rotate?: number;
  z?: number;
  draggable?: boolean;
  /** Soft drop shadow under the artwork. */
  shadow?: boolean;
  alt?: string;
};

/** Turns an entry of assets.ts into a canvas item. Empty → placeholder. */
export function svgItem({
  id,
  asset,
  x,
  y,
  size = [140, 140],
  rotate,
  z,
  draggable,
  shadow = true,
  alt = "",
}: SvgSlotOptions): CanvasItem | null {
  const filled = Boolean(assets[asset]);
  if (!filled && !SHOW_EMPTY_SLOTS) return null;

  return {
    id,
    x,
    y,
    rotate,
    z,
    draggable,
    size,
    mobile: filled,
    content: (
      <div
        className="text-[#F4F2EC]"
        style={{
          width: size[0],
          height: size[1],
          filter:
            filled && shadow
              ? "drop-shadow(0 18px 24px rgba(0,0,0,0.45))"
              : undefined,
        }}
      >
        <Asset
          name={asset}
          alt={alt}
          className="pointer-events-none size-full select-none"
        />
      </div>
    ),
  };
}

/* ---------------------------- built-in objects ---------------------- */

function Notebook() {
  return (
    <div className="relative h-[190px] w-[150px]">
      <div
        className="absolute inset-0 rounded-b-xl rounded-t-lg"
        style={{
          transform:
            "perspective(1900px) rotateX(15deg) rotateY(10deg) rotateZ(-10deg)",
          backgroundColor: PAPER,
          backgroundImage: `linear-gradient(170deg, rgba(255,255,255,0.55), rgba(255,255,255,0) 45%), repeating-linear-gradient(180deg, rgba(244,242,236,0) 0, rgba(244,242,236,0) 23px, ${tint(30)} 23px, ${tint(30)} 24px)`,
          backgroundPosition: "0 0, 0 40px",
          backgroundRepeat: "no-repeat, repeat",
          boxShadow:
            "inset 0 1px 0 rgba(255,255,255,0.8), 1px 1px 0 #DAD7CE, 2px 2px 0 #D0CDC3, 3px 3px 0 #C6C3B8, 4px 4px 0 #BBB8AD, 6px 9px 10px rgba(0,0,0,0.38), 20px 34px 44px rgba(0,0,0,0.55)",
        }}
      >
        <div className="absolute inset-x-[22px] -top-[9px] flex justify-between">
          {Array.from({ length: 9 }).map((_, i) => (
            <span
              key={i}
              className="block h-[26px] w-[7px] rounded"
              style={{
                background:
                  "linear-gradient(90deg, #F6F7F9, #9A9FA8 60%, #6D727B)",
                boxShadow: "2px 3px 3px rgba(0,0,0,0.45)",
              }}
            />
          ))}
        </div>

        <div
          className="absolute left-5 top-[52px] h-[84px] w-[115px] -rotate-1 rounded-md border-2 border-dashed"
          style={{ borderColor: BLUE }}
        >
          <span
            className="absolute left-2.5 top-2.5 h-[30px] w-[54px] rounded-[3px] border-2"
            style={{ borderColor: BLUE }}
          />
          <span
            className="absolute inset-x-2.5 bottom-2.5 h-[18px] rounded-[3px] border-2"
            style={{ borderColor: BLUE }}
          />
        </div>
      </div>
    </div>
  );
}

function StickyNote() {
  return (
    <div className="relative h-[150px] w-[150px]">
      <div
        className="absolute inset-0"
        style={{
          transform:
            "perspective(1000px) rotateX(10deg) rotateY(-6deg) rotateZ(6deg)",
        }}
      >
        <div
          className="absolute inset-0 overflow-hidden rounded-[3px]"
          style={{
            background: `linear-gradient(180deg, #FBFAF6 0%, ${PAPER} 45%, #E8E5DC 100%)`,
            color: INK,
            boxShadow:
              "inset 0 1px 0 rgba(255,255,255,0.7), 1px 2px 0 #CFCBC0, 6px 10px 12px rgba(0,0,0,0.35), 22px 36px 46px rgba(0,0,0,0.5)",
          }}
        >
          <div
            className="h-fit py-3"
            style={{
              background: "linear-gradient(180deg, #E2DFD6, #ECE9E1)",
              boxShadow: "0 2px 3px rgba(0,0,0,0.1)",
            }}
          />
          <p className="-rotate-[2deg] px-5 py-[22px] text-[16px] font-semibold leading-[1.1] text-brand">
            Turning ideas into digital experiences!
          </p>
          <span
            className="absolute bottom-0 right-0 h-11 w-11"
            style={{
              background:
                "linear-gradient(315deg, #FFFFFF 0%, #EDEAE2 48%, rgba(0,0,0,0.18) 50%, rgba(0,0,0,0) 62%)",
            }}
          />
        </div>
        <span
          className="absolute -top-3.5 left-[40px] h-7 w-[84px] -rotate-3 rounded-sm"
          style={{
            background: tint(55),
            border: "1px solid rgba(255,255,255,0.35)",
            boxShadow: "0 2px 4px rgba(0,0,0,0.25)",
          }}
        />
      </div>
    </div>
  );
}

function MenuCard() {
  const rows = [
    { label: "UI Design", key: "V", checked: true },
    { label: "Front-end", key: "H", checked: false },
    { label: "Prototyping", key: "K", checked: false },
  ];
  return (
    <div
      className="w-[250px] rotate-2 rounded-[14px] px-2 py-3 text-[15px]"
      style={{
        background: PANEL,
        color: PAPER,
        boxShadow:
          "0 0 0 1px rgba(244,242,236,0.08), 0 20px 36px rgba(0,0,0,0.5)",
      }}
    >
      {rows.map((r) => (
        <div
          key={r.label}
          className="flex justify-start items-center gap-3 px-3 py-2.5"
        >
          <span className="flex w-2 justify-start">
            {r.checked && (
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ stroke: BLUE }}
              >
                <path d="M2 7.5 5.5 11 12 3.5" />
              </svg>
            )}
          </span>
          <span className="flex-1 pr-8 text-left w-fit">{r.label}</span>
          <span className="font-semibold opacity-70">{r.key}</span>
        </div>
      ))}
    </div>
  );
}

function CommentThread() {
  return (
    <div className="relative h-[86px] w-[262px]">
      <span
        className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center text-base font-bold"
        style={{
          background: BLUE,
          color: PAPER,
          borderRadius: "20px 20px 20px 0",
          boxShadow: "0 8px 16px rgba(0,0,0,0.45)",
        }}
      >
        H
      </span>
      <div
        className="absolute left-[50px] top-0 w-[210px] rounded-xl px-3.5 py-2.5"
        style={{
          background: PANEL,
          color: PAPER,
          boxShadow:
            "0 0 0 1px rgba(244,242,236,0.08), 0 14px 26px rgba(0,0,0,0.5)",
        }}
      >
        <div className="flex items-baseline gap-2">
          <span className="text-xs font-semibold">Pixeleir</span>
          <span className="text-[11px] opacity-70">just now</span>
        </div>
        <p className="pt-1 text-sm w-full text-left">Enjoy exploring here :)</p>
      </div>
    </div>
  );
}

function CursorTag() {
  return (
    <div className="relative h-30 w-[150px]">
      <svg
        width="26"
        height="26"
        viewBox="0 0 26 26"
        className="absolute left-10 top-17"
        style={{ filter: "drop-shadow(0 4px 4px rgba(0,0,0,0.45))" }}
      >
        <path
          d="M3 2 21 10 12.5 12.5 10 21Z"
          strokeWidth="1.5"
          strokeLinejoin="round"
          style={{ fill: BLUE, stroke: INK }}
        />
      </svg>
      <span
        className="absolute left-[70px] top-18 whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-semibold"
        style={{
          background: BLUE,
          color: PAPER,
          boxShadow: "0 8px 14px rgba(0,0,0,0.4)",
        }}
      >
        Lei
      </span>
    </div>
  );
}

function PaletteCard() {
  const swatches = [
    { name: "Ink", color: INK },
    { name: "Paper", color: PAPER },
    { name: "Brand", color: BLUE },
  ];
  return (
    <div className="relative h-[190px] w-[250px]">
      <div
        className="absolute inset-0 rounded-md p-4"
        style={{
          transform:
            "perspective(1200px) rotateX(16deg) rotateY(-12deg) rotateZ(3deg)",
          background: "linear-gradient(165deg, #FAF8F2, #E6E3DA)",
          color: INK,
          boxShadow:
            "inset 0 1px 0 #FFFFFF, 1px 1px 0 #D3D0C6, 2px 2px 0 #C8C5BB, 3px 3px 0 #BCB9AF, 5px 8px 8px rgba(0,0,0,0.38), 18px 32px 42px rgba(0,0,0,0.55)",
        }}
      >
        <p className="pb-3 text-[11px] font-semibold uppercase tracking-[0.14em]">
          Palette · 2026
        </p>
        <div className="flex gap-2.5">
          {swatches.map((s, i) => (
            <div
              key={s.name}
              className="w-[64px] rounded bg-white"
              style={{
                marginTop: i % 2 ? 4 : 0,
                boxShadow: "2px 5px 7px rgba(0,0,0,0.3)",
              }}
            >
              <div
                className="h-[72px] rounded-t"
                style={{
                  background: s.color,
                  boxShadow: "inset 0 0 0 1px rgba(13,15,20,0.12)",
                }}
              />
              <p className="px-1.5 py-2 text-[10px] font-semibold">{s.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ the list ---------------------------- */

const builtIn: CanvasItem[] = [
  { id: "notebook", x: "13%", y: "56%", content: <Notebook /> },
  {
    id: "sticky",
    x: "78%",
    y: "20%",
    content: <StickyNote />,
    size: [229, 219],
    mobile: true,
  },
  { id: "menu", x: "76%", y: "55%", content: <MenuCard /> },
  { id: "comment", x: "6%", y: "24%", content: <CommentThread /> },
  { id: "cursor", x: "63%", y: "33%", content: <CursorTag /> },
  // Parked off-screen to the right: visitors find it by panning.
  { id: "palette", x: "112%", y: "46%", content: <PaletteCard /> },
];

/** Your SVG slots. Fill the matching `deskSvgN` in src/assets.ts. */
const svgSlots: (CanvasItem | null)[] = [
  svgItem({
    id: "svg-1",
    asset: "deskSvg1",
    x: "84%",
    y: "34%",
    size: [140, 140],
    rotate: 6,
  }),
  svgItem({
    id: "svg-2",
    asset: "deskSvg2",
    x: "21%",
    y: "73%",
    size: [120, 120],
    rotate: 2,
  }),
  // Off-screen slots: reveal them with the arrows or by dragging the canvas.
  svgItem({
    id: "svg-3",
    asset: "deskSvg3",
    x: "-22%",
    y: "30%",
    size: [160, 160],
    rotate: -5,
  }),
  svgItem({
    id: "svg-4",
    asset: "deskSvg4",
    x: "108%",
    y: "12%",
    size: [140, 140],
    rotate: 10,
  }),
];

/** Anything else of yours: any React node works. */
export const customItems: CanvasItem[] = [
  // { id: "my-badge", x: "50%", y: "90%", rotate: -4, content: <MyBadge /> },
];

export const deskItems: CanvasItem[] = [
  ...builtIn,
  ...svgSlots.filter((i): i is CanvasItem => i !== null),
  ...customItems,
];
