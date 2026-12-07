import { useRef, useState } from "react";
import Asset from "./Asset";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "./HoverCard";

export type Folder = {
  label: string[];
  position: string; // where the folder sits on large screens
  summary: string;
  tools: string[];
};

// A folder that opens a card on hover, keyboard focus, or tap
export default function FolderHoverCard({ folder }: { folder: Folder }) {
  const [open, setOpen] = useState(false);
  const touched = useRef(false);
  const name = folder.label.join(" ");

  return (
    <li
      className={`group flex flex-col items-center lg:absolute lg:z-10 lg:w-[4.45cqw] ${folder.position}`}
    >
      <HoverCard
        open={open}
        onOpenChange={(next, details) => {
          // A tap also fires a "mouse left" event; don't let it close the card
          if (!next && touched.current && details.reason === "trigger-hover")
            return;
          setOpen(next);
        }}
      >
        <HoverCardTrigger
          delay={100}
          closeDelay={150}
          onClick={() => setOpen(true)} // touch screens have no hover
          onPointerDown={(event) => {
            touched.current = event.pointerType === "touch";
          }}
          render={<button type="button" aria-expanded={open} />}
          className="flex cursor-pointer flex-col items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        >
          <Asset
            name="folder"
            className="h-10 w-12 rounded-md transition duration-300 group-hover:-translate-y-2 group-hover:-rotate-3 group-has-[[data-popup-open]]:-translate-y-2 group-has-[[data-popup-open]]:-rotate-3 md:h-12 md:w-15 lg:h-[3.6cqw] lg:w-[4.45cqw]"
            fallback="bg-[#004FFF] text-brand"
          />
          <span className="mt-2 block text-center text-[11px] font-bold leading-normal text-brand md:text-xs lg:mt-[0.6cqw] lg:w-[14cqw] lg:text-sm">
            {folder.label.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </span>
        </HoverCardTrigger>

        <HoverCardContent
          side="bottom"
          sideOffset={8}
          alignOffset={0}
          className="w-56 max-w-[calc(100vw-2rem)] rounded-lg border border-brand bg-[#e0e9ff] p-3 text-left font-sans text-brand shadow-lg ring-0 duration-200 md:w-64 md:p-4"
        >
          <p className="text-xs font-bold leading-normal md:text-sm lg:text-base">
            {name}
          </p>
          <p className="mt-1 text-[11px] leading-normal md:text-xs lg:text-sm">
            {folder.summary}
          </p>
          <ul
            aria-label={`${name} tools`}
            className="mt-3 flex flex-wrap gap-2"
          >
            {folder.tools.map((tool) => (
              <li
                key={tool}
                className="flex min-h-6 items-center rounded-full border border-brand bg-brand px-2.5 text-[11px] font-bold leading-5 text-white md:text-xs"
              >
                {tool}
              </li>
            ))}
          </ul>
        </HoverCardContent>
      </HoverCard>
    </li>
  );
}
