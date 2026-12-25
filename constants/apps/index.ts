import type { AppEntry } from "@/types/apps";
import { snowDayCalculator } from "@/constants/apps/snow-day-calculator";
import { squareFootageCalculator } from "@/constants/apps/square-footage-calculator";
import { cpsTest } from "@/constants/apps/cps-test";
import { peptideCalculator } from "@/constants/apps/peptide-calculator";
import { rebusPuzzles } from "@/constants/apps/rebus-puzzles";
import { colorBlindTest } from "@/constants/apps/color-blind-test";
import { morseBinaryTranslator } from "@/constants/apps/morse-binary-translator";
import { kingsCup } from "@/constants/apps/kings-cup";
import { wordLadder } from "@/constants/apps/word-ladder";
import { wordChain } from "@/constants/apps/word-chain";

/** Mobile apps with their own pages on this site. One file per app. */
export const apps: AppEntry[] = [snowDayCalculator, squareFootageCalculator, cpsTest, peptideCalculator, rebusPuzzles, colorBlindTest, morseBinaryTranslator, kingsCup, wordLadder, wordChain];

export function getApp(slug: string) {
  return apps.find((a) => a.slug === slug);
}

/** The pages of one app, linked from the foot of each of them. */
export function appPages(app: AppEntry) {
  return [
    { label: `About ${app.name}`, href: `/${app.slug}` },
    { label: "Privacy policy", href: `/${app.slug}/privacy` },
    { label: "Terms of use", href: `/${app.slug}/terms` },
    { label: "Support", href: `/${app.slug}/support` },
  ];
}
