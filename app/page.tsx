import { Hero } from "@/features/home/hero";
import { TechList } from "@/features/home/tech-list";
import { ServicesPreview } from "@/features/home/services-preview";
import { FeaturedProjects } from "@/features/home/featured-projects";
import { Stats } from "@/features/home/stats";
import { LatestPosts } from "@/features/home/latest-posts";
import { Container } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { siteConfig } from "@/constants/site";
import { CTABanner } from "@/components/shared/cta-banner";
import { JsonLd } from "@/components/shared/json-ld";
import { organizationSchema, websiteSchema, personSchema } from "@/lib/seo";

export default function HomePage() {
  return (
    <>
      <JsonLd data={[organizationSchema(), websiteSchema(), personSchema()]} />
      <Container className="pt-4">
        <div className="grid gap-4 lg:grid-cols-[14.5rem_1fr_14.5rem] lg:items-start">
          <div className="order-2 flex flex-col gap-4 lg:order-1">
            <Stats />
            <Card color="lime" title="Get in touch">
              <p className="text-sm">Remote, worldwide. I reply within 24 hours.</p>
              <p className="mt-2 text-[0.75rem]">
                <a href={`mailto:${siteConfig.email}`} className="link break-all">
                  {siteConfig.email}
                </a>
              </p>
            </Card>
          </div>
          <div className="order-1 flex flex-col gap-4 lg:order-2">
            <Hero />
            <TechList />
          </div>
          <div className="order-3 flex flex-col gap-4">
            <LatestPosts />
          </div>
        </div>
      </Container>
      <ServicesPreview />
      <FeaturedProjects />
      <CTABanner />
    </>
  );
}
