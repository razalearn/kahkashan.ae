import type { Metadata } from "next";
import { JsonLd } from "@/app/components/json-ld";
import { NotaryAttestationPageView } from "@/app/components/notary-attestation-page-view";
import { notaryAttestationPage } from "@/lib/notary-attestation-content";
import { pageMetadata } from "@/lib/seo";
import { siteUrl } from "@/lib/site-contact";

export const metadata: Metadata = pageMetadata({
  title: notaryAttestationPage.metaTitle,
  description: notaryAttestationPage.metaDescription,
  path: `/services/${notaryAttestationPage.slug}`,
  image: notaryAttestationPage.heroImage,
});

export default function NotaryAttestationServicePage() {
  const serviceUrl = `${siteUrl}/services/${notaryAttestationPage.slug}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: notaryAttestationPage.title,
          description: notaryAttestationPage.metaDescription,
          url: serviceUrl,
          serviceType: notaryAttestationPage.eyebrow,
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
            { "@type": "ListItem", position: 2, name: notaryAttestationPage.eyebrow, item: serviceUrl },
          ],
        }}
      />
      <NotaryAttestationPageView />
    </>
  );
}
