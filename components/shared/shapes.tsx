import { palette } from "@/lib/palette";

type ShapeProps = { size?: number; className?: string; fill?: string };

/** Twelve-point starburst, like a price flash. Decorative only. */
export function Burst({ size = 96, className, fill = palette.pink }: ShapeProps) {
  const points: string[] = [];
  for (let i = 0; i < 24; i++) {
    const r = i % 2 === 0 ? 46 : 33;
    const a = (Math.PI * 2 * i) / 24 - Math.PI / 2;
    points.push(`${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`);
  }
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className} aria-hidden>
      <polygon
        points={points.join(" ")}
        fill={fill}
        stroke={palette.ink}
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Five-point star. Decorative only. */
export function Star({ size = 32, className, fill = palette.yellow }: ShapeProps) {
  const points: string[] = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? 45 : 19;
    const a = (Math.PI * 2 * i) / 10 - Math.PI / 2;
    points.push(`${(50 + r * Math.cos(a)).toFixed(2)},${(52 + r * Math.sin(a)).toFixed(2)}`);
  }
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className} aria-hidden>
      <polygon
        points={points.join(" ")}
        fill={fill}
        stroke={palette.ink}
        strokeWidth="5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
