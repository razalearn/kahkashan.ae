import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SuccessStoriesSection } from "@/app/components/success-stories-section";
import { AnimatedHeroContent } from "@/app/components/hero-text-reveal";
import { SiteFooter } from "@/app/components/site-footer";
import { SiteHeader } from "@/app/components/site-header";
import { successStoriesIntro } from "@/lib/site-success-stories";
import { siteImages } from "@/lib/site-images";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Success Stories | Kahkashan Businessmen Services",
  description:
    "Client success stories from entrepreneurs and enterprises who built, grew, and thrived in the UAE with Kahkashan corporate services, visas, and compliance support.",
  path: "/success-stories",
});

export default function SuccessStoriesPage() {
  return (
    <div className="relative min-h-screen bg-background text-foreground font-sans selection:bg-cosmic-gold selection:text-deep-space-navy">
      <SiteHeader />

      <main className="relative z-10 pb-24">
        <section className="success-stories-hero relative overflow-hidden border-b border-foreground/10 pt-28 md:pt-32 flex flex-col items-center justify-center">
          <div className="success-stories-hero-bg" aria-hidden="true">
            <div className="success-stories-hero-photo">
              <Image
                src={siteImages.successStories.hero.src}
                alt=""
                fill
                priority
                sizes="100vw"
                className="success-stories-hero-photo-img object-cover object-center"
              />
            </div>
            <div className="success-stories-hero-scrim" />
          </div>

          <AnimatedHeroContent
            wrapperClassName="success-stories-hero-content relative z-10 w-full max-w-3xl mx-auto px-6 sm:px-10 lg:px-16 py-16 sm:py-20 md:py-24 text-center -translate-y-8 md:-translate-y-12"
            eyebrow={successStoriesIntro.eyebrow}
            eyebrowClassName="success-stories-hero-eyebrow text-xs font-bold text-brand-orange tracking-widest uppercase mb-3"
            title={successStoriesIntro.title}
            titleClassName="success-stories-hero-title text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4"
            description={successStoriesIntro.description}
            descriptionClassName="success-stories-hero-desc text-base sm:text-lg leading-relaxed max-w-2xl mx-auto"
          />
        </section>

        <SuccessStoriesSection showIntro={false} className="py-24 bg-section-muted border-b border-foreground/10" />

        <section className="py-16 max-w-3xl mx-auto px-6 text-center">
          <p className="text-foreground/60 text-sm leading-relaxed mb-8">
            Ready to write your own success story? Our team supports business setup, visas, compliance, and ongoing
            operations across the UAE.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/support"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-brand-gold hover:bg-brand-violet-light text-black font-bold rounded-lg transition-all"
            >
              Start Your Journey <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/#services"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-foreground/5 border border-foreground/10 hover:bg-foreground/10 text-foreground font-semibold rounded-lg transition-all"
            >
              Explore Services
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
