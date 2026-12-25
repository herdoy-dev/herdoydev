import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AppPage } from "@/features/apps/app-page";
import { apps, getApp } from "@/constants/apps";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ app: string }> };

// Only the apps in the registry exist here; any other address is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return apps.map((a) => ({ app: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const app = getApp((await params).app);
  if (!app) return {};
  return pageMetadata({
    title: app.pageTitle,
    description: app.description,
    path: `/${app.slug}`,
    image: app.cover.src,
  });
}

export default async function Page({ params }: Props) {
  const app = getApp((await params).app);
  if (!app) notFound();
  return <AppPage app={app} />;
}
