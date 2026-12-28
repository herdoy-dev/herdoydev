import type { Metadata } from "next";
import { SiteLegalPage, type SiteLegalSection } from "@/features/legal/site-legal-page";
import { siteConfig } from "@/constants/site";
import { pageMetadata } from "@/lib/seo";

const PATH = "/terms";
const DESCRIPTION =
  "The terms for using herdoydev.com: what you may do with the site and its content, how enquiries work, and the limits of our responsibility.";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Use",
  description: DESCRIPTION,
  path: PATH,
});

const sections: SiteLegalSection[] = [
  {
    heading: "Who we are",
    body: [
      `This website is run by ${siteConfig.name} (${siteConfig.authorFullName}). You can reach us at ${siteConfig.email}.`,
    ],
  },
  {
    heading: "Using the site",
    body: ["You may browse the site and share links to it freely. Please do not:"],
    points: [
      "Use the site in any way that breaks the law",
      "Try to gain unauthorised access to the site or its hosting, or disrupt it for others",
      "Send spam, malware or someone else's personal details through the contact form",
      "Present our work or content as your own",
    ],
  },
  {
    heading: "Enquiries and project work",
    body: [
      "The services described here are for information and are not a binding offer. Sending an enquiry does not create a contract or oblige either of us to go ahead. Any project we take on is covered by its own written agreement, which applies to that work instead of these terms.",
    ],
  },
  {
    heading: "Ownership",
    body: [
      `The ${siteConfig.name} name, logo, design and writing on this site belong to ${siteConfig.name} and are protected by copyright and other laws. Client names, product names and other trademarks shown in the portfolio belong to their owners. You may quote short passages with a link back; ask us before reusing anything more.`,
    ],
  },
  {
    heading: "Links to other sites",
    body: [
      "We link to live projects and other websites for convenience. We do not control sites run by others and are not responsible for their content or practices.",
    ],
  },
  {
    heading: "No warranty",
    body: [
      "The site is provided as it is. We try to keep it accurate and available, but we do not promise that it will be free of errors or always online. Blog posts are general information, not professional advice for your situation.",
    ],
  },
  {
    heading: "Limit of liability",
    body: [
      `To the extent the law allows, ${siteConfig.name} is not liable for any indirect or consequential loss arising from your use of this website. Nothing in these terms limits any rights or liability that cannot be limited by law.`,
    ],
  },
  {
    heading: "Changes to these terms",
    body: [
      "We may update these terms as the site changes. The current version is always at this address, with its effective date at the top.",
    ],
  },
];

export default function TermsPage() {
  return (
    <SiteLegalPage
      title="Terms of Use"
      path={PATH}
      description={DESCRIPTION}
      effective="28 December 2026"
      intro="These terms apply when you use the HerdoyDev website at herdoydev.com. If you do not agree with them, please do not use the site. Our mobile apps each have their own terms, listed at the end of this page."
      sections={sections}
      appDocument="terms"
    />
  );
}
