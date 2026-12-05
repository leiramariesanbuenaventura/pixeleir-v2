import Asset from "./Asset";
import { assets, type AssetName } from "../../assets";

type Props = {
  name: AssetName;
  char: string; // the letter it replaces (read by screen readers)
  slot: number; // space it takes in the word (em)
  width: number; // artwork width (em)
  height: number; // artwork height (em)
  drop: number; // how far it goes below the baseline (em)
};

// A decorative letter that sits inside a heading and scales with the text
export default function Letter({
  name,
  char,
  slot,
  width,
  height,
  drop,
}: Props) {
  return (
    <span
      className="relative inline-block align-baseline"
      style={{ width: `${slot}em` }}
    >
      <span className="sr-only">{char}</span>
      <span
        className="absolute left-1/2 block -translate-x-1/2 text-sun transition-transform duration-300 hover:-rotate-6 hover:scale-110"
        style={{
          width: `${width}em`,
          height: `${height}em`,
          bottom: `${-drop}em`,
        }}
      >
        <Asset name={name} className="size-full" />
      </span>
    </span>
  );
}
