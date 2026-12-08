"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { RichServicePageContent } from "@/lib/rich-service-content";
import { HeroFadeUp, HeroFadeUpActions } from "./hero-text-reveal";
import { SiteFooter } from "./site-footer";
import { SiteHeader, useHeaderOffset } from "./site-header";

type RichServicePageViewProps = {
  page: RichServicePageContent;
};

export function RichServicePageView({ page }: RichServicePageViewProps) {
  const headerOffset = useHeaderOffset();

  return (
    <div className="relative min-h-screen bg-background text-foreground font-sans selection:bg-cosmic-gold selection:text-deep-space-navy">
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
              <HeroFadeUp as="p" delay={0.2} className="text-base sm:text-lg text-foreground/80 leading-relaxed mb-4">
                {page.subtitle}
              </HeroFadeUp>
              <HeroFadeUp as="p" delay={0.25} className="text-sm text-foreground/65 leading-relaxed mb-8">
                {page.intro[0]}
              </HeroFadeUp>
              <HeroFadeUpActions delay={0.35} className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/#contact"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-brand-gold hover:bg-brand-violet-light text-black font-bold rounded-lg transition-all"
                >
                  Contact Us Today <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/support"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-foreground/5 border border-foreground/10 hover:bg-foreground/10 text-foreground font-semibold rounded-lg transition-all"
                >
                  Submit an Inquiry
                </Link>
              </HeroFadeUpActions>
            </div>
            <div className="relative w-full overflow-hidden rounded-2xl border border-brand-gold/25 shadow-2xl shadow-brand-gold/10">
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

        {page.intro.length > 1 && (
          <section className="py-16 bg-section-muted border-y border-foreground/10">
            <div className="max-w-3xl mx-auto px-6 space-y-4 text-center">
              {page.intro.slice(1).map((paragraph) => (
                <p key={paragraph} className="text-foreground/70 leading-relaxed">{paragraph}</p>
              ))}
            </div>
          </section>
        )}

        {page.sections.map((section, index) => (
          <section
            key={section.id}
            id={section.id}
            className={`py-16 ${index % 2 === 1 ? "bg-section-muted border-y border-foreground/10" : ""}`}
          >
            <div className="max-w-7xl mx-auto px-6 sm:px-10 text-center">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight mb-4">
                {section.title}
              </h2>
              {section.intro && (
                <p className="text-foreground/65 leading-relaxed mb-8 max-w-3xl mx-auto">{section.intro}</p>
              )}

              {section.groups && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto text-left">
                  {section.groups.map((group) => (
                    <div key={group.title} className="glass-card glass-card-hover gold-border-card rounded-xl p-6 border border-brand-gold/15 h-full">
                      <h3 className="text-base font-bold text-brand-gold mb-4 text-center">{group.title}</h3>
                      <ul className="space-y-2.5">
                        {group.items.map((item) => (
                          <li key={item} className="flex gap-2.5 text-sm text-foreground/75 leading-relaxed">
                            <span className="text-brand-gold shrink-0 mt-0.5">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {section.items && (
                <div className="glass-card glass-card-hover gold-border-card rounded-xl p-6 sm:p-8 border border-brand-gold/15 max-w-4xl mx-auto text-left">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-gold/80 mb-4 text-center">
                    Services include
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-3xl mx-auto">
                    {section.items.map((item) => (
                      <li key={item} className="flex gap-2.5 text-sm text-foreground/75 leading-relaxed">
                        <Check className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        ))}

        <section className="py-20 bg-section-muted border-y border-foreground/10">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight mb-8 text-center">
              Why Choose Kahkashan?
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
              {page.whyChoose.map((item) => (
                <li
                  key={item}
                  className="glass-card glass-card-hover gold-border-card rounded-xl p-5 border border-brand-gold/15 flex gap-3 items-start"
                >
                  <Check className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                  <span className="text-sm text-foreground/80">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {page.process && page.process.length > 0 && (
          <section className="py-20 max-w-7xl mx-auto px-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight mb-10 text-center">
              Our Process
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
              {page.process.map((step, index) => (
                <div key={step.title} className="glass-card glass-card-hover gold-border-card rounded-xl p-6 border border-brand-gold/15">
                  <span className="text-2xl font-extrabold text-gradient-gold">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-base font-bold text-foreground mt-3 mb-2">{step.title}</h3>
                  <p className="text-sm text-foreground/60 leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="py-20 max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight mb-6">Our Commitment</h2>
          <p className="text-foreground/65 leading-relaxed mb-4">{page.commitment}</p>
          <p className="text-brand-gold/90 font-medium italic mb-10">{page.closingCta}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-brand-gold hover:bg-brand-violet-light text-black font-bold rounded-lg transition-all"
            >
              Get Started <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/support"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-foreground/5 border border-foreground/10 hover:bg-foreground/10 text-foreground font-semibold rounded-lg transition-all"
            >
              Submit an Inquiry
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
