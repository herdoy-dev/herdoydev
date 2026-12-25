import type { Project, ProjectShot } from "@/types";

export type LegalSection = {
  heading: string;
  /** Paragraphs, shown in order. */
  body?: string[];
  /** Bullet points, shown after the paragraphs. */
  points?: string[];
};

export interface LegalDoc {
  /** Meta description, also shown under the page title. */
  description: string;
  /** Opening paragraph above the first heading. */
  intro: string;
  sections: LegalSection[];
}

/**
 * One mobile app published by HerdoyDev. A single entry drives the app's own
 * page at /<slug>, its privacy, terms and support pages (the addresses Google
 * Play links to), its portfolio case study and its sitemap rows.
 */
export interface AppEntry {
  slug: string;
  name: string;
  /** "game" reads as "A game by HerdoyDev", "app" as "An app by HerdoyDev". */
  kind: "game" | "app";
  /** schema.org applicationCategory, e.g. "GameApplication", "UtilitiesApplication". */
  applicationCategory: string;
  /** Banner colour of the app's pages. */
  color: "yellow" | "pink" | "orange" | "lime" | "teal";
  /** Title of the app's page, e.g. "Hue Sort: a Free Colour-Sorting Puzzle Game". */
  pageTitle: string;
  /** One or two sentences under the title on the app's page. */
  tagline: string;
  /** Meta description of the app's page. */
  description: string;
  /** The app icon, a square PNG under /public, shown beside the name. */
  icon: string;
  cover: { src: string; alt: string };
  /** Four short cards under the cover. */
  facts: { title: string; text: string }[];
  /** The explanatory panel that holds the screenshots. */
  how: { heading: string; text: string };
  shots: ProjectShot[];
  /** Date the policies take effect, e.g. "25 December 2026". */
  effective: string;
  privacy: LegalDoc;
  terms: LegalDoc;
  support: LegalDoc;
  /** The portfolio case study. */
  project: Project;
}
