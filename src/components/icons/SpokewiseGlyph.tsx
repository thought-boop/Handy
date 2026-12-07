import { useId } from "react";

/**
 * The simplified Spokewise funnel (a few squares, the funnel, a 2×2 grid):
 * the shape of the app and tray icons, legible down to 16px. `tone="text"`
 * draws it in the text color, `tone="brand"` in the theme's brand gradient.
 */
const DOTS: ReadonlyArray<readonly number[]> = [
  // [x, y, size, rotationDeg, opacity]
  [9, 28, 9, -18, 0.75],
  [13, 52, 11, 14, 0.9],
  [10, 72, 8, 25, 0.7],
  [25, 40, 8, 10, 0.9],
  [26, 62, 9, -12, 0.95],
  [44, 45.5, 9, 0, 1],
];

const SpokewiseGlyph = ({
  width,
  height,
  className,
  tone = "text",
}: {
  width?: number | string;
  height?: number | string;
  className?: string;
  tone?: "text" | "brand";
}) => {
  const gradientId = `spokewise-glyph-${useId()}`;
  const paint = tone === "brand" ? `url(#${gradientId})` : "currentColor";
  return (
    <svg
      width={width}
      height={height}
      className={className}
      viewBox="-4 -4 108 108"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {tone === "brand" && (
        <defs>
          <linearGradient
            id={gradientId}
            x1="0"
            y1="0"
            x2="100"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" style={{ stopColor: "var(--color-brand-1)" }} />
            <stop offset=".5" style={{ stopColor: "var(--color-brand-2)" }} />
            <stop offset="1" style={{ stopColor: "var(--color-brand-3)" }} />
          </linearGradient>
        </defs>
      )}
      {DOTS.map(([x, y, size, rotate, opacity], i) => (
        <rect
          key={i}
          x={x}
          y={y}
          width={size}
          height={size}
          rx="1.2"
          fill={paint}
          opacity={tone === "brand" ? opacity : 1}
          transform={`rotate(${rotate} ${x + size / 2} ${y + size / 2})`}
        />
      ))}
      <path
        d="M36 12C42 33 52 40.5 64 40.5H69M36 88C42 67 52 59.5 64 59.5H69"
        fill="none"
        stroke={paint}
        strokeWidth="9"
        strokeLinecap="round"
      />
      {[0, 1].map((i) =>
        [0, 1].map((j) => (
          <rect
            key={`${i}-${j}`}
            x={74 + i * 11.5}
            y={39.5 + j * 11.5}
            width="9.5"
            height="9.5"
            rx="1.5"
            fill={paint}
          />
        )),
      )}
    </svg>
  );
};

export default SpokewiseGlyph;
