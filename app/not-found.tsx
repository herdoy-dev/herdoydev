import { Container } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="pt-4">
      <Container>
        <div className="panel bg-pink text-center">
          <p className="font-display text-7xl font-bold sm:text-8xl">404</p>
          <h1 className="mt-2 text-3xl sm:text-4xl">Page not found</h1>
          <p className="mt-3 text-base">
            The page you&apos;re looking for doesn&apos;t exist or has moved.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/">Back home</ButtonLink>
            <ButtonLink href="/portfolio" variant="secondary">
              View work
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
