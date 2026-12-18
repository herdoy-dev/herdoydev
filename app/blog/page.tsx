import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { Section, Container } from "@/components/ui/section";
import { BlogCard } from "@/components/shared/blog-card";
import { cycleColor } from "@/components/ui/card";
import { CTABanner } from "@/components/shared/cta-banner";
import { JsonLd } from "@/components/shared/json-ld";
import { blogPosts } from "@/constants/blog";
import { pageMetadata, breadcrumbSchema, blogListSchema } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Blog",
  description:
    "Essays on building scalable software, AI agents, web performance, and product engineering from HerdoyDev.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
          ]),
          blogListSchema(blogPosts),
        ]}
      />
      <PageHeader
        eyebrow="Blog"
        color="orange"
        title="Notes on building software"
        description="Practical lessons from shipping real products: architecture, AI, performance and engineering practice."
      />
      <Section>
        <Container>
          <h2 className="sr-only">All posts</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post, i) => (
              <li key={post.slug}>
                <BlogCard post={post} color={cycleColor(i)} />
              </li>
            ))}
          </ul>
        </Container>
      </Section>
      <CTABanner />
    </>
  );
}
