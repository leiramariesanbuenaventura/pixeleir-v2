import Asset from "./Asset";

const words = [
  { text: "UI/UX Designer", bold: true },
  { text: "Mobile Interface" },
  { text: "Frontend Developer", bold: true },
  { text: "Aspiring Full-Stack" },
  { text: "Quality Assurance" },
  { text: "Website Interface" },
  { text: "Layouting" },
];

export default function Marquee({ className = "" }: { className?: string }) {
  return (
    <div
      className={`overflow-hidden whitespace-nowrap text-brand ${className}`}
    >
      {/* The list is repeated twice so the loop has no gap */}
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex items-center">
            {words.map((word) => (
              <li
                key={word.text}
                className="flex items-center gap-4 pr-4 leading-normal text-xs sm:text-xs md:text-sm lg:text-base"
              >
                <span className={word.bold ? "font-bold" : ""}>
                  {word.text}
                </span>
                <Asset
                  name="asteriskSmall"
                  className="size-4 rounded-full lg:size-[1.33cqw]"
                  fallback="bg-brand text-transparent"
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
