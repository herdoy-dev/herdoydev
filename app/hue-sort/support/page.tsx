import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/features/hue-sort/legal-page";
import { pageMetadata } from "@/lib/seo";

const PATH = "/hue-sort/support";
const DESCRIPTION =
  "Help with Hue Sort: how coins, gems and themes work, what to do if a reward video will not load, and how to reach us.";

export const metadata: Metadata = pageMetadata({
  title: "Hue Sort Support",
  description: DESCRIPTION,
  path: PATH,
});

const sections: LegalSection[] = [
  {
    heading: "Contact us",
    body: [
      "Email contact@herdoydev.com. It helps if you include your device model, your Android version and what you were doing when the problem happened. We read every message and usually reply within a few working days.",
    ],
  },
  {
    heading: "How do I play?",
    body: [
      "Tap a tube to lift its top ball, then tap another tube to drop it. A ball can go into an empty tube or onto a ball of the same colour. The level is solved when every tube holds a single colour. Solving it in fewer moves earns more stars.",
    ],
  },
  {
    heading: "How do I earn coins?",
    body: [
      "By playing. You earn coins for each level you solve, with a bonus for new stars, and from daily missions, the daily reward, the lucky spin, achievements and season tiers. Coins buy common and rare themes, and help inside a level: extra undos, an extra tube and hints.",
    ],
  },
  {
    heading: "How do I earn gems?",
    body: [
      "Tap your gem balance and choose Watch video. Each finished video gives 5 gems, up to 8 videos a day; the limit resets at midnight on your device. Gems buy epic and legendary themes. Gems cannot be bought with money.",
    ],
  },
  {
    heading: "A reward video will not load",
    points: [
      "Check that you are online; videos need a connection",
      "Wait a moment and try again: a new video takes a few seconds to prepare after the last one",
      "If the sheet says you have reached today's limit, more videos are available tomorrow",
      "You must watch a video to the end to receive the reward",
    ],
  },
  {
    heading: "I lost my progress",
    body: [
      "Progress is saved on your device only; there is no account or cloud save. It is erased if you uninstall the game, clear its storage, use Reset progress in Settings, or move to a new device. We are unable to restore it, because we never receive a copy.",
    ],
  },
  {
    heading: "How do I change the look of the game?",
    body: [
      "Open Themes on the home screen to change your balls and background. Open Settings to switch between the Day and Night look, or leave it on Auto to follow your phone.",
    ],
  },
  {
    heading: "How do I turn off notifications, sound or vibration?",
    body: ["Open Settings from the home screen or during a level and switch off the ones you do not want."],
  },
  {
    heading: "How do I delete my data?",
    body: [
      "Open Settings from the home screen and choose Reset progress. This erases your levels, stars, coins, gems and themes. To remove everything, including settings, clear the app's storage or uninstall the game. Everything the game stores lives on your device. See the Privacy Policy for the data Google's ad service handles.",
    ],
  },
];

export default function HueSortSupportPage() {
  return (
    <LegalPage
      title="Support"
      path={PATH}
      description={DESCRIPTION}
      effective="24 December 2026"
      intro="Answers to the questions players ask most, and how to reach us if yours is not here."
      sections={sections}
    />
  );
}
