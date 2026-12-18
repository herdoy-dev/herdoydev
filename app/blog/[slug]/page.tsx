import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/ui/section";
import { CTABanner } from "@/components/shared/cta-banner";
import { JsonLd } from "@/components/shared/json-ld";
import { blogPosts, getPost } from "@/constants/blog";
import { getProject } from "@/constants/projects";
import { siteConfig } from "@/constants/site";
import {
  pageMetadata,
  articleSchema,
  breadcrumbSchema,
  postFaqSchema,
} from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    keywords: post.tags,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
    tags: post.tags,
    image: `/blog/${post.slug}/opengraph-image`,
  });
}

/** Render the lightweight markdown subset used in post content. */
function PostBody({ content }: { content: string }) {
  const blocks = content.trim().split(/\n\n+/);
  return (
    <div className="flex flex-col gap-5">
      {blocks.map((block, i) => {
        if (block.startsWith("## ")) {
          return (
            <h2
              key={i}
              className="mt-4 text-2xl sm:text-[1.75rem]"
            >
              {block.replace(/^## /, "")}
            </h2>
          );
        }
        return (
          <p key={i} className="text-pretty text-base leading-[1.7]">
            {renderInline(block)}
          </p>
        );
      })}
    </div>
  );
}

/** Inline: `code` spans and **bold**. */
function renderInline(text: string) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={i}
          className="rounded-md border border-ink bg-sky-light px-1 font-mono text-[0.95em] font-bold"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i}>
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const project = post.project ? getProject(post.project) : undefined;
  const faq = postFaqSchema(post);

  return (
    <>
      <JsonLd
        data={[
          articleSchema(post),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
          ...(faq ? [faq] : []),
        ]}
      />

      <article>
        <Container className="pt-4">
          <header className="card bg-orange px-5 py-7 sm:px-8 sm:py-9">
            <p className="card-title">
              <Link href="/blog" className="underline underline-offset-2 hover:no-underline">
                Blog
              </Link>
            </p>
            <h1 className="mt-2 max-w-3xl text-3xl sm:text-5xl">{post.title}</h1>
            <p className="mt-4 font-bold">
              By{" "}
              <Link href="/about" rel="author" className="underline underline-offset-2 hover:no-underline">
                {siteConfig.authorFullName}
              </Link>
              <span aria-hidden> · </span>
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
              {post.updatedAt && post.updatedAt !== post.publishedAt ? (
                <>
                  <span aria-hidden> · </span>
                  Updated <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>
                </>
              ) : null}
              <span aria-hidden> · </span>
              {post.readingTime} min read
            </p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {post.tags.map((t) => (
                <li key={t} className="chip">
                  {t}
                </li>
              ))}
            </ul>
          </header>

          <div className="panel mt-4">
            <div className="mx-auto max-w-[42rem]">
              <PostBody content={post.content} />
              {project ? (
                <aside className="card mt-8 bg-yellow px-5 py-4" aria-labelledby="case-study-heading">
                  <h2 id="case-study-heading" className="card-title">
                    Read the case study
                  </h2>
                  <p className="mt-2">{project.summary}</p>
                  <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
                    <Link href={`/portfolio/${project.slug}`} className="link">
                      {project.title} case study
                    </Link>
                    {project.liveUrl ? (
                      <a href={project.liveUrl} className="link" target="_blank" rel="noopener">
                        Visit {project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                      </a>
                    ) : null}
                  </p>
                </aside>
              ) : null}
              <p className="mt-8">
                <Link href="/blog" className="link">
                  Back to blog
                </Link>
              </p>
            </div>
          </div>
        </Container>
      </article>

      <CTABanner title="Have a project in mind?" />
    </>
  );
}
