import type { Metadata } from "next";
import { siteConfig } from "@/constants/site";
import { absoluteUrl } from "@/lib/utils";
import type { BlogPost, Project } from "@/types";

const SAME_AS = [
  "https://github.com/herdoy-dev",
  "https://www.linkedin.com/in/herdoydev/",
  "https://twitter.com/herdoydev",
];

/** Stable node ids so every page's JSON-LD points at the same entities. */
const ORG_ID = `${siteConfig.url}/#organization`;
const PERSON_ID = `${siteConfig.url}/#person`;
const WEBSITE_ID = `${siteConfig.url}/#website`;

const personRef = { "@id": PERSON_ID };
const orgRef = { "@id": ORG_ID };

const MAX_TITLE = 60;
const MAX_DESCRIPTION = 160;

/**
 * Keep a meta description within what search results show: whole sentences
 * while they fit, otherwise a cut at a word boundary.
 */
function clampDescription(text: string) {
  if (text.length <= MAX_DESCRIPTION) return text;
  const sentences = text.match(/[^.!?]+[.!?]+/g) ?? [];
  let out = "";
  for (const sentence of sentences) {
    if ((out + sentence).trim().length > MAX_DESCRIPTION) break;
    out += sentence;
  }
  if (out.trim().length >= 70) return out.trim();
  const cut = text.slice(0, MAX_DESCRIPTION - 1);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

type PageMetaInput = {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  /** OG/Twitter type. "article" enables published/modified/tags. */
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  tags?: string[];
  /**
   * OG image URL. Defaults to the site image. Dynamic routes pass the URL of
   * their own `opengraph-image` route: setting `openGraph` here replaces the
   * file-based tag, so leaving it out drops og:image from the page entirely.
   */
  image?: string | null;
};

/** Build per-page Metadata with canonical, OG, and Twitter cards. */
export function pageMetadata({
  title,
  description,
  path = "/",
  keywords,
  type = "website",
  publishedTime,
  modifiedTime,
  tags,
  image,
}: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  const suffixed = `${title} | ${siteConfig.name}`;
  // Long titles drop the site suffix instead of being cut off in results.
  const fullTitle = suffixed.length <= MAX_TITLE ? suffixed : title;
  const metaDescription = clampDescription(description);
  const useImage = image === undefined ? siteConfig.ogImage : image;
  const images = useImage ? [{ url: useImage, width: 1200, height: 630, alt: title }] : undefined;

  return {
    title: { absolute: fullTitle },
    description: metaDescription,
    keywords: keywords ?? [...siteConfig.keywords],
    alternates: {
      canonical: path,
      types: { "application/rss+xml": "/blog/feed.xml" },
    },
    openGraph: {
      title: fullTitle,
      description: metaDescription,
      url,
      siteName: siteConfig.name,
      type,
      images,
      ...(type === "article"
        ? {
            publishedTime,
            modifiedTime: modifiedTime ?? publishedTime,
            authors: [siteConfig.author],
            tags,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: metaDescription,
      images: useImage ? [useImage] : undefined,
      creator: "@herdoydev",
    },
  };
}

/* ------------------------------- JSON-LD --------------------------------- */

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: siteConfig.name,
    url: siteConfig.url,
    email: siteConfig.email,
    description: siteConfig.description,
    logo: absoluteUrl("/icon"),
    image: absoluteUrl(siteConfig.ogImage),
    founder: personRef,
    knowsAbout: [
      "Web Development",
      "Mobile App Development",
      "AI Agent Development",
      "DevOps",
      "Cloud Deployment",
      "Next.js",
      "React",
      "Node.js",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      email: siteConfig.email,
      contactType: "customer support",
      availableLanguage: "English",
    },
    sameAs: SAME_AS,
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    publisher: orgRef,
    inLanguage: "en-US",
  };
}

export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: siteConfig.authorFullName,
    alternateName: siteConfig.author,
    url: absoluteUrl("/about"),
    mainEntityOfPage: absoluteUrl("/about"),
    image: absoluteUrl(siteConfig.ogImage),
    jobTitle: "Full Stack Software Engineer",
    description:
      "Full-stack software engineer and AI engineer with more than ten years of experience building web and mobile applications.",
    email: siteConfig.email,
    worksFor: orgRef,
    knowsAbout: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "AI Agents",
      "DevOps",
      "Cloud Deployment",
      "Linux",
      "Docker",
      "Nginx",
    ],
    sameAs: SAME_AS,
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function projectSchema(project: Project) {
  const url = absoluteUrl(`/portfolio/${project.slug}`);
  const images = project.screenshots?.length
    ? project.screenshots.map((shot) => absoluteUrl(shot.src))
    : [absoluteUrl(`/portfolio/${project.slug}/opengraph-image`)];
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${url}#case-study`,
    name: `${project.title} case study`,
    headline: project.summary,
    description: project.description,
    abstract: project.overview,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    image: images,
    creator: personRef,
    author: personRef,
    publisher: orgRef,
    isPartOf: { "@id": WEBSITE_ID },
    genre: project.category,
    keywords: project.technologies.join(", "),
    dateCreated: project.year,
    inLanguage: "en-US",
    // The product the case study is about, so answer engines can tie the two together.
    ...(project.liveUrl
      ? {
          about: {
            "@type": "WebSite",
            name: project.title,
            url: project.liveUrl,
            description: project.summary,
          },
        }
      : {}),
  };
}

