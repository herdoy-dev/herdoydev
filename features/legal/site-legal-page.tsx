import Link from "next/link";
import { Container, Section } from "@/components/ui/section";
import { PageHeader } from "@/components/shared/page-header";
import { JsonLd } from "@/components/shared/json-ld";
import { apps } from "@/constants/apps";
import { breadcrumbSchema } from "@/lib/seo";

export type SiteLegalSection = {
  heading: string;
  /** Paragraphs, shown in order. */
  body?: string[];
  /** Bullet points, shown after the paragraphs. */
  points?: string[];
  /** External links, shown last. */
  links?: { label: string; href: string }[];
};

const appLinks = [
  { name: "Hue Sort", slug: "hue-sort" },
  ...apps.map(({ name, slug }) => ({ name, slug })),
];

/** Shared layout for the website's own privacy and terms pages. */
export function SiteLegalPage({
  title,
  path,
  description,
  effective,
  intro,
  sections,
  appDocument,
}: {
  title: string;
  path: string;
  description: string;
  effective: string;
  intro: string;
  sections: SiteLegalSection[];
  /** Which page of each app to link at the foot. */
  appDocument: "privacy" | "terms";
}) {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: title, path },
        ])}
      />
      <PageHeader color="teal" title={title} description={description} />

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
                  {section.links ? (
                    <ul className="flex flex-wrap gap-x-5 gap-y-1">
                      {section.links.map((link) => (
                        <li key={link.href}>
                          <a
                            href={link.href}
                            className="link"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}

              <nav aria-labelledby="app-documents" className="mt-4 border-t-2 border-ink pt-4">
                <h2 id="app-documents" className="text-2xl sm:text-[1.75rem]">
                  {appDocument === "privacy" ? "App privacy policies" : "App terms of use"}
                </h2>
                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
                  {appLinks.map((app) => (
                    <li key={app.slug}>
                      <Link href={`/${app.slug}/${appDocument}`} className="link">
                        {app.name}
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
