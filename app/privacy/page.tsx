import type { Metadata } from "next";
import { SiteLegalPage, type SiteLegalSection } from "@/features/legal/site-legal-page";
import { siteConfig } from "@/constants/site";
import { pageMetadata } from "@/lib/seo";

const PATH = "/privacy";
const DESCRIPTION =
  "What herdoydev.com and our YouTube scheduling tool collect, how that data is used, who handles it, and the choices you have.";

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
    heading: "YouTube and Google account data",
    body: [
      "We also run a social media scheduler, built on the open-source Postiz software, that lets you publish videos to your own YouTube channel. It uses YouTube API Services. This section applies only if you choose to connect a Google account to it; visiting this website never gives us access to your Google account.",
      "When you connect an account and give permission on Google's consent screen, the scheduler accesses:",
    ],
    points: [
      "Your basic Google profile: account ID, name, email address and profile picture",
      "Your YouTube channels: channel ID, name, handle, picture and subscriber count",
      "Statistics for your channel and videos, such as views, watch time, likes, comment counts and subscribers gained or lost",
      "Access tokens from Google, which let the scheduler act on your channel without ever seeing your password",
    ],
  },
  {
    heading: "How we use and store YouTube data",
    body: [
      "We use this data only to provide the scheduler's features to you: showing the channels you can connect, uploading the videos and thumbnails you ask us to publish, and showing you your statistics. We store your account and channel details, the access tokens and the posts you create in the scheduler's database. Statistics are fetched from YouTube when you view them and cached for a short time.",
      "We do not sell this data, use it for advertising, or share it with anyone except the hosting providers that run the service for us, or where the law requires it. Videos you publish are sent to YouTube and are then covered by YouTube's own terms.",
      "Our use and transfer of information received from Google APIs follows the Google API Services User Data Policy, including the Limited Use requirements.",
    ],
    links: [
      { label: "YouTube Terms of Service", href: "https://www.youtube.com/t/terms" },
      { label: "Google Privacy Policy", href: "https://policies.google.com/privacy" },
      {
        label: "Google API Services User Data Policy",
        href: "https://developers.google.com/terms/api-services-user-data-policy",
      },
    ],
  },
  {
    heading: "Disconnecting YouTube and deleting your data",
    body: [
      "You can remove a channel in the scheduler at any time, which stops it from being used. You can also withdraw our access from your Google account's security settings, which makes the stored access tokens stop working.",
      `Removing a channel does not by itself erase its stored details. To have your YouTube and Google data deleted, write to ${siteConfig.email} and we will delete it within 7 days.`,
    ],
    links: [
      {
        label: "Manage access in your Google account",
        href: "https://myaccount.google.com/connections",
      },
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
      "If the way we handle information changes, we will update this page and its effective date.",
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
      intro="This policy covers the HerdoyDev website at herdoydev.com and our YouTube scheduling tool. Our mobile apps each have their own policy, listed at the end of this page."
      sections={sections}
      appDocument="privacy"
    />
  );
}
