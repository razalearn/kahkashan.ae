import type { Metadata } from "next";
import { CostCalculatorClient } from "@/app/components/cost-calculator-client";
import { JsonLd } from "@/app/components/json-ld";
import { SiteFooter } from "@/app/components/site-footer";
import { SiteHeader } from "@/app/components/site-header";
import { pageMetadata } from "@/lib/seo";
import { siteUrl } from "@/lib/site-contact";

export const metadata: Metadata = pageMetadata({
  title: "Dubai Business Setup Cost Calculator & Roadmap | Kahkashan",
  description:
    "Estimate your Dubai Mainland or UAE Free Zone company formation scope, visa quota, and government approvals in 20 seconds and request an itemized quote.",
  path: "/cost-calculator",
  keywords: [
    "Dubai business setup cost calculator",
    "company formation cost Dubai",
    "Dubai mainland vs free zone calculator",
    "trade license cost Dubai",
  ],
});

export default function CostCalculatorPage() {
  const url = `${siteUrl}/cost-calculator`;

  return (
    <div className="relative min-h-screen bg-background text-foreground font-sans selection:bg-cosmic-gold selection:text-deep-space-navy">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Dubai Business Setup Scope & Cost Estimator",
          url,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Any",
          provider: { "@id": `${siteUrl}/#localbusiness` },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
            { "@type": "ListItem", position: 2, name: "Cost Calculator", item: url },
          ],
        }}
      />

      <SiteHeader />

      <main className="relative z-10 pt-28 md:pt-32 pb-24 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <header className="max-w-3xl mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold mb-3">
            Interactive Setup Planner
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground mb-4">
            Dubai Business Setup Cost &amp; Scope Estimator
          </h1>
          <p className="text-base sm:text-lg text-foreground/70 leading-relaxed">
            Select your jurisdiction, activity, visa quota, and workspace preference to see required UAE approvals and receive an accurate itemized quote from our Karama, Dubai team.
          </p>
        </header>

        <CostCalculatorClient />
      </main>

      <SiteFooter />
    </div>
  );
}
