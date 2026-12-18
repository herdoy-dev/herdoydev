import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { Section, Container } from "@/components/ui/section";
import { PortfolioGrid } from "@/features/portfolio/portfolio-grid";
import { CTABanner } from "@/components/shared/cta-banner";
import { JsonLd } from "@/components/shared/json-ld";
import { projects } from "@/constants/projects";
import { pageMetadata, breadcrumbSchema, portfolioListSchema } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Portfolio",
  description:
    "Case studies of live products built by HerdoyDev: Velements, toolsgun, LogitAtlas, ComplyRemit, ChatApp, StockSEO Studio and Mystic Arcana.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Portfolio", path: "/portfolio" },
          ]),
          portfolioListSchema(projects),
        ]}
      />
      <PageHeader
        eyebrow="Portfolio"
        color="pink"
        title="Selected work"
        description="Products I have shipped. Filter by category to find work similar to yours."
      />
      <Section>
        <Container>
          <h2 className="sr-only">Projects</h2>
          <PortfolioGrid />
        </Container>
      </Section>
      <CTABanner title="Want to be the next case study?" />
    </>
  );
}
