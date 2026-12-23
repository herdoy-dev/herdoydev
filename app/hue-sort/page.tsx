import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container, Section } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { Card, cycleColor } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { JsonLd } from "@/components/shared/json-ld";
import { hueSortPages } from "@/features/hue-sort/legal-page";
import { pageMetadata, breadcrumbSchema } from "@/lib/seo";

const PATH = "/hue-sort";
const DESCRIPTION =
  "Hue Sort is a free colour-sorting puzzle game for Android: 300 levels (150 campaign levels and 150 Adventure stages) plus a daily puzzle, 30 ball themes and 30 animated backgrounds. Free with ads, and nothing to buy.";

export const metadata: Metadata = pageMetadata({
  title: "Hue Sort: a Free Colour-Sorting Puzzle Game",
  description: DESCRIPTION,
  path: PATH,
  image: "/projects/hue-sort/cover.jpg",
});

const facts = [
  { title: "300 levels", text: "150 campaign levels and 150 Adventure stages, plus a daily puzzle. Every one is checked by a solver, and each is harder than the one before." },
  { title: "30 ball themes", text: "Jelly, marble, cut gems, ghosts, fruit, animals and more, all drawn as 3D balls." },
  { title: "30 animated backgrounds", text: "Winter cabins, ringed planets, sunset seas and neon skies that move behind the puzzle." },
  { title: "Free with ads", text: "Coins come from playing and gems from optional reward videos. The game shows ads; there are no purchases." },
];

const shots = [
  {
    src: "/projects/hue-sort/gameplay.jpg",
    alt: "Three Hue Sort screens: the home screen with the jelly logo and Play button, a level with eight glass tubes of coloured balls, and the Level Clear screen with a gold medal and three stars",
    caption: "Home, a level in play, and the win screen",
  },
  {
    src: "/projects/hue-sort/scenes.jpg",
    alt: "Three Hue Sort levels on different backgrounds: a ringed planet with gem balls, a sunset over the sea with fruit balls, and a pink cloud sea with smiling jelly balls",
    caption: "The same puzzle on three of the 30 backgrounds, with three ball themes",
  },
  {
    src: "/projects/hue-sort/themes.jpg",
    alt: "The Ball Themes list with prices in coins, the Backgrounds grid with live previews, and a level played over a snowy cabin scene with ghost balls",
    caption: "Choosing themes: every background previews with your own balls on it",
  },
];

export default function HueSortPage() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "MobileApplication",
            name: "Hue Sort",
            operatingSystem: "Android",
            applicationCategory: "GameApplication",
            description: DESCRIPTION,
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            author: { "@type": "Organization", name: "HerdoyDev", url: "https://herdoydev.com" },
          },
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Hue Sort", path: PATH },
          ]),
        ]}
      />
      <PageHeader
        eyebrow="A game by HerdoyDev"
        color="teal"
        title="Hue Sort"
        description="Tap, sort, solve. A free colour-sorting puzzle game for Android, coming to Google Play."
      >
        <div className="mt-5 flex flex-wrap gap-3">
          <ButtonLink href="/portfolio/hue-sort" variant="secondary">
            Read the case study
          </ButtonLink>
          <ButtonLink href="/hue-sort/support" variant="yellow">
            Get support
          </ButtonLink>
        </div>
      </PageHeader>

      <Container className="pt-4">
        <div className="frame aspect-[2/1] w-full border-[3px] shadow-[6px_6px_0_var(--color-ink)]">
          <Image
            src="/projects/hue-sort/cover.jpg"
            alt="Hue Sort artwork: the rainbow jelly logo beside three glass tubes of coloured balls on a teal sky"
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
            {facts.map((fact, i) => (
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
            <h2 className="text-2xl sm:text-3xl">How it plays</h2>
            <p className="mt-3 max-w-2xl text-pretty text-base leading-[1.7]">
              Each level is a set of glass tubes holding mixed balls. Tap a tube to lift its top ball, tap another to
              drop it, and keep going until every tube holds one colour. A ball can only land on its own colour or in
              an empty tube, so every move matters, and fewer moves earn more stars.
            </p>
            <div className="mt-6 flex flex-col gap-6">
              {shots.map((shot) => (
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
          <Card color="teal" title="Policies and help">
            <ul className="flex flex-wrap gap-x-5 gap-y-1">
              {hueSortPages
                .filter((page) => page.href !== PATH)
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
