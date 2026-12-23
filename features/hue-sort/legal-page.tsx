import Link from "next/link";
import { Container, Section } from "@/components/ui/section";
import { PageHeader } from "@/components/shared/page-header";
import { JsonLd } from "@/components/shared/json-ld";
import { breadcrumbSchema } from "@/lib/seo";

export type LegalSection = {
  heading: string;
  /** Paragraphs, shown in order. */
  body?: string[];
  /** Bullet points, shown after the paragraphs. */
  points?: string[];
};

/** The other Hue Sort pages, linked from the foot of each one. */
export const hueSortPages = [
  { label: "About Hue Sort", href: "/hue-sort" },
  { label: "Privacy policy", href: "/hue-sort/privacy" },
  { label: "Terms of use", href: "/hue-sort/terms" },
  { label: "Support", href: "/hue-sort/support" },
] as const;

/**
 * Shared layout for the Hue Sort policy and support pages: a title banner,
 * the effective date, then plain numbered-by-heading sections. Google Play
 * links straight to these, so they carry no marketing and read top to bottom.
 */
export function LegalPage({
  title,
  path,
  description,
  effective,
  intro,
  sections,
}: {
  title: string;
  path: string;
  description: string;
  effective: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Hue Sort", path: "/hue-sort" },
          { name: title, path },
        ])}
      />
      <PageHeader eyebrow="Hue Sort" color="teal" title={title} description={description} />

      <Section>
        <Container>
          <div className="panel">
            <div className="mx-auto flex max-w-[42rem] flex-col gap-5">
              <p className="text-sm font-bold">Effective {effective}</p>
              <p className="text-pretty text-base leading-[1.7]">{intro}</p>

              {sections.map((section) => (
                <section key={section.heading} className="flex flex-col gap-3">
                  <h2 className="mt-2 text-2xl sm:text-[1.75rem]">{section.heading}</h2>
                  {section.body?.map((p) => (
                    <p key={p} className="text-pretty text-base leading-[1.7]">
                      {p}
                    </p>
                  ))}
                  {section.points ? (
                    <ul className="flex list-disc flex-col gap-2 pl-5 text-base leading-[1.6]">
                      {section.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}

              <nav aria-label="Hue Sort pages" className="mt-4 border-t-2 border-ink pt-4">
                <ul className="flex flex-wrap gap-x-5 gap-y-1">
                  {hueSortPages
                    .filter((page) => page.href !== path)
                    .map((page) => (
                      <li key={page.href}>
                        <Link href={page.href} className="link">
                          {page.label}
                        </Link>
                      </li>
                    ))}
                </ul>
              </nav>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
