import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/features/hue-sort/legal-page";
import { pageMetadata } from "@/lib/seo";

const PATH = "/hue-sort/privacy";
const DESCRIPTION =
  "What the Hue Sort puzzle game stores, what Google's ad service collects when ads are shown, and the choices you have.";

export const metadata: Metadata = pageMetadata({
  title: "Hue Sort Privacy Policy",
  description: DESCRIPTION,
  path: PATH,
});

const sections: LegalSection[] = [
  {
    heading: "Who is responsible",
    body: [
      "Hue Sort is made and published by HerdoyDev (Md Herdoy Almamun). For any privacy question, write to contact@herdoydev.com.",
    ],
  },
  {
    heading: "What we collect ourselves",
    body: [
      "Nothing. Hue Sort has no accounts, no sign-in and no server of ours. We do not ask for your name, email address, contacts, photos or location, and the game does not send us your progress or any analytics.",
    ],
  },
  {
    heading: "What is stored on your device",
    body: [
      "The game saves its own data in the app's private storage on your phone or tablet so you can carry on where you left off:",
    ],
    points: [
      "Your progress: the level you are on, your stars, achievements, missions and season progress",
      "Your coins and gems, the themes you have unlocked and the ones you have equipped",
      "Your settings: sound, vibration, notifications and the Day or Night look",
      "Daily counters, such as the date of your last daily reward and how many reward videos you watched today",
    ],
  },
  {
    heading: "Advertising",
    body: [
      "Hue Sort is free and is paid for by advertising, shown through Google AdMob. When an ad is requested or shown, Google collects and processes data on its own behalf. This can include your device's advertising ID, IP address (from which an approximate location is derived), device and app information, and how you interact with ads. Google uses this to deliver and measure ads and to prevent fraud, and may use it to personalise ads where the law and your choices allow.",
      "Where consent is required, including in the European Economic Area, the United Kingdom and Switzerland, the game shows Google's consent form before any ads are loaded. You can refuse personalised advertising there, and change your choice at any time in the game's Settings under Ad privacy choices (shown where consent applies).",
      "Hue Sort shows three kinds of ads: a full-screen ad between some levels, an occasional ad while the game is opening, and reward videos. Reward videos are always optional: you choose to watch one to earn gems, double a level's coins, get an extra spin, or get more undos, an extra tube or a hint. The game works without them.",
      "Google explains how it uses this data at policies.google.com/technologies/partner-sites, and its privacy policy is at policies.google.com/privacy.",
    ],
  },
  {
    heading: "Notifications",
    body: [
      "If you allow notifications, the game schedules occasional reminders on your own device. They are created locally; no notification token or identifier is sent to us. You can turn them off in the game's Settings or in your device's settings at any time.",
    ],
  },
  {
    heading: "Purchases",
    body: [
      "Hue Sort has no in-app purchases. Coins are earned by playing and gems by choosing to watch a reward video. The game never asks for or handles payment details.",
    ],
  },
  {
    heading: "Your choices",
    points: [
      "Reset or delete your advertising ID, or opt out of ad personalisation, in your device settings (on Android: Settings, Google, Ads)",
      "Refuse personalised ads in Google's consent form where it is shown, or change your choice later under Ad privacy choices in the game's Settings",
      "Turn notifications, sound and vibration off in the game's Settings",
      "Erase your progress with Reset progress in the game's Settings (opened from the home screen), or remove everything by clearing the app's storage or uninstalling the game",
    ],
  },
  {
    heading: "Deleting your data",
    body: [
      "Because your game data exists only on your device, deleting it is in your hands: use Reset progress in Settings to erase your progress, or clear the app's storage or uninstall the game to remove everything including settings. We hold no copy and so have nothing further to delete. For data that Google holds through its ad service, use the controls in your Google account and device settings.",
    ],
  },
  {
    heading: "Children",
    body: [
      "Hue Sort is a general-audience puzzle game and is not directed at children under 13. We do not knowingly collect personal information from children. If you believe a child has provided personal information through the game, contact us and we will help.",
    ],
  },
  {
    heading: "Changes to this policy",
    body: [
      "If the game changes in a way that affects your privacy, this page will be updated and the effective date above will change. The current version is always at this address.",
    ],
  },
  {
    heading: "Contact",
    body: ["HerdoyDev, contact@herdoydev.com."],
  },
];

export default function HueSortPrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      path={PATH}
      description={DESCRIPTION}
      effective="24 December 2026"
      intro="This policy covers the Hue Sort mobile game. In short: the game keeps your progress on your own device and sends nothing to us, and the only data that leaves your device is what Google's advertising service collects in order to show ads."
      sections={sections}
    />
  );
}
