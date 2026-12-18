import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { Section, Container, SectionHeading } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { SkillList } from "@/features/about/skill-list";
import { formatStat } from "@/features/home/stats";
import { CTABanner } from "@/components/shared/cta-banner";
import { JsonLd } from "@/components/shared/json-ld";
import { values, stats } from "@/constants/content";
import { pageMetadata, personSchema, breadcrumbSchema } from "@/lib/seo";
import { Card, cycleColor } from "@/components/ui/card";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Herdoy is a full-stack software engineer and agency founder with 10+ years building scalable web, mobile, and AI products. Learn the story, skills, and values.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          personSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        ]}
      />
      <PageHeader
        eyebrow="About"
        color="lime"
        title="About Herdoy"
        description="I'm Herdoy, a full-stack software engineer who works with founders to build products and get them shipped."
      />

      {/* story */}
      <Section>
        <Container>
          <div className="grid gap-4 lg:grid-cols-[1fr_17rem] lg:items-start">
            <div className="panel">
              <h2 className="text-2xl sm:text-3xl">My story</h2>
              <div className="mt-4 flex flex-col gap-3 text-pretty text-base">
                <p>
                  I started writing code because I liked building things people
                  could use. Over more than ten years that has meant shipping
                  production software across SaaS, fintech, e-commerce and AI.
                </p>
                <p>
                  Today I run <strong>HerdoyDev</strong>, a small engineering
                  studio. I work directly with founders and teams: scoping what
                  to build, designing the architecture and delivering it.
                </p>
                <p>
                  Whether the job is a web application, a mobile app or an AI
                  agent, I care about the same things: performance, clarity and
                  results the business can measure.
                </p>
              </div>
              <ButtonLink href="/contact" className="mt-6">
                Work with me
              </ButtonLink>
            </div>

            <Card color="pink" title="By the numbers">
              <dl>
                {stats.map((s) => (
                  <div
                    key={s.label}
                    className="flex flex-col-reverse border-t-2 border-ink py-2 first:border-t-0"
                  >
                    <dt className="text-sm">{s.label}</dt>
                    <dd className="font-display text-3xl font-bold leading-tight">
                      {formatStat(s)}
                    </dd>
                  </div>
                ))}
              </dl>
            </Card>
          </div>
        </Container>
      </Section>

      {/* skills */}
      <Section>
        <Container>
          <div className="panel">
            <SectionHeading
              title="Skills and expertise"
              description="The tools I use most, grouped by area."
            />
            <div className="mt-5">
              <SkillList />
            </div>
          </div>
        </Container>
      </Section>

      {/* values */}
      <Section>
        <Container>
          <SectionHeading title="What I value" className="px-1 py-3" />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, i) => (
              <li key={value.title}>
                <Card color={cycleColor(i)} title={value.title} titleAs="h3" className="h-full">
                  <p className="text-sm">{value.description}</p>
                </Card>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <CTABanner />
    </>
  );
}
