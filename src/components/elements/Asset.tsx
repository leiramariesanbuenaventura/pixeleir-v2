import { assets, type AssetName } from "../../assets";

type Props = {
  name: AssetName;
  className?: string;
  alt?: string;
  fit?: "object-contain" | "object-cover" | "object-fill";
  fallback?: string;
};

export default function Asset({
  name,
  className = "",
  alt = "",
  fit = "object-contain",
  fallback = "border border-dashed border-current/50 bg-current/5",
}: Props) {
  const src: string = assets[name];

  if (src) {
    return <img src={src} alt={alt} className={`${fit} ${className}`} />;
  }

  return (
    <span
      aria-hidden
      className={`flex items-center justify-center overflow-hidden ${fallback} ${className}`}
    >
      <span className="text-[10px] font-normal not-italic leading-tight tracking-normal opacity-70">
        {name}
      </span>
    </span>
  );
}
