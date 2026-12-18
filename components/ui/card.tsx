import { cn } from "@/lib/utils";

export type CardColor =
  | "yellow"
  | "pink"
  | "orange"
  | "lime"
  | "teal"
  | "sky"
  | "white";

const fills: Record<CardColor, string> = {
  yellow: "bg-yellow",
  pink: "bg-pink",
  orange: "bg-orange",
  lime: "bg-lime",
  teal: "bg-teal",
  sky: "bg-sky-light",
  white: "bg-white",
};

/** Order used when a list of cards cycles through the palette. */
export const cardCycle: CardColor[] = ["yellow", "pink", "lime", "orange", "teal", "sky"];

export function cycleColor(index: number): CardColor {
  return cardCycle[index % cardCycle.length];
}

/** A rounded block of one flat colour with a black outline. */
export function Card({
  color = "white",
  title,
  titleAs: TitleTag = "h2",
  className,
  children,
  id,
}: {
  color?: CardColor;
  title?: string;
  titleAs?: "h2" | "h3";
  className?: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <div id={id} className={cn("card", fills[color], className)}>
      {title ? <TitleTag className="card-title mb-3">{title}</TitleTag> : null}
      {children}
    </div>
  );
}
