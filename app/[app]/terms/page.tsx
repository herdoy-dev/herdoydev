import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AppLegalPage } from "@/features/apps/app-legal-page";
import { apps, getApp } from "@/constants/apps";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ app: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return apps.map((a) => ({ app: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const app = getApp((await params).app);
  if (!app) return {};
  return pageMetadata({
    title: `${app.name} Terms of Use`,
    description: app.terms.description,
    path: `/${app.slug}/terms`,
  });
}

export default async function Page({ params }: Props) {
  const app = getApp((await params).app);
  if (!app) notFound();
  return <AppLegalPage app={app} title="Terms of Use" path={`/${app.slug}/terms`} doc={app.terms} />;
}
