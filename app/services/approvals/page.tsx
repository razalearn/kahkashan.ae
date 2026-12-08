import type { Metadata } from "next";
import { JsonLd } from "@/app/components/json-ld";
import { RichServicePageView } from "@/app/components/rich-service-page-view";
import { governmentApprovalsPage } from "@/lib/government-approvals-content";
import { pageMetadata } from "@/lib/seo";
import { siteUrl } from "@/lib/site-contact";

export const metadata: Metadata = pageMetadata({
  title: governmentApprovalsPage.metaTitle,
  description: governmentApprovalsPage.metaDescription,
  path: `/services/${governmentApprovalsPage.slug}`,
  image: governmentApprovalsPage.heroImage,
});

export default function GovernmentApprovalsServicePage() {
  const serviceUrl = `${siteUrl}/services/${governmentApprovalsPage.slug}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: governmentApprovalsPage.title,
          description: governmentApprovalsPage.metaDescription,
          url: serviceUrl,
          serviceType: governmentApprovalsPage.eyebrow,
          areaServed: { "@type": "Country", name: "United Arab Emirates" },
          provider: { "@id": `${siteUrl}/#localbusiness` },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
            { "@type": "ListItem", position: 2, name: governmentApprovalsPage.eyebrow, item: serviceUrl },
          ],
        }}
      />
      <RichServicePageView page={governmentApprovalsPage} />
    </>
  );
}
