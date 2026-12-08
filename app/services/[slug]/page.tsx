import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePageView } from "@/app/components/service-page-view";
import { JsonLd } from "@/app/components/json-ld";
import { getServicePage, servicePages, type ServiceSlug } from "@/lib/service-pages";
import { pageMetadata } from "@/lib/seo";
import { siteUrl } from "@/lib/site-contact";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return Object.keys(servicePages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getServicePage(slug);

  if (!page) {
    return {};
  }

  return pageMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: `/services/${page.slug}`,
    image: page.heroImage,
  });
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const page = getServicePage(slug);

  if (!page) {
    notFound();
  }

  const serviceUrl = `${siteUrl}/services/${page.slug}`;
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.title,
    description: page.metaDescription,
    url: serviceUrl,
    serviceType: page.eyebrow,
    areaServed: {
      "@type": "City",
      name: "Dubai",
    },
    provider: {
      "@id": `${siteUrl}/#localbusiness`,
    },
  };

  const faqJsonLd =
    page.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: page.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.a,
            },
          })),
        }
      : null;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: page.eyebrow, item: serviceUrl },
    ],
  };

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      {faqJsonLd ? <JsonLd data={faqJsonLd} /> : null}
      <ServicePageView page={page} />
    </>
  );
}

export type { ServiceSlug };
