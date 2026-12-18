import { palette } from "@/lib/palette";

/**
 * The HerdoyDev mark: a chunky "HD" monogram on a yellow rounded badge.
 * The right stem of the H is also the stem of the D, so the two letters are
 * one joined shape. It is drawn twice: once with a thick black stroke (the
 * outline), then again as a flat blue fill on top, the way a cartoon cel is
 * inked and painted. Original lettering, plain SVG shapes only, so it renders
 * the same in the browser and inside `ImageResponse` (icons, OG images).
 */
const H_STEM = { x: 6, y: 8, width: 5.5, height: 16, rx: 1.75 };
const H_BAR = { x: 9, y: 13.25, width: 8, height: 5.5 };
const D_BODY = "M14.5 8H18A8 8 0 0 1 18 24H14.5Z";
const D_COUNTER = "M19.6 12.9C21.2 12.9 22 14.4 22 16C22 17.6 21.2 19.1 19.6 19.1Z";

export function LogoMark({
  size = 32,
  className,
  title,
}: {
  size?: number;
  className?: string;
  title?: string;
}) {
  const outline = {
    fill: palette.ink,
    stroke: palette.ink,
    strokeWidth: 2.6,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      width={size}
      height={size}
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {/* badge */}
      <rect
        x="1.25"
        y="1.25"
        width="29.5"
        height="29.5"
        rx="7"
        fill={palette.yellow}
        stroke={palette.ink}
        strokeWidth="2.5"
      />
      {/* ink: the joined HD silhouette with a thick outline */}
      <rect {...H_STEM} {...outline} />
      <rect {...H_BAR} {...outline} />
      <path d={D_BODY} {...outline} />
      {/* paint: flat blue on top of the ink */}
      <rect {...H_STEM} fill={palette.blue} />
      <rect {...H_BAR} fill={palette.blue} />
      <path d={D_BODY} fill={palette.blue} stroke={palette.blue} strokeWidth="0.6" strokeLinejoin="round" />
      {/* counter of the D */}
      <path
        d={D_COUNTER}
        fill={palette.yellow}
        stroke={palette.ink}
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}
