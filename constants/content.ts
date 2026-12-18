import { Gem, Eye, Scaling, Gauge } from "lucide-react";
import type {
  Stat,
  Tech,
  Value,
  SkillGroup,
} from "@/types";

/** Every figure here is checkable against the live products in the portfolio. */
export const stats: Stat[] = [
  { label: "Years of experience", value: 10, suffix: "+" },
  { label: "Live products in the portfolio", value: 7 },
  { label: "Free tools on toolsgun", value: 376 },
  { label: "Animations on Velements", value: 1635 },
];

/** Technologies listed in the home page tool box. */
export const techStack: Tech[] = [
  { name: "React" },
  { name: "Next.js" },
  { name: "TypeScript" },
  { name: "Node.js" },
  { name: "MongoDB" },
  { name: "PostgreSQL" },
  { name: "Firebase" },
  { name: "Amazon AWS" },
  { name: "Docker" },
  { name: "Linux" },
  { name: "Nginx" },
  { name: "Cloudflare" },
  { name: "DigitalOcean" },
  { name: "Netlify" },
  { name: "Tailwind CSS" },
  { name: "Python" },
  { name: "GraphQL" },
];

export const values: Value[] = [
  {
    title: "Quality",
    description:
      "Clean, tested, maintainable code. I build things the way I'd want to inherit them.",
    icon: Gem,
  },
  {
    title: "Transparency",
    description:
      "Clear communication, honest timelines, no surprises. You always know where things stand.",
    icon: Eye,
  },
  {
    title: "Scalability",
    description:
      "Architecture that grows with you — from your first user to your millionth.",
    icon: Scaling,
  },
  {
    title: "Performance",
    description:
      "Fast by default. Every millisecond matters for experience and conversion.",
    icon: Gauge,
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend",
    skills: [
      { name: "React / Next.js" },
      { name: "TypeScript" },
      { name: "Tailwind / CSS" },
      { name: "React Native / Expo" },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js / Express" },
      { name: "PostgreSQL / MongoDB" },
      { name: "Prisma" },
      { name: "Django / Spring Boot" },
      { name: "REST / GraphQL APIs" },
    ],
  },
  {
    category: "AI",
    skills: [
      { name: "AI Agents / RAG" },
      { name: "LLM Integration" },
      { name: "Tool-calling assistants" },
      { name: "OpenAI / Claude / Gemini APIs" },
    ],
  },
  {
    category: "DevOps & Cloud",
    skills: [
      { name: "Linux server administration (Ubuntu)" },
      { name: "Nginx reverse proxy and static hosting" },
      { name: "Docker" },
      { name: "CI/CD pipelines" },
      { name: "AWS" },
      { name: "DigitalOcean" },
      { name: "Cloudflare DNS, CDN and Tunnels" },
      { name: "Netlify deployments" },
      { name: "PostgreSQL operations and backups" },
      { name: "Firebase" },
    ],
  },
];

export const budgetOptions = [
  "< $5k",
  "$5k – $15k",
  "$15k – $50k",
  "$50k – $100k",
  "$100k+",
] as const;
