import Image from "next/image";
import Link from "next/link";
import { Container, Section } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { Card, cycleColor } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { JsonLd } from "@/components/shared/json-ld";
import { appPages } from "@/constants/apps";
import { breadcrumbSchema } from "@/lib/seo";
import type { AppEntry } from "@/types/apps";

/** An app's own page: banner, cover, four facts, screenshots, policy links. */
export function AppPage({ app }: { app: AppEntry }) {
  const path = `/${app.slug}`;
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "MobileApplication",
            name: app.name,
            operatingSystem: "Android",
            applicationCategory: app.applicationCategory,
            description: app.description,
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            author: { "@type": "Organization", name: "HerdoyDev", url: "https://herdoydev.com" },
          },
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: app.name, path },
          ]),
        ]}
      />
      <PageHeader
        eyebrow={app.kind === "game" ? "A game by HerdoyDev" : "An app by HerdoyDev"}
        color={app.color}
        title={
          <span className="flex items-center gap-3 sm:gap-4">
            <Image
              src={app.icon}
              alt=""
              width={72}
              height={72}
              className="size-14 shrink-0 rounded-2xl border-2 border-ink sm:size-[4.5rem]"
            />
            {app.name}
          </span>
        }
        description={app.tagline}
      >
        <div className="mt-5 flex flex-wrap gap-3">
          <ButtonLink href={`/portfolio/${app.slug}`} variant="secondary">
            Read the case study
          </ButtonLink>
          <ButtonLink href={`${path}/support`} variant="yellow">
            Get support
          </ButtonLink>
        </div>
      </PageHeader>

      <Container className="pt-4">
        <div className="frame aspect-[2/1] w-full border-[3px] shadow-[6px_6px_0_var(--color-ink)]">
          <Image
            src={app.cover.src}
            alt={app.cover.alt}
            fill
            sizes="(min-width: 960px) 922px, calc(100vw - 1.5rem)"
            className="object-cover"
            preload
          />
        </div>
      </Container>

      <Section>
        <Container>
          <div className="grid gap-4 sm:grid-cols-2">
            {app.facts.map((fact, i) => (
              <Card key={fact.title} color={cycleColor(i)} title={fact.title}>
                <p className="text-pretty">{fact.text}</p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="panel">
            <h2 className="text-2xl sm:text-3xl">{app.how.heading}</h2>
            <p className="mt-3 max-w-2xl text-pretty text-base leading-[1.7]">{app.how.text}</p>
            <div className="mt-6 flex flex-col gap-6">
              {app.shots.map((shot) => (
                <figure key={shot.src}>
                  <div className="frame aspect-[2/1] w-full">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      fill
                      sizes="(min-width: 960px) 856px, calc(100vw - 4rem)"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-2 text-sm">{shot.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <Card color={app.color} title="Policies and help">
            <ul className="flex flex-wrap gap-x-5 gap-y-1">
              {appPages(app)
                .filter((page) => page.href !== path)
                .map((page) => (
                  <li key={page.href}>
                    <Link href={page.href} className="link">
                      {page.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </Card>
        </Container>
      </Section>
    </>
  );
}
