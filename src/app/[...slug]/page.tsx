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

  const pediatricianHomeJsonLd = route.path === "/uslugi-i-ceny/vyzov-pediatra-na-dom/" ? {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": new URL(route.path, SITE_URL).toString() + "#service",
        name: "Вызов педиатра на дом в Томске",
        serviceType: "Осмотр и консультация детского врача на дому",
        description: "Выезд педиатра к ребёнку на дом по предварительному согласованию адреса, времени и стоимости.",
        url: new URL(route.path, SITE_URL).toString(),
        areaServed: { "@type": "City", name: "Томск" },
        provider: { "@id": new URL("/#medical-business", SITE_URL).toString() }
      },
      {
        "@type": "FAQPage",
        "@id": new URL(route.path, SITE_URL).toString() + "#faq",
        mainEntity: [
          { "@type": "Question", name: "Можно ли выбрать удобное время приезда?", acceptedAnswer: { "@type": "Answer", text: "Сообщите администратору желаемый интервал. Он проверит расписание и предложит доступное время. Визит считается согласованным после подтверждения." } },
          { "@type": "Question", name: "Как быстро приедет врач?", acceptedAnswer: { "@type": "Answer", text: "Время зависит от расписания педиатров, адреса и текущей загруженности. Администратор сообщит ближайшее доступное время при оформлении заявки." } },
          { "@type": "Question", name: "Выезжает ли педиатр за пределы Томска?", acceptedAnswer: { "@type": "Answer", text: "Возможен выезд в пригородные и отдалённые районы по предварительному согласованию. Возможность поездки и стоимость уточняются по точному адресу." } },
          { "@type": "Question", name: "Что входит в стоимость вызова?", acceptedAnswer: { "@type": "Answer", text: "Стоимость выезда зависит от территории обслуживания. Объём осмотра и рекомендации определяет врач с учётом состояния ребёнка. Дополнительные услуги, если они потребуются, следует согласовать отдельно." } },
          { "@type": "Question", name: "Что подготовить к приезду врача?", acceptedAnswer: { "@type": "Answer", text: "Подготовьте медицинскую карту, выписки, результаты обследований и список препаратов, которые принимает ребёнок. Полезно записать, когда начались симптомы и как они менялись." } },
          { "@type": "Question", name: "Можно ли вызвать на дом другого детского специалиста?", acceptedAnswer: { "@type": "Answer", text: "Возможность выезда профильного врача уточняйте у администратора." } },
          { "@type": "Question", name: "Можно ли вызвать педиатра для планового осмотра?", acceptedAnswer: { "@type": "Answer", text: "При наличии свободного времени можно согласовать плановый осмотр, консультацию по развитию, питанию и профилактике." } },
          { "@type": "Question", name: "Что делать, если ребёнку резко стало хуже?", acceptedAnswer: { "@type": "Answer", text: "При затруднённом дыхании, потере сознания, судорогах, сильном кровотечении или другой непосредственной угрозе жизни немедленно звоните 103 или 112. Не ждите приезда врача по плановой заявке." } }
        ]
      }
    ]
  } : null;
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
      {pediatricianHomeJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(pediatricianHomeJsonLd).replace(/</g, "\\u003c") }}
        />
      )}
      <Breadcrumbs items={breadcrumbItems} />
      <PageContent route={route} />
    </div>
  );
}
