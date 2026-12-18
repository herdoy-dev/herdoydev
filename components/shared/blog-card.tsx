import Link from "next/link";
import { Card, type CardColor } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";
import type { BlogPost } from "@/types";

/** Typographic card: date, title, excerpt, tags. No cover art. */
export function BlogCard({ post, color = "white" }: { post: BlogPost; color?: CardColor }) {
  return (
    <Card color={color} className="flex h-full flex-col">
      <article className="flex h-full flex-col">
        <p className="text-sm font-bold">
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          <span aria-hidden> · </span>
          {post.readingTime} min read
        </p>
        <h3 className="mt-2 text-xl">
          <Link href={`/blog/${post.slug}`} className="underline-offset-2 hover:underline">
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm">{post.excerpt}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {post.tags.slice(0, 3).map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>
        <p className="mt-4">
          <Link href={`/blog/${post.slug}`} className="link" aria-label={`Read: ${post.title}`}>
            Read the post
          </Link>
        </p>
      </article>
    </Card>
  );
}
