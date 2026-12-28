import { siteConfig } from "@/constants/site";
import { projects } from "@/constants/projects";
import { blogPosts } from "@/constants/blog";
import { services } from "@/constants/services";

export const dynamic = "force-static";

/** /llms.txt: a plain-text map of the site for language models and answer engines. */
export function GET() {
  const base = siteConfig.url;
  const lines = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    `${siteConfig.name} is the engineering studio of ${siteConfig.authorFullName}, a full-stack software engineer and AI engineer with more than ten years of experience building web and mobile applications. Contact: ${siteConfig.email}.`,
    "",
    "## Pages",
    "",
    `- [Services](${base}/services): what the studio builds and how an engagement works`,
    `- [Portfolio](${base}/portfolio): case studies of live products`,
    `- [About](${base}/about): background, skills and values`,
    `- [Blog](${base}/blog): notes on building software`,
    `- [Contact](${base}/contact): start a project`,
    `- [Privacy policy](${base}/privacy): what this website collects and how it is used`,
    `- [Terms of use](${base}/terms): the terms for using this website`,
    "",
    "## Services",
    "",
    ...services.map((s) => `- [${s.title}](${base}/services#${s.slug}): ${s.description}`),
    "",
    "## Case studies",
    "",
    ...projects.map(
      (p) =>
        `- [${p.title}](${base}/portfolio/${p.slug}): ${p.summary}${p.liveUrl ? ` Live at ${p.liveUrl}` : ""}`
    ),
    "",
    "## Blog posts",
    "",
    ...blogPosts.map((p) => `- [${p.title}](${base}/blog/${p.slug}): ${p.excerpt}`),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
