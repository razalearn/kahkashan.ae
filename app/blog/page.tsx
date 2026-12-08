import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Rss } from "lucide-react";
import { BlogIndexClient } from "@/app/components/blog-index-client";
import type { BlogPostSummary } from "@/app/components/blog-post-card";
import { AnimatedHeroContent } from "@/app/components/hero-text-reveal";
import { JsonLd } from "@/app/components/json-ld";
import { SiteFooter } from "@/app/components/site-footer";
import { SiteHeader } from "@/app/components/site-header";
import { getAllCategories, getAllPosts } from "@/lib/posts";
import { pageMetadata } from "@/lib/seo";
import { siteContact, siteUrl } from "@/lib/site-contact";
import { siteImages } from "@/lib/site-images";

export const metadata: Metadata = pageMetadata({
  title: "Dubai Business Setup, Visa & Legal Blog | Kahkashan Businessmen Services",
  description:
    "Guides on Dubai Mainland & Free Zone company formation, UAE Golden Visa, MOFA attestation, MOJ legal translation, and local PRO services from Karama, Dubai.",
  path: "/blog",
  keywords: [
    "Dubai business setup blog",
    "UAE Golden Visa guide",
    "MOFA attestation Dubai",
    "MOJ legal translation Dubai",
    "Karama PRO services",
    "Kahkashan Businessmen Services",
  ],
});

export default function BlogPage() {
  const posts = getAllPosts();
  const categories = getAllCategories();

  const summaries: BlogPostSummary[] = posts.map((post) => ({
    slug: post.slug,
    title: post.title,
    description: post.description,
    date: post.date,
    updated: post.updated,
    category: post.category,
    tags: post.tags,
    location: post.location,
    author: post.author,
    image: post.image,
    imageAlt: post.imageAlt,
    featured: post.featured,
    readingTimeMinutes: post.readingTimeMinutes,
  }));

  const blogJsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${siteUrl}/blog#blog`,
    url: `${siteUrl}/blog`,
    name: "Kahkashan Businessmen Services Blog & UAE Guides",
    description:
      "Practical guides on company formation, UAE visas, legal translation, notary, MOFA attestation, and government approvals in Dubai.",
    inLanguage: "en-AE",
    publisher: {
      "@id": `${siteUrl}/#organization`,
    },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      url: `${siteUrl}/blog/${post.slug}`,
      datePublished: post.date,
      dateModified: post.updated ?? post.date,
      author: {
        "@type": "Organization",
        name: post.author,
      },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${siteUrl}/blog`,
      },
    ],
  };

  return (
    <div className="relative min-h-screen bg-background text-foreground font-sans selection:bg-cosmic-gold selection:text-deep-space-navy">
      <JsonLd data={blogJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />

      <SiteHeader />

      <main className="relative z-10 pb-24">
        <section className="blog-hero relative overflow-hidden border-b border-foreground/10 pt-28 md:pt-32 flex flex-col items-center justify-center">
          <div className="blog-hero-bg" aria-hidden="true">
            <div className="blog-hero-photo">
              <Image
                src={siteImages.hero.src}
                alt=""
                fill
                priority
                sizes="100vw"
                className="blog-hero-photo-img"
              />
            </div>
            <div className="blog-hero-scrim" />
          </div>

          <AnimatedHeroContent
            wrapperClassName="relative z-10 w-full max-w-3xl mx-auto px-6 sm:px-10 lg:px-16 py-12 sm:py-16 text-center -translate-y-4 md:-translate-y-6"
            eyebrow="Insights & Local Guides"
            eyebrowClassName="text-xs font-bold text-brand-gold tracking-widest uppercase mb-3"
            title="UAE Business, Visa & Legal Guides"
            titleClassName="blog-hero-title text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4"
            description="Step-by-step checklists, regulatory updates, and local Dubai guidance on company formation, Golden Visas, MOFA attestation, and legal translation."
            descriptionClassName="blog-hero-desc text-base sm:text-lg leading-relaxed max-w-2xl mx-auto"
          />
        </section>

        <section className="py-16 md:py-20 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <BlogIndexClient posts={summaries} categories={categories} />
        </section>

        <section className="py-16 bg-section-muted border-y border-foreground/10">
          <div className="max-w-5xl mx-auto px-6 sm:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="space-y-2 max-w-xl">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Karama, Dubai Local Office
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                Need Hands-On Help in Dubai?
              </h2>
              <p className="text-sm sm:text-base text-foreground/65 leading-relaxed">
                Visit {siteContact.legalName} at {siteContact.shortAddress} ({siteContact.hours}) or request a fast consultation online.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/support"
                className="inline-flex items-center gap-2 rounded-lg bg-brand-gold hover:bg-brand-violet-light px-6 py-3 text-sm font-bold text-black transition-colors"
              >
                Book Consultation <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="/rss.xml"
                className="inline-flex items-center gap-2 rounded-lg border border-foreground/15 hover:border-brand-gold/50 px-4 py-3 text-sm font-semibold text-foreground/80 hover:text-brand-gold transition-colors"
              >
                <Rss className="w-4 h-4 text-brand-gold" aria-hidden="true" />
                RSS Feed
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
