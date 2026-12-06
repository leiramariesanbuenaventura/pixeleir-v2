import Asset from "./Asset";
import { assets, type AssetName } from "../../assets";

type Props = {
  name: AssetName;
  char: string;
  slot: number;
  width: number;
  height: number;
  drop: number;
  color?: string;
};

export default function Letter({
  name,
  char,
  slot,
  width,
  height,
  drop,
  color,
}: Props) {
  return (
    <span
      className="relative inline-block align-baseline"
      style={{ width: `${slot}em` }}
    >
      <span className="sr-only">{char}</span>

      <span
        className="absolute left-1/2 block -translate-x-1/2 transition-transform duration-300 hover:-rotate-6 hover:scale-110"
        style={{
          width: `${width}em`,
          height: `${height}em`,
          bottom: `${-drop}em`,
          color: color,
        }}
      >
        <Asset name={name} className="size-full" />
      </span>
    </span>
  );
}
