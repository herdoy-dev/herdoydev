import { ButtonLink } from "@/components/ui/button";
import { Burst } from "@/components/shared/shapes";

/** Lead panel: the headline, a plain statement, and two chunky buttons. */
export function Hero() {
  return (
    <section className="panel relative overflow-hidden bg-yellow">
      <Burst size={92} className="absolute -right-4 -top-5 hidden rotate-12 sm:block" />
      <p className="card-title relative sm:pr-16">Full-stack engineering studio</p>
      <h1 className="relative mt-3 text-4xl sm:text-5xl">
        Building scalable web apps, mobile apps and AI solutions
      </h1>
      <p className="relative mt-4 max-w-xl text-pretty text-base sm:text-lg">
        HerdoyDev works with startups and businesses to design, build and
        ship web, mobile and AI products.
      </p>
      <div className="relative mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <ButtonLink href="/contact" size="lg">
          Book a project
        </ButtonLink>
        <ButtonLink href="/portfolio" size="lg" variant="secondary">
          View portfolio
        </ButtonLink>
      </div>
    </section>
  );
}
