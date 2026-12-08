import type { Metadata } from "next";
import { JsonLd } from "@/app/components/json-ld";
import { RichServicePageView } from "@/app/components/rich-service-page-view";
import { pageMetadata } from "@/lib/seo";
import { siteUrl } from "@/lib/site-contact";
import { visaProServicesPage } from "@/lib/visa-pro-services-content";

export const metadata: Metadata = pageMetadata({
  title: visaProServicesPage.metaTitle,
  description: visaProServicesPage.metaDescription,
  path: `/services/${visaProServicesPage.slug}`,
  image: visaProServicesPage.heroImage,
});

export default function VisaProServicesPage() {
  const serviceUrl = `${siteUrl}/services/${visaProServicesPage.slug}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: visaProServicesPage.title,
          description: visaProServicesPage.metaDescription,
          url: serviceUrl,
          serviceType: visaProServicesPage.eyebrow,
          areaServed: { "@type": "City", name: "Dubai" },
          provider: { "@id": `${siteUrl}/#localbusiness` },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
            { "@type": "ListItem", position: 2, name: visaProServicesPage.eyebrow, item: serviceUrl },
          ],
        }}
      />
      <RichServicePageView page={visaProServicesPage} />
    </>
  );
}
