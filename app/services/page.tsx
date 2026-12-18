import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { Section, Container, SectionHeading } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { CTABanner } from "@/components/shared/cta-banner";
import { JsonLd } from "@/components/shared/json-ld";
import { services } from "@/constants/services";
import {
  pageMetadata,
  breadcrumbSchema,
  serviceCatalogSchema,
  faqSchema,
} from "@/lib/seo";
import { Card, cycleColor } from "@/components/ui/card";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description:
    "Web development, mobile apps, AI agents, APIs, DevOps and cloud deployment, and e-commerce: full-stack engineering for startups and businesses.",
  path: "/services",
  keywords: [
    "Web Development Services",
    "Mobile App Development",
    "AI Agent Development",
    "API Development",
    "DevOps and Cloud Deployment",
    "E-commerce Development",
  ],
});

const process = [
  { step: "01", title: "Discover", text: "We align on goals, scope, and success metrics before a line of code." },
  { step: "02", title: "Design", text: "Architecture and UX designed for performance, scale, and clarity." },
  { step: "03", title: "Build", text: "Iterative delivery with transparent progress and tight feedback loops." },
  { step: "04", title: "Launch & Scale", text: "Ship, monitor and optimize after launch." },
];

const faqs = [
  {
    question: "How much does a typical project cost?",
    answer:
      "It depends on scope, but most engagements range from $5k for a focused build to $50k+ for a full product. After a free consultation I send a fixed, transparent quote — no surprises.",
  },
  {
    question: "How long does it take to build an MVP?",
    answer:
      "Most MVPs ship in 4–8 weeks. I work in iterative milestones so you see progress every week and can adjust scope as we learn.",
  },
  {
    question: "Do you work with startups or established businesses?",
    answer:
      "Both. I partner with early-stage founders validating an idea and with established teams who need senior engineering capacity to ship faster.",
  },
  {
    question: "Can you take over an existing or AI-generated codebase?",
    answer:
      "Yes. I regularly audit, refactor, and harden existing codebases — including AI-assisted or vibe-coded ones — so they're secure, tested, and ready to scale.",
  },
  {
    question: "Which technologies do you specialise in?",
    answer:
      "React, Next.js, TypeScript, Node.js, and modern databases (PostgreSQL, MongoDB), plus AI integration and agent development. I choose the stack that fits your problem, not the other way around.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
          serviceCatalogSchema(services),
          faqSchema(faqs),
        ]}
      />
      <PageHeader
        eyebrow="Services"
        color="yellow"
        title="Engineering services"
        description="From a single API to a full product build. Here is what I offer and how an engagement runs."
      >
        <div className="mt-6">
          <ButtonLink href="/contact" size="lg">
            Start a project
          </ButtonLink>
        </div>
      </PageHeader>

      {/* detailed services */}
      <Container className="flex flex-col gap-4 pt-4">
        {services.map((service, i) => (
          <section key={service.slug} id={service.slug}>
            <Card color={cycleColor(i + 1)} className="grid gap-5 sm:p-7 lg:grid-cols-[1.5fr_1fr]">
              <div>
                <p className="card-title">Service {i + 1}</p>
                <h2 className="mt-2 text-3xl">{service.title}</h2>
                <p className="mt-1 font-display text-lg font-medium">{service.tagline}</p>
                <p className="mt-3 max-w-xl text-pretty text-base">{service.description}</p>
                <ButtonLink href="/contact" variant="secondary" className="mt-5">
                  Discuss your project
                </ButtonLink>
              </div>

              <div className="self-start rounded-2xl border-2 border-ink bg-white p-4">
                <h3 className="card-title">What&apos;s included</h3>
                <ul className="mt-2">
                  {service.features.map((f) => (
                    <li key={f} className="border-t-2 border-ink py-1.5 first:border-t-0">
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          </section>
        ))}
      </Container>

      {/* process */}
      <Section>
        <Container>
          <div className="panel mt-3">
            <SectionHeading
              title="How an engagement runs"
              description="Predictable, transparent, and collaborative from kickoff to launch."
            />
            <ol className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {process.map((p, i) => (
                <li key={p.step}>
                  <Card color={cycleColor(i)} className="h-full">
                    <span className="font-display text-3xl font-bold">{p.step}</span>
                    <h3 className="card-title mt-1">{p.title}</h3>
                    <p className="mt-2 text-sm">{p.text}</p>
                  </Card>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      {/* FAQ */}
      <Section>
        <Container>
          <div className="panel mt-3">
            <SectionHeading
              title="Frequently asked questions"
              description="The things founders and teams ask me most before we start."
            />
            <div className="mt-5 flex flex-col gap-3">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-2xl border-2 border-ink bg-sky-light open:bg-yellow"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-4 py-3 font-display text-lg font-bold [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <span
                      aria-hidden
                      className="grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-ink bg-white text-xl leading-none group-open:hidden"
                    >
                      +
                    </span>
                    <span
                      aria-hidden
                      className="hidden h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-ink bg-white text-xl leading-none group-open:grid"
                    >
                      &minus;
                    </span>
                  </summary>
                  <p className="px-4 pb-4">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <CTABanner />
    </>
  );
}
