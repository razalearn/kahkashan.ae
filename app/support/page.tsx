import type { Metadata } from "next";
import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { SiteFooter } from "@/app/components/site-footer";
import { AnimatedHeroContent } from "@/app/components/hero-text-reveal";
import { SupportInfoCtaSection } from "@/app/components/support-info-cta-section";
import { SiteHeader } from "@/app/components/site-header";
import { LINKS } from "@/lib/links";
import { siteContact } from "@/lib/site-contact";
import { siteImages } from "@/lib/site-images";
import { supportIntro } from "@/lib/site-support";
import { pageMetadata } from "@/lib/seo";
import SupportForm from "./SupportForm";
import { SupportPageShell } from "./support-page-shell";

export const metadata: Metadata = pageMetadata({
  title: "Support | Kahkashan Businessmen Services",
  description:
    "Submit an inquiry and get assistance from the Kahkashan team for corporate services, visas, translation, notary, and compliance in the UAE.",
  path: "/support",
});

export default function SupportPage() {
  return (
    <SupportPageShell>
      <SiteHeader />

      <main id="main" className="support-page relative z-10">
        <section className="support-hero relative overflow-hidden border-b border-foreground/10 pt-28 md:pt-32 flex flex-col items-center justify-center">
          <div className="support-hero-bg" aria-hidden="true">
            <div className="support-hero-photo">
              <Image
                src={siteImages.support.hero.src}
                alt=""
                fill
                priority
                sizes="100vw"
                className="support-hero-photo-img object-cover object-[center_45%]"
              />
            </div>
            <div className="support-hero-scrim" />
          </div>

          <AnimatedHeroContent
            wrapperClassName="support-hero-content relative z-10 w-full max-w-3xl mx-auto px-6 sm:px-10 lg:px-16 py-12 sm:py-16 text-center -translate-y-8 md:-translate-y-12"
            eyebrow={supportIntro.eyebrow}
            eyebrowClassName="support-hero-eyebrow text-xs font-bold text-brand-gold tracking-widest uppercase mb-3"
            title={supportIntro.title}
            titleClassName="support-hero-title text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4"
            description={supportIntro.description}
            descriptionClassName="support-hero-desc text-base sm:text-lg leading-relaxed max-w-2xl mx-auto"
          />
        </section>

        <section className="support-page-body bg-section-muted">
          <div className="support-form-section">
            <div className="support-form-inner">
              <div className="support-form-text">
                <h2>{supportIntro.formTitle}</h2>
                <SupportForm />
              </div>
              <ScrollReveal className="support-form-img">
                <div className="support-form-img-frame">
                  <Image
                    src={siteImages.support.form.src}
                    alt={siteImages.support.form.alt}
                    width={800}
                    height={1200}
                    sizes="(max-width: 1024px) min(100vw, 22rem), 22rem"
                    className="support-form-image"
                  />
                </div>
              </ScrollReveal>
            </div>
          </div>

          <div className="max-w-5xl mx-auto px-6 sm:px-10 pb-16">
            <div className="glass-card rounded-2xl border border-brand-gold/25 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">
                    Visit Our Dubai Office
                  </p>
                  <h2 className="text-2xl font-extrabold text-foreground tracking-tight">
                    Karama, Dubai Location
                  </h2>
                  <p className="text-sm text-foreground/70 leading-relaxed">
                    {siteContact.address}
                  </p>
                  <p className="text-xs text-foreground/60">{siteContact.hours}</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={siteContact.mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-lg bg-brand-gold hover:bg-brand-violet-light px-4 py-2.5 text-xs font-bold text-black transition-colors"
                  >
                    Open in Google Maps
                  </a>
                  <a
                    href={siteContact.mobileHref}
                    className="inline-flex items-center justify-center rounded-lg border border-brand-gold/30 hover:border-brand-gold px-4 py-2.5 text-xs font-semibold text-foreground hover:text-brand-gold transition-colors"
                  >
                    Call {siteContact.mobile}
                  </a>
                </div>
              </div>
              <div className="lg:col-span-7 min-h-[280px] border-t lg:border-t-0 lg:border-l border-foreground/10">
                <iframe
                  title="Kahkashan Businessmen Services L.L.C — Karama, Dubai Map"
                  src={siteContact.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full min-h-[280px] border-0"
                />
              </div>
            </div>
          </div>

          <SupportInfoCtaSection
            className="support-info-cta-embedded"
            title="Client Support"
            description="For service-related queries, document handling, compliance, and general support across the UAE and GCC, submit an inquiry and our team will respond within one business day."
            buttons={[
              { label: "Explore Services", href: LINKS.platforms, variant: "gold" },
              {
                label: "WhatsApp",
                href: `${siteContact.whatsappHref}?text=${encodeURIComponent("Hello Kahkashan, I'd like to inquire about your services.")}`,
                variant: "outline-gold",
                external: true,
              },
            ]}
          />
        </section>
      </main>

      <SiteFooter />
    </SupportPageShell>
  );
}
