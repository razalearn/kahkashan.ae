import type { Metadata } from "next";
import Image from "next/image";
import { FaqSection } from "@/app/components/faq-section";
import { AnimatedHeroContent } from "@/app/components/hero-text-reveal";
import { SiteFooter } from "@/app/components/site-footer";
import { SupportInfoCtaSection } from "@/app/components/support-info-cta-section";
import { SiteHeader } from "@/app/components/site-header";
import { siteFaqIntro, siteFaqs } from "@/lib/site-faqs";
import { siteImages } from "@/lib/site-images";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "FAQs | Kahkashan Businessmen Services",
  description:
    "Frequently asked questions about UAE business setup, Golden Visa, Kahkashan+ membership, attestation, notary, and corporate services in Dubai.",
  path: "/faq",
});

export default function FaqPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: siteFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  return (
    <div className="relative min-h-screen bg-background text-foreground font-sans selection:bg-cosmic-gold selection:text-deep-space-navy">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <SiteHeader />

      <main className="relative z-10">
        <section className="faq-hero relative overflow-hidden border-b border-foreground/10 pt-28 md:pt-32 flex flex-col items-center justify-center">
          <div className="faq-hero-bg" aria-hidden="true">
            <div className="faq-hero-photo">
              <Image
                src={siteImages.faq.hero.src}
                alt=""
                fill
                priority
                sizes="100vw"
                className="faq-hero-photo-img object-cover object-[center_68%]"
              />
            </div>
            <div className="faq-hero-scrim" />
          </div>

          <AnimatedHeroContent
            wrapperClassName="faq-hero-content relative z-10 w-full max-w-3xl mx-auto px-6 sm:px-10 lg:px-16 py-12 sm:py-16 text-center -translate-y-8 md:-translate-y-12"
            eyebrow={siteFaqIntro.eyebrow}
            eyebrowClassName="faq-hero-eyebrow text-xs font-bold text-brand-gold tracking-widest uppercase mb-3"
            title={siteFaqIntro.title}
            titleClassName="faq-hero-title text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4"
            description={siteFaqIntro.description}
            descriptionClassName="faq-hero-desc text-base sm:text-lg leading-relaxed max-w-2xl mx-auto"
          />
        </section>

        <section className="support-page-body bg-section-muted">
          <div className="py-16 md:py-24">
            <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
              <FaqSection faqs={siteFaqs} showIntro={false} />
            </div>
          </div>

          <SupportInfoCtaSection
            className="support-info-cta-embedded"
            title="Still Have Questions?"
            description="Our team is ready to help with business setup, visas, documentation, and compliance across the UAE."
            buttons={[
              { label: "Submit an Inquiry", href: "/support", variant: "gold" },
              { label: "Contact Us", href: "/#contact", variant: "outline-gold" },
            ]}
          />
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
