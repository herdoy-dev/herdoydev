import { Container } from "@/components/ui/section";
import { Star } from "@/components/shared/shapes";
import { cn } from "@/lib/utils";
import { palette } from "@/lib/palette";
import type { CardColor } from "@/components/ui/card";

const fills: Partial<Record<CardColor, string>> = {
  yellow: "bg-yellow",
  pink: "bg-pink",
  orange: "bg-orange",
  lime: "bg-lime",
  teal: "bg-teal",
};

/** Page title banner: one bold card under the header bar. */
export function PageHeader({
  eyebrow,
  title,
  description,
  color = "yellow",
  children,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  color?: "yellow" | "pink" | "orange" | "lime" | "teal";
  children?: React.ReactNode;
}) {
  return (
    <section className="pt-4">
      <Container>
        <div className={cn("card relative overflow-hidden px-5 py-7 sm:px-8 sm:py-9", fills[color])}>
          <Star size={56} className="absolute right-5 top-4 hidden rotate-12 sm:block" fill={palette.white} />
          {eyebrow ? <p className="card-title mb-2">{eyebrow}</p> : null}
          <h1 className="max-w-2xl text-4xl sm:text-5xl">{title}</h1>
          {description ? (
            <p className="mt-3 max-w-2xl text-pretty text-base sm:text-lg">{description}</p>
          ) : null}
          {children}
        </div>
      </Container>
    </section>
  );
}
