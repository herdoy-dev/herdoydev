import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Container, Section } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { GithubIcon } from "@/components/icons/brand";
import { CTABanner } from "@/components/shared/cta-banner";
import { JsonLd } from "@/components/shared/json-ld";
import { projects, getProject } from "@/constants/projects";
import { blogPosts } from "@/constants/blog";
import { pageMetadata, projectSchema, breadcrumbSchema } from "@/lib/seo";
import { Card } from "@/components/ui/card";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({
    title: `${project.title} Case Study`,
    description: project.summary,
    path: `/portfolio/${project.slug}`,
    keywords: project.technologies,
    image: `/portfolio/${project.slug}/opengraph-image`,
  });
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const relatedPost = blogPosts.find((post) => post.project === project.slug);

  return (
    <>
      <JsonLd
        data={[
          projectSchema(project),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Portfolio", path: "/portfolio" },
            { name: project.title, path: `/portfolio/${project.slug}` },
          ]),
        ]}
      />

      {/* hero */}
      <Container className="pt-4">
        <section className="card bg-yellow px-5 py-7 sm:px-8 sm:py-9">
          <p className="card-title">
            <Link href="/portfolio" className="underline underline-offset-2 hover:no-underline">
              Portfolio
            </Link>
            <span aria-hidden> · </span>
            Case study
          </p>
          <h1 className="mt-2 text-5xl sm:text-6xl">{project.title}</h1>
          <p className="mt-3 max-w-2xl text-pretty text-base sm:text-lg">{project.summary}</p>
          <ul className="mt-4 flex flex-wrap gap-1.5">
            <li className="chip">{project.category}</li>
            <li className="chip">{project.client}</li>
            <li className="chip">{project.year}</li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-3">
            {project.liveUrl && (
              <ButtonLink href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                Visit live site
              </ButtonLink>
            )}
            {project.githubUrl && (
              <ButtonLink
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
              >
                <GithubIcon className="h-4 w-4" /> Code
              </ButtonLink>
            )}
          </div>
        </section>
      </Container>

      {/* cover screenshot */}
      {project.image ? (
        <Container className="pt-4">
          <div className="frame aspect-[2/1] w-full border-[3px] shadow-[6px_6px_0_var(--color-ink)]">
            <Image
              src={project.image}
              alt={`${project.title} homepage`}
              fill
              sizes="(min-width: 960px) 922px, calc(100vw - 1.5rem)"
              className="object-cover object-top"
              preload
            />
          </div>
        </Container>
      ) : null}

      {/* results */}
      <section aria-label="Results" className="pt-6">
        <Container>
          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {project.results.map((r, i) => (
              <div
                key={r.label}
                className={[
                  "card flex flex-col-reverse py-4 text-center",
                  ["bg-pink", "bg-lime", "bg-teal"][i % 3],
                ].join(" ")}
              >
                <dt className="card-title text-sm">{r.label}</dt>
                <dd className="font-display text-4xl font-bold">{r.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* body */}
      <Section className="pt-4">
        <Container>
          <div className="grid gap-4 lg:grid-cols-[1fr_16rem] lg:items-start">
            <div className="panel flex flex-col gap-8">
              <div>
                <h2 className="text-2xl sm:text-3xl">Overview</h2>
                <p className="mt-3 text-pretty text-base leading-[1.7]">{project.overview}</p>
              </div>

              <div>
                <h2 className="text-2xl sm:text-3xl">Key features</h2>
                <ul className="mt-3 flex flex-col gap-2">
                  {project.features.map((f) => (
                    <li key={f} className="rounded-xl border-2 border-ink bg-sky-light px-3.5 py-2">
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-2xl sm:text-3xl">Challenges and solutions</h2>
                <ol className="mt-3 flex flex-col gap-3">
                  {project.challenges.map((c, i) => (
                    <li key={c} className="flex gap-3">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-ink bg-yellow font-display font-bold">
                        {i + 1}
                      </span>
                      <p className="pt-0.5">{c}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* sidebar */}
            <aside className="flex flex-col gap-4 lg:sticky lg:top-4">
              <Card color="orange" title="Project facts">
                <dl>
                  <Row label="Client" value={project.client} />
                  <Row label="Year" value={project.year} />
                  <Row label="Category" value={project.category} />
                </dl>
              </Card>
              <Card color="lime" title="Technologies">
                <ul className="flex flex-wrap gap-1.5">
                  {project.technologies.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
              </Card>
            </aside>
          </div>
        </Container>
      </Section>

      {/* gallery */}
      {project.screenshots && project.screenshots.length ? (
        <Section>
          <Container>
            <h2 className="px-1 py-3 text-2xl sm:text-3xl">Screenshots</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {project.screenshots.map((shot, i) => (
                <figure key={shot.src} className={`card p-3 ${["bg-yellow", "bg-pink", "bg-lime", "bg-orange", "bg-teal", "bg-sky-light"][i % 6]}`}>
                  <div className="frame aspect-[2/1]">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      fill
                      sizes="(min-width: 960px) 428px, (min-width: 640px) calc(50vw - 3rem), calc(100vw - 3.25rem)"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="px-1 pt-2.5 text-sm">{shot.caption}</figcaption>
                </figure>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      {/* more projects */}
      <Container className="flex flex-wrap items-center gap-x-5 gap-y-3 py-3">
        <ButtonLink href="/portfolio" variant="secondary">
          Explore more projects
        </ButtonLink>
        {relatedPost ? (
          <Link href={`/blog/${relatedPost.slug}`} className="link">
            Read the write-up: {relatedPost.title}
          </Link>
        ) : null}
      </Container>

      <CTABanner />
    </>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-t-2 border-ink py-1.5 first:border-t-0">
      <dt className="text-sm">{label}</dt>
      <dd className="text-right font-bold">{value}</dd>
    </div>
  );
}
