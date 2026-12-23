import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/features/hue-sort/legal-page";
import { pageMetadata } from "@/lib/seo";

const PATH = "/hue-sort/terms";
const DESCRIPTION =
  "The terms for playing Hue Sort: your licence to use the game, how coins and gems work, advertising, and the limits of our responsibility.";

export const metadata: Metadata = pageMetadata({
  title: "Hue Sort Terms of Use",
  description: DESCRIPTION,
  path: PATH,
});

const sections: LegalSection[] = [
  {
    heading: "Using the game",
    body: [
      "HerdoyDev gives you a personal, non-exclusive, non-transferable licence to install and play Hue Sort on devices you own or control, for your own entertainment. The game is free to download and free to play.",
      "Hue Sort is a general-audience game and is not directed at children under 13. If you are under the age of majority where you live, play with the permission of a parent or guardian.",
    ],
  },
  {
    heading: "Coins, gems and themes",
    body: [
      "Coins, gems, themes and other in-game items are part of the game and have no value outside it. Coins are earned by playing. Gems are earned by choosing to watch a reward video, up to a daily limit. Neither can be bought, sold, exchanged for money or transferred between players or devices.",
      "In-game items are stored on your device. If you reset your progress, clear the app's storage, uninstall the game or change device, they are lost and cannot be restored. We may adjust prices, rewards and limits inside the game to keep it balanced.",
    ],
  },
  {
    heading: "Advertising",
    body: [
      "The game shows ads supplied by Google AdMob, and offers optional reward videos. We do not choose or endorse the individual ads shown, and we are not responsible for the products or services they promote. Our Privacy Policy explains what the ad service collects.",
    ],
  },
  {
    heading: "What you agree not to do",
    points: [
      "Copy, modify, reverse engineer or redistribute the game, except where the law allows it regardless of these terms",
      "Use cheats, automation or modified versions to change your balance or progress",
      "Interfere with the ads or try to generate ad views or clicks artificially",
      "Use the game in any way that breaks the law",
    ],
  },
  {
    heading: "Ownership",
    body: [
      "Hue Sort, including its code, artwork, sounds, name and logo, belongs to HerdoyDev and is protected by copyright and other laws. These terms give you a licence to play; they do not transfer any ownership.",
    ],
  },
  {
    heading: "No warranty",
    body: [
      "The game is provided as it is. We work to keep it running well, but we do not promise that it will be free of errors, that it will work on every device, or that it will always be available. We may update, change or withdraw the game at any time.",
    ],
  },
  {
    heading: "Limit of liability",
    body: [
      "To the extent the law allows, HerdoyDev is not liable for any indirect or consequential loss arising from your use of the game, including the loss of game progress or in-game items. Nothing in these terms limits any rights you have under consumer law that cannot be limited.",
    ],
  },
  {
    heading: "Changes to these terms",
    body: [
      "We may update these terms as the game changes. The current version is always at this address, with its effective date at the top. Continuing to play after a change means you accept the updated terms.",
    ],
  },
  {
    heading: "Contact",
    body: ["Questions about these terms: contact@herdoydev.com."],
  },
];

export default function HueSortTermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      path={PATH}
      description={DESCRIPTION}
      effective="24 December 2026"
      intro="These terms apply when you download or play Hue Sort. By playing, you agree to them. If you do not agree, please do not use the game."
      sections={sections}
    />
  );
}
