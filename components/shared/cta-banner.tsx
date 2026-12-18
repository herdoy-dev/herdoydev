import { Container } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { Burst } from "@/components/shared/shapes";
import { siteConfig } from "@/constants/site";
import { palette } from "@/lib/palette";

export function CTABanner({
  title = "Have a project in mind?",
  description = "Tell me what you are building. I reply within 24 hours with next steps.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="py-3">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border-[3px] border-ink bg-blue px-5 py-8 text-white sm:px-8">
          <Burst
            size={150}
            fill={palette.yellow}
            className="absolute -right-6 -top-8 hidden rotate-6 md:block"
          />
          <div className="relative max-w-xl">
            <h2 className="text-3xl sm:text-4xl">{title}</h2>
            <p className="mt-3 text-pretty text-base sm:text-lg">{description}</p>
            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
              <ButtonLink href="/contact" size="lg" variant="yellow" className="focus-visible:outline-white">
                Start a project
              </ButtonLink>
              <a
                href={`mailto:${siteConfig.email}`}
                className="break-all font-bold underline underline-offset-2 hover:no-underline focus-visible:outline-white"
              >
                {siteConfig.email}
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
