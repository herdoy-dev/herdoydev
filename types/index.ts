import type { LucideIcon } from "lucide-react";

export type ProjectCategory =
  | "Web Apps"
  | "Mobile Apps"
  | "AI"
  | "SaaS"
  | "E-commerce";

export interface Service {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  features: string[];
}

export interface ProjectShot {
  src: string; // path under /public
  alt: string;
  caption: string;
}

export interface Project {
  slug: string;
  title: string;
  client: string;
  category: ProjectCategory;
  year: string;
  summary: string;
  description: string;
  image: string; // cover screenshot, path under /public
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  overview: string;
  features: string[];
  challenges: string[];
  results: { label: string; value: string }[];
  screenshots: ProjectShot[];
}

export interface Stat {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
}

export interface Tech {
  name: string;
}

export interface Value {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface SkillGroup {
  category: string;
  skills: { name: string }[];
}

export interface BlogPost {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  tags: string[];
  readingTime: number;
  publishedAt: string; // ISO
  updatedAt?: string; // ISO; falls back to publishedAt
  author: string;
  project?: string; // slug of the portfolio case study this post is about
}

export type LeadStatus = "New" | "Contacted" | "Qualified" | "Closed";

export interface Lead {
  id: string;
  name: string;
  email: string;
  company?: string;
  budget: string;
  service: string;
  message: string;
  status: LeadStatus;
  createdAt: string;
}
