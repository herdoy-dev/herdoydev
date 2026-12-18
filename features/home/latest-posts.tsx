import Link from "next/link";
import { Card } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button";
import { blogPosts } from "@/constants/blog";
import { formatDate } from "@/lib/utils";

/** Side box with the three most recent blog posts. */
export function LatestPosts() {
  const latest = [...blogPosts]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, 3);
  return (
    <section aria-labelledby="latest-heading">
      <Card color="orange">
        <h2 id="latest-heading" className="card-title mb-2">
          From the blog
        </h2>
        <ul>
          {latest.map((post) => (
            <li key={post.slug} className="border-t-2 border-ink py-2.5 first:border-t-0">
              <Link href={`/blog/${post.slug}`} className="link">
                {post.title}
              </Link>
              <p className="mt-0.5 text-[0.8125rem]">
                <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
              </p>
            </li>
          ))}
        </ul>
        <ButtonLink href="/blog" size="sm" variant="secondary" className="mt-2 w-full">
          All posts
        </ButtonLink>
      </Card>
    </section>
  );
}
