import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { Section, Container } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { ContactForm } from "@/features/contact/contact-form";
import { JsonLd } from "@/components/shared/json-ld";
import { siteConfig } from "@/constants/site";
import { pageMetadata, breadcrumbSchema, contactPageSchema } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Start your project with HerdoyDev. Tell me about your web, mobile, or AI build and I'll reply within 24 hours.",
  path: "/contact",
});

const details = [
  { label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { label: "Response time", value: "Within 24 hours" },
  { label: "Availability", value: "Remote, worldwide" },
];

const nextSteps = [
  "I review your message and reply within 24 hours.",
  "We hop on a free consultation to scope the work.",
  "You get a clear proposal, timeline, and quote.",
];

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
          contactPageSchema(),
        ]}
      />
      <PageHeader
        eyebrow="Contact"
        color="orange"
        title="Start a project"
        description="Tell me about your project and I'll get back to you within 24 hours with next steps."
      />

      <Section>
        <Container>
          <div className="grid gap-4 lg:grid-cols-[1fr_17rem] lg:items-start">
            <div className="panel">
              <h2 className="text-2xl sm:text-3xl">Project enquiry</h2>
              <div className="mt-5">
                <ContactForm />
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <Card color="pink" title="Get in touch">
                <dl>
                  {details.map((d) => (
                    <div key={d.label} className="border-t-2 border-ink py-2 first:border-t-0">
                      <dt className="text-sm">{d.label}</dt>
                      <dd className="font-bold">
                        {d.href ? (
                          <a href={d.href} className="link break-all">
                            {d.value}
                          </a>
                        ) : (
                          d.value
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Card>

              <Card color="lime" title="What happens next?">
                <ol className="flex flex-col gap-2.5">
                  {nextSteps.map((t, i) => (
                    <li key={t} className="flex gap-3">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-ink bg-white font-display font-bold">
                        {i + 1}
                      </span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ol>
              </Card>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
