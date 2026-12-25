import Link from "next/link";
import { Container, Section } from "@/components/ui/section";
import { PageHeader } from "@/components/shared/page-header";
import { JsonLd } from "@/components/shared/json-ld";
import { appPages } from "@/constants/apps";
import { breadcrumbSchema } from "@/lib/seo";
import type { AppEntry, LegalDoc } from "@/types/apps";

/**
 * Shared layout for an app's policy and support pages: a title banner, the
 * effective date, then plain sections. Google Play links straight to these,
 * so they carry no marketing and read top to bottom.
 */
export function AppLegalPage({
  app,
  title,
  path,
  doc,
}: {
  app: AppEntry;
  title: string;
  path: string;
  doc: LegalDoc;
}) {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: app.name, path: `/${app.slug}` },
          { name: title, path },
        ])}
      />
      <PageHeader eyebrow={app.name} color={app.color} title={title} description={doc.description} />

      <Section>
        <Container>
          <div className="panel">
            <div className="mx-auto flex max-w-[42rem] flex-col gap-5">
              <p className="text-sm font-bold">Effective {app.effective}</p>
              <p className="text-pretty text-base leading-[1.7]">{doc.intro}</p>

              {doc.sections.map((section) => (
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

              <nav aria-label={`${app.name} pages`} className="mt-4 border-t-2 border-ink pt-4">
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
              </nav>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