/** ItemList of case studies for the portfolio index. */
export function portfolioListSchema(projects: Project[]) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${absoluteUrl("/portfolio")}#collection`,
    name: `${siteConfig.name} Portfolio`,
    url: absoluteUrl("/portfolio"),
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: projects.length,
      itemListElement: projects.map((project, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: project.title,
        description: project.summary,
        url: absoluteUrl(`/portfolio/${project.slug}`),
      })),
    },
  };
}

export function contactPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${absoluteUrl("/contact")}#contact`,
    name: `Contact ${siteConfig.name}`,
    url: absoluteUrl("/contact"),
    isPartOf: { "@id": WEBSITE_ID },
    about: orgRef,
  };
}

export function articleSchema(post: BlogPost) {
  const url = absoluteUrl(`/blog/${post.slug}`);
  const wordCount = post.content.trim().split(/\s+/).length;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    image: absoluteUrl(`/blog/${post.slug}/opengraph-image`),
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    wordCount,
    timeRequired: `PT${post.readingTime}M`,
    keywords: post.tags.join(", "),
    inLanguage: "en-US",
    articleSection: post.tags[0],
    isPartOf: { "@id": `${siteConfig.url}/blog#blog` },
    author: {
      "@type": "Person",
      "@id": PERSON_ID,
      name: siteConfig.authorFullName,
      url: absoluteUrl("/about"),
    },
    publisher: {
      "@type": "Organization",
      "@id": ORG_ID,
      name: siteConfig.name,
      logo: { "@type": "ImageObject", url: absoluteUrl("/icon") },
    },
    ...(post.project
      ? { about: { "@id": `${absoluteUrl(`/portfolio/${post.project}`)}#case-study` } }
      : {}),
  };
}

/** Strip the lightweight markdown used in post bodies down to plain text. */
function plainText(markdown: string) {
  return markdown.replace(/\*\*([^*]+)\*\*/g, "$1").replace(/`([^`]+)`/g, "$1").trim();
}

/**
 * Question-and-answer pairs from a post: every "## ...?" heading with the
 * paragraphs under it. Posts are written answer-first, so the text under a
 * question heading is the answer.
 */
export function postQuestions(post: BlogPost) {
  const blocks = post.content.trim().split(/\n\n+/);
  const items: { question: string; answer: string }[] = [];
  let current: { question: string; answer: string[] } | null = null;
  const flush = () => {
    if (current && current.answer.length) {
      items.push({ question: current.question, answer: current.answer.join(" ") });
    }
    current = null;
  };
  for (const block of blocks) {
    if (block.startsWith("## ")) {
      flush();
      const heading = block.replace(/^## /, "").trim();
      if (heading.endsWith("?")) current = { question: heading, answer: [] };
    } else if (current) {
      current.answer.push(plainText(block));
    }
  }
  flush();
  return items;
}

/** FAQPage for a post, or null when the post has fewer than two questions. */
export function postFaqSchema(post: BlogPost) {
  const items = postQuestions(post);
  return items.length >= 2 ? faqSchema(items) : null;
}

export function blogListSchema(posts: BlogPost[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${siteConfig.url}/blog#blog`,
    name: `${siteConfig.name} Blog`,
    description:
      "Essays on building scalable software, AI agents, vibe coding, and product engineering.",
    url: absoluteUrl("/blog"),
    publisher: orgRef,
    isPartOf: { "@id": WEBSITE_ID },
    inLanguage: "en-US",
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      url: absoluteUrl(`/blog/${post.slug}`),
      datePublished: post.publishedAt,
      dateModified: post.updatedAt ?? post.publishedAt,
      author: personRef,
    })),
  };
}

export function serviceCatalogSchema(
  services: { slug: string; title: string; description: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "HerdoyDev Services",
    url: absoluteUrl("/services"),
    itemListElement: services.map((s, i) => ({
      "@type": "Offer",
      position: i + 1,
      itemOffered: {
        "@type": "Service",
        name: s.title,
        description: s.description,
        url: absoluteUrl(`/services#${s.slug}`),
        provider: orgRef,
      },
    })),
  };
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
