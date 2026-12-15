import type { CSSProperties } from "react";

type SparkleProps = {
  className?: string;
  style?: CSSProperties;
  color?: string;
};

/** Four-point sparkle, the recurring accent shared by the seam and About. */
export default function Sparkle({
  className = "",
  style,
  color = "currentColor",
}: SparkleProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={className}
      style={style}
    >
      <path
        d="M12 0C12 7 17 12 24 12C17 12 12 17 12 24C12 17 7 12 0 12C7 12 12 7 12 0Z"
        fill={color}
      />
    </svg>
  );
}
