"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { ServicePageContent } from "@/lib/service-pages";
import { siteContact } from "@/lib/site-contact";
import { HeroFadeUp, HeroFadeUpActions } from "./hero-text-reveal";
import { SiteFooter } from "./site-footer";
import { SiteHeader, useHeaderOffset } from "./site-header";

type ServicePageViewProps = {
  page: ServicePageContent;
};

export function ServicePageView({ page }: ServicePageViewProps) {
  const headerOffset = useHeaderOffset();

  return (
    <div className="relative min-h-screen bg-background text-foreground font-sans selection:bg-cosmic-gold selection:text-deep-space-navy">
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-brand-violet/10 blur-[150px] animate-pulse-slow dark:hidden" />
      </div>

      <SiteHeader />

      <main className={`relative z-10 ${headerOffset} pb-24`}>
        <section className="service-hero max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex flex-col justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <HeroFadeUp as="p" delay={0} className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold mb-3">
                {page.eyebrow}
              </HeroFadeUp>
              <HeroFadeUp
                as="h1"
                delay={0.1}
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12] mb-5 text-gradient-gold"
              >
                {page.title}
              </HeroFadeUp>
              <HeroFadeUp as="p" delay={0.2} className="text-base sm:text-lg text-foreground/80 leading-relaxed mb-8">
                {page.subtitle}
              </HeroFadeUp>
              <HeroFadeUpActions className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/#contact"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-brand-gold hover:bg-brand-violet-light text-black font-bold rounded-lg transition-all"
                >
                  Request a Consultation <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/support"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-foreground/5 border border-foreground/10 hover:bg-foreground/10 text-foreground font-semibold rounded-lg transition-all"
                >
                  Submit an Inquiry
                </Link>
              </HeroFadeUpActions>
            </div>
            <div className="relative w-full overflow-hidden rounded-2xl border border-brand-gold/25 shadow-2xl shadow-brand-gold/10 lg:sticky lg:top-32">
              <Image
                src={page.heroImage}
                alt={page.heroImageAlt}
                width={1200}
                height={900}
                priority
                sizes="(max-width: 1024px) 100vw, 560px"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-space-navy/60 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>
        </section>

        <section className="py-20 bg-section-muted border-y border-foreground/10">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold mb-3">Overview</p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight mb-5">How We Help</h2>
              <p className="text-foreground/65 leading-relaxed">{page.overview}</p>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {page.highlights.map((item) => (
                <li key={item} className="glass-card glass-card-hover gold-border-card rounded-xl p-5 border border-brand-gold/15 flex gap-3 items-start">
                  <Check className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                  <span className="text-sm text-foreground/80">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-20 max-w-7xl mx-auto px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold mb-3">What We Offer</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight mb-10">Service Scope</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {page.offerings.map((item) => (
              <div key={item.title} className="glass-card glass-card-hover gold-border-card rounded-xl p-6 border border-brand-gold/15">
                <h3 className="text-lg font-bold text-brand-gold mb-3">{item.title}</h3>
                <p className="text-sm text-foreground/65 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-20 bg-section-muted border-y border-foreground/10">
          <div className="max-w-7xl mx-auto px-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold mb-3">Our Process</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight mb-10">Simple, Transparent Steps</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {page.process.map((step) => (
                <div key={step.step} className="glass-card glass-card-hover gold-border-card rounded-xl p-6 border border-brand-gold/15">
                  <span className="text-2xl font-extrabold text-gradient-gold">{step.step}</span>
                  <h3 className="text-base font-bold text-foreground mt-3 mb-2">{step.title}</h3>
                  <p className="text-sm text-foreground/60 leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground mb-4">Ready to get started?</h2>
          <p className="text-foreground/60 mb-8">{siteContact.slogan} Contact our Dubai team today.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/#contact" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-brand-gold hover:bg-brand-violet-light text-black font-bold rounded-lg transition-all">
              Contact Us <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/faq" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-foreground/5 border border-foreground/10 hover:bg-foreground/10 text-foreground font-semibold rounded-lg transition-all">
              View FAQs
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
