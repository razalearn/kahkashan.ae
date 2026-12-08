import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  HelpCircle,
  ListChecks,
  MapPin,
  Phone,
  User,
} from "lucide-react";
import { BlogPostCard, type BlogPostSummary } from "@/app/components/blog-post-card";
import { JsonLd } from "@/app/components/json-ld";
import { SiteFooter } from "@/app/components/site-footer";
import { SiteHeader } from "@/app/components/site-header";
import { getAllPosts, getPostBySlug, getRelatedPosts, SERVICE_DIRECTORY } from "@/lib/posts";
import { formatPostDate } from "@/lib/post-utils";
import { pageMetadata } from "@/lib/seo";
import { siteContact, siteUrl } from "@/lib/site-contact";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {};
  }

  return pageMetadata({
    title: `${post.title} | Kahkashan Businessmen Services`,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: "article",
    image: post.image,
    imageAlt: post.imageAlt,
    omitOgImage: !post.image,
    keywords: [
      ...post.tags,
      post.category,
      post.location,
      "Kahkashan Businessmen Services",
    ],
    publishedTime: post.date,
    modifiedTime: post.updated ?? post.date,
    authors: [post.author],
    tags: post.tags,
    section: post.category,
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(post, 3);
  const relatedSummaries: BlogPostSummary[] = relatedPosts.map((item) => ({
    slug: item.slug,
    title: item.title,
    description: item.description,
    date: item.date,
    updated: item.updated,
    category: item.category,
    tags: item.tags,
    location: item.location,
    author: item.author,
    image: item.image,
    imageAlt: item.imageAlt,
    featured: item.featured,
    readingTimeMinutes: item.readingTimeMinutes,
  }));

  const relatedServiceItems = post.relatedServices
    .map((key) => SERVICE_DIRECTORY[key])
    .filter(Boolean);

  const canonicalUrl = `${siteUrl}/blog/${post.slug}`;
  const ogImageUrl = post.image
    ? post.image.startsWith("http")
      ? post.image
      : `${siteUrl}${post.image}`
    : `${siteUrl}/blog/${post.slug}/opengraph-image`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${canonicalUrl}#article`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    headline: post.title,
    description: post.description,
    image: [ogImageUrl],
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    wordCount: post.wordCount,
    articleSection: post.category,
    keywords: post.tags.join(", "),
    inLanguage: "en-AE",
    author: {
      "@type": "Organization",
      name: post.author,
      url: siteUrl,
    },
    publisher: {
      "@id": `${siteUrl}/#organization`,
    },
    contentLocation: {
      "@type": "Place",
      name: post.location,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Karama, Dubai",
        addressCountry: "AE",
      },
    },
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
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: canonicalUrl,
      },
    ],
  };

  const faqJsonLd =
    post.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.a,
            },
          })),
        }
      : null;

  return (
    <div className="relative min-h-screen bg-background text-foreground font-sans selection:bg-cosmic-gold selection:text-deep-space-navy">
      <JsonLd data={articleJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      {faqJsonLd ? <JsonLd data={faqJsonLd} /> : null}

      <SiteHeader />

      <main className="relative z-10 pt-28 md:pt-32 pb-24">
        <article className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-foreground/60">
            <Link href="/" className="hover:text-brand-gold transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/blog" className="hover:text-brand-gold transition-colors">
              Blog
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-brand-gold font-medium truncate max-w-[260px] sm:max-w-md">
              {post.title}
            </span>
          </nav>

          <header className="max-w-4xl mb-10">
            <div className="flex flex-wrap items-center gap-3 text-xs text-foreground/65 mb-4">
              <span className="inline-flex items-center rounded-md border border-brand-gold/30 bg-brand-gold/10 px-2.5 py-1 font-bold uppercase tracking-wider text-brand-gold">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-brand-gold" aria-hidden="true" />
                {post.location}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-brand-gold" aria-hidden="true" />
                Published <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              </span>
              {post.updated && post.updated !== post.date ? (
                <span className="inline-flex items-center gap-1 text-foreground/55">
                  · Updated <time dateTime={post.updated}>{formatPostDate(post.updated)}</time>
                </span>
              ) : null}
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-brand-gold" aria-hidden="true" />
                {post.readingTimeMinutes} min read
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.14] text-foreground mb-5">
              {post.title}
            </h1>

            <p className="text-base sm:text-lg text-foreground/75 leading-relaxed mb-6">
              {post.description}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-foreground/60">
              <span className="inline-flex items-center gap-1.5 font-medium text-foreground/80">
                <User className="w-3.5 h-3.5 text-brand-gold" aria-hidden="true" />
                {post.author}
              </span>
              {post.tags.length > 0 ? (
                <div className="flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[0.68rem] uppercase tracking-wider px-2 py-0.5 rounded border border-brand-gold/20 text-foreground/65"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>
          </header>

          {post.image ? (
            <div className="relative aspect-[16/9] max-h-[460px] w-full overflow-hidden rounded-2xl border border-brand-gold/25 mb-12">
              <Image
                src={post.image}
                alt={post.imageAlt}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1152px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent pointer-events-none" />
            </div>
          ) : null}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-8 min-w-0">
              {post.keyTakeaways.length > 0 ? (
                <aside
                  aria-label="Key takeaways"
                  className="glass-card rounded-2xl border border-brand-gold/30 p-6 sm:p-7 mb-10 bg-section-muted/60"
                >
                  <h2 className="text-sm font-extrabold uppercase tracking-[0.16em] text-brand-gold flex items-center gap-2 mb-4">
                    <ListChecks className="w-4 h-4" aria-hidden="true" />
                    Key Takeaways
                  </h2>
                  <ul className="space-y-2.5">
                    {post.keyTakeaways.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm sm:text-base text-foreground/85 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0 mt-1" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </aside>
              ) : null}

              <div
                className="blog-prose"
                dangerouslySetInnerHTML={{ __html: post.html }}
              />

              {post.faqs.length > 0 ? (
                <section aria-labelledby="post-faqs-heading" className="mt-14 pt-10 border-t border-foreground/10">
                  <h2
                    id="post-faqs-heading"
                    className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight mb-6 flex items-center gap-2.5"
                  >
                    <HelpCircle className="w-6 h-6 text-brand-gold shrink-0" aria-hidden="true" />
                    Frequently Asked Questions
                  </h2>
                  <div className="space-y-4">
                    {post.faqs.map((faq) => (
                      <div
                        key={faq.q}
                        className="glass-card rounded-xl border border-brand-gold/20 p-5 sm:p-6"
                      >
                        <h3 className="text-base sm:text-lg font-bold text-foreground mb-2">
                          {faq.q}
                        </h3>
                        <p className="text-sm sm:text-base text-foreground/70 leading-relaxed">
                          {faq.a}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              ) : null}

              {relatedServiceItems.length > 0 ? (
                <section aria-labelledby="related-services-heading" className="mt-14 pt-10 border-t border-foreground/10">
                  <h2
                    id="related-services-heading"
                    className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight mb-5"
                  >
                    Related Kahkashan Services in Dubai
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {relatedServiceItems.map((svc) => (
                      <Link
                        key={svc.slug}
                        href={svc.href}
                        className="glass-card glass-card-hover gold-border-card rounded-xl p-5 border border-brand-gold/20 flex flex-col justify-between gap-3"
                      >
                        <div>
                          <h3 className="text-base font-bold text-brand-gold mb-1.5">{svc.title}</h3>
                          <p className="text-xs sm:text-sm text-foreground/65 leading-relaxed">
                            {svc.description}
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-gold">
                          Explore service <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </Link>
                    ))}
                  </div>
                </section>
              ) : null}

              <div className="mt-12 pt-8 border-t border-foreground/10 flex flex-wrap items-center justify-between gap-4">
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-foreground/75 hover:text-brand-gold transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" /> Back to All Guides
                </Link>
                <Link
                  href="/support"
                  className="inline-flex items-center gap-2 rounded-lg bg-brand-gold hover:bg-brand-violet-light px-5 py-2.5 text-xs font-bold text-black transition-colors"
                >
                  Speak With a Dubai Specialist <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
              {post.headings.length > 0 ? (
                <nav
                  aria-label="Table of contents"
                  className="glass-card rounded-2xl border border-brand-gold/20 p-6"
                >
                  <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-gold mb-4">
                    In This Guide
                  </h2>
                  <ul className="space-y-2.5 text-sm">
                    {post.headings.map((heading) => (
                      <li key={heading.id} className={heading.level === 3 ? "pl-3.5" : ""}>
                        <a
                          href={`#${heading.id}`}
                          className="text-foreground/70 hover:text-brand-gold transition-colors leading-snug block"
                        >
                          {heading.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              ) : null}

              <div className="glass-card rounded-2xl border border-brand-gold/25 p-6 bg-section-muted/70 space-y-4">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-gold">
                  Dubai Local Support
                </p>
                <h2 className="text-lg font-extrabold text-foreground leading-snug">
                  {siteContact.legalName}
                </h2>
                <p className="text-xs sm:text-sm text-foreground/70 leading-relaxed">
                  {siteContact.address}
                </p>
                <div className="space-y-2 text-xs sm:text-sm text-foreground/75">
                  <p className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-brand-gold shrink-0" aria-hidden="true" />
                    <a href={siteContact.mobileHref} className="hover:text-brand-gold transition-colors">
                      {siteContact.mobile}
                    </a>
                  </p>
                  <p className="text-foreground/60">{siteContact.hours}</p>
                </div>
                <div className="flex flex-col gap-2.5 pt-2">
                  <Link
                    href="/support"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-gold hover:bg-brand-violet-light px-4 py-2.5 text-xs font-bold text-black transition-colors"
                  >
                    Request Consultation <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <a
                    href={`${siteContact.whatsappHref}?text=${encodeURIComponent(`Hello Kahkashan, I read your guide "${post.title}" and would like assistance.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-brand-gold/30 hover:border-brand-gold px-4 py-2.5 text-xs font-semibold text-foreground hover:text-brand-gold transition-colors"
                  >
                    WhatsApp Our Dubai Team
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </article>

        {relatedSummaries.length > 0 ? (
          <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 mt-20 pt-14 border-t border-foreground/10">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold mb-2">
                  Keep Reading
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                  Related UAE Business Guides
                </h2>
              </div>
              <Link
                href="/blog"
                className="link-slide-arrow inline-flex items-center gap-2 text-sm font-semibold text-brand-gold hover:text-brand-violet-light transition-colors"
              >
                View all posts <ArrowRight className="arrow-icon w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {relatedSummaries.map((item) => (
                <BlogPostCard key={item.slug} post={item} />
              ))}
            </div>
          </section>
        ) : null}
      </main>

      <SiteFooter />
    </div>
  );
}
