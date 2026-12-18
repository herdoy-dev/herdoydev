import {
  Code2,
  Smartphone,
  Bot,
  Plug,
  ShoppingCart,
  Server,
  type LucideIcon,
} from "lucide-react";
import type { Service } from "@/types";

export const services: Service[] = [
  {
    slug: "web-development",
    title: "Custom Web Development",
    tagline: "Scalable products, engineered to last",
    description:
      "From SaaS platforms to internal dashboards, I architect performant, maintainable web applications that scale with your business.",
    icon: Code2,
    features: ["SaaS", "CRM", "ERP", "Dashboards", "Marketplaces", "Enterprise Systems"],
  },
  {
    slug: "mobile-development",
    title: "Mobile App Development",
    tagline: "Native-grade apps, cross-platform speed",
    description:
      "Fast mobile apps for iOS and Android, built once and shipped to both with React Native or Flutter.",
    icon: Smartphone,
    features: ["iOS", "Android", "React Native", "Flutter", "Cross Platform"],
  },
  {
    slug: "ai-agents",
    title: "AI Agent Development",
    tagline: "Autonomous systems that do real work",
    description:
      "Custom AI agents and automation that plug into your stack: support, sales, internal operations and knowledge retrieval.",
    icon: Bot,
    features: [
      "Customer Support Agents",
      "Sales Agents",
      "Automation Agents",
      "Internal AI Systems",
      "Knowledge Base Agents",
    ],
  },
  {
    slug: "api-development",
    title: "API Development",
    tagline: "The connective tissue of your product",
    description:
      "Well-documented REST APIs and third-party integrations, including payments, designed for reliability and growth.",
    icon: Plug,
    features: ["REST APIs", "Third Party Integrations", "Payment Systems"],
  },
  {
    slug: "devops",
    title: "DevOps & Cloud Deployment",
    tagline: "From a repository to a running, monitored service",
    description:
      "I set up the servers, pipelines and networking a product runs on: Linux hosts, Nginx, Docker, CI/CD, DNS and CDN, on AWS, DigitalOcean, Cloudflare or Netlify.",
    icon: Server,
    features: [
      "Linux Servers",
      "Nginx",
      "Docker",
      "CI/CD Pipelines",
      "AWS / DigitalOcean",
      "Cloudflare DNS & Tunnels",
    ],
  },
  {
    slug: "ecommerce",
    title: "E-commerce Solutions",
    tagline: "Stores that convert and scale",
    description:
      "Storefronts on Shopify, WooCommerce or a fully custom build, optimised for performance, SEO and revenue.",
    icon: ShoppingCart,
    features: ["Shopify", "WooCommerce", "Custom Stores"],
  },
];

export const serviceIcons: Record<string, LucideIcon> = Object.fromEntries(
  services.map((s) => [s.slug, s.icon])
);

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
