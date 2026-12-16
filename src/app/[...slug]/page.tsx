import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageContent } from "@/components/page-content";
import { getBreadcrumbs, getRouteBySlug, getStaticRouteParams } from "@/routing";
import { createPageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/config/site";

type PageProps = { params: Promise<{ slug: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getStaticRouteParams();
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const route = getRouteBySlug(slug);
  return route ? createPageMetadata(route) : {};
}

export default async function InnerPage({ params }: PageProps) {
  const { slug } = await params;
  const route = getRouteBySlug(slug);
  if (!route) notFound();

  const breadcrumbItems = getBreadcrumbs(route);
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Главная",
        item: new URL("/", SITE_URL).toString(),
      },
      ...breadcrumbItems.map((item, index) => ({
        "@type": "ListItem",
        position: index + 2,
        name: item.label,
        ...(item.href ? { item: new URL(item.href, SITE_URL).toString() } : {}),
      })),
    ],
  };

  return (
    <div className="container inner-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c") }}
      />
      <Breadcrumbs items={breadcrumbItems} />
      <PageContent route={route} />
    </div>
  );
}
