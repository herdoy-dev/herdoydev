import { cn } from "@/lib/utils";

/** The centred fixed-width page, as sites of the period were laid out. */
export function Container({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-[60rem] px-3 sm:px-4", className)}>
      {children}
    </div>
  );
}

export function Section({
  children,
  className,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={cn("py-3", className)}>
      {children}
    </section>
  );
}

export function SectionHeading({
  title,
  description,
  className,
}: {
  title: React.ReactNode;
  description?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <h2 className="text-2xl sm:text-3xl">{title}</h2>
      {description ? <p className="mt-2 max-w-2xl text-pretty">{description}</p> : null}
    </div>
  );
}
