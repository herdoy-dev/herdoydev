import type { Metadata } from "next";
import { SiteLegalPage, type SiteLegalSection } from "@/features/legal/site-legal-page";
import { siteConfig } from "@/constants/site";
import { pageMetadata } from "@/lib/seo";

const PATH = "/privacy";
const DESCRIPTION =
  "What herdoydev.com collects when you visit or send an enquiry, how it is used, who handles it, and the choices you have.";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: DESCRIPTION,
  path: PATH,
});

const sections: SiteLegalSection[] = [
  {
    heading: "Who is responsible",
    body: [
      `This website is run by ${siteConfig.name} (${siteConfig.authorFullName}). For any privacy question or request, write to ${siteConfig.email}.`,
    ],
  },
  {
    heading: "What you send us",
    body: [
      "You can read the whole site without an account and without telling us who you are. If you use the contact form, we receive what you type into it:",
    ],
    points: [
      "Your name and email address",
      "Your company name, if you choose to give it",
      "The service and budget range you select",
      "Your message",
    ],
  },
  {
    heading: "How we use it",
    body: [
      "We use your enquiry to reply to you and to discuss the work you asked about. When the form is sent, our server also logs a reference number and your email address. If you email us directly, we use your message in the same way. We do not sell your details or use them for advertising.",
    ],
  },
  {
    heading: "Hosting and server logs",
    body: [
      "The site is hosted by Netlify. Like any web host, Netlify processes technical data such as your IP address, browser type and the pages requested in order to deliver the site and keep it secure. Its privacy policy is at netlify.com/privacy.",
    ],
  },
  {
    heading: "Cookies, analytics and ads",
    body: [
      "This website sets no advertising or tracking cookies, runs no analytics scripts and shows no ads. Fonts are served from our own site, not requested from a third party.",
    ],
  },
  {
    heading: "Links to other sites",
    body: [
      "Our pages link to live projects, social profiles and other websites. Those sites have their own privacy policies, and this one does not cover them.",
    ],
  },
  {
    heading: "Your choices",
    body: [
      `You can ask for a copy of the personal information we hold about you, or ask us to correct or delete it, by writing to ${siteConfig.email}. Depending on where you live, you may have further rights under local law, including the right to complain to your data protection authority.`,
    ],
  },
  {
    heading: "Changes to this policy",
    body: [
      "If the way this site handles information changes, we will update this page and its effective date.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <SiteLegalPage
      title="Privacy Policy"
      path={PATH}
      description={DESCRIPTION}
      effective="28 December 2026"
      intro="This policy covers the HerdoyDev website at herdoydev.com. Our mobile apps each have their own policy, listed at the end of this page."
      sections={sections}
      appDocument="privacy"
    />
  );
}
