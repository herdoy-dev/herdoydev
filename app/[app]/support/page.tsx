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
    title: `${app.name} Support`,
    description: app.support.description,
    path: `/${app.slug}/support`,
  });
}

export default async function Page({ params }: Props) {
  const app = getApp((await params).app);
  if (!app) notFound();
  return <AppLegalPage app={app} title="Support" path={`/${app.slug}/support`} doc={app.support} />;
}
