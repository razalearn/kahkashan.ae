import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MembershipSection } from "@/app/components/membership-section";
import { AnimatedHeroContent } from "@/app/components/hero-text-reveal";
import { SiteFooter } from "@/app/components/site-footer";
import { SiteHeader } from "@/app/components/site-header";
import { membershipIntro } from "@/lib/site-membership";
import { siteImages } from "@/lib/site-images";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Kahkashan+ Membership | Kahkashan Businessmen Services",
  description:
    "Platinum, Gold, and Silver membership tiers for elite administrative support, PRO services, compliance management, and priority government submissions in the UAE.",
  path: "/membership",
});

export default function MembershipPage() {
  return (
    <div className="relative min-h-screen bg-background text-foreground font-sans selection:bg-cosmic-gold selection:text-deep-space-navy">
      <SiteHeader />

      <main className="relative z-10 pb-24">
        <section className="membership-hero relative overflow-hidden border-b border-foreground/10 pt-28 md:pt-32 flex flex-col items-center justify-center">
          <div className="membership-hero-bg" aria-hidden="true">
            <div className="membership-hero-photo">
              <Image
                src={siteImages.membership.hero.src}
                alt=""
                fill
                priority
                sizes="100vw"
                className="membership-hero-photo-img object-cover object-[center_40%]"
              />
            </div>
            <div className="membership-hero-scrim" />
          </div>

          <AnimatedHeroContent
            wrapperClassName="membership-hero-content relative z-10 w-full max-w-3xl mx-auto px-6 sm:px-10 lg:px-16 py-12 sm:py-16 text-center -translate-y-8 md:-translate-y-12"
            eyebrow={membershipIntro.eyebrow}
            eyebrowClassName="membership-hero-eyebrow text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold mb-3"
            title={membershipIntro.title}
            titleClassName="membership-hero-title text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4"
            description={membershipIntro.description}
            descriptionClassName="membership-hero-desc text-base sm:text-lg leading-relaxed max-w-2xl mx-auto"
          />
        </section>

        <MembershipSection showIntro={false} className="py-24 bg-section-muted border-b border-foreground/10" />

        <section className="py-16 max-w-3xl mx-auto px-6 text-center">
          <p className="text-foreground/60 text-sm leading-relaxed mb-8">
            Ready to join Kahkashan+? Speak with our team to find the tier that fits your business —
            from start-up support to enterprise-grade PRO outsourcing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/support"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-brand-gold hover:bg-brand-violet-light text-black font-bold rounded-lg transition-all"
            >
              Enquire About Membership <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/faq"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-foreground/5 border border-foreground/10 hover:bg-foreground/10 text-foreground font-semibold rounded-lg transition-all"
            >
              Membership FAQs
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
