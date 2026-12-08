import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, MapPin } from "lucide-react";
import { defaultOgImage } from "@/lib/seo";
import { formatPostDate } from "@/lib/post-utils";

export type BlogPostSummary = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  category: string;
  tags: string[];
  location: string;
  author: string;
  image?: string;
  imageAlt: string;
  featured: boolean;
  readingTimeMinutes: number;
};

type BlogPostCardProps = {
  post: BlogPostSummary;
  featuredLayout?: boolean;
};

export function BlogPostCard({ post, featuredLayout = false }: BlogPostCardProps) {
  const imageSrc = post.image || defaultOgImage.url;

  if (featuredLayout) {
    return (
      <article className="glass-card glass-card-hover gold-border-card group rounded-2xl overflow-hidden border border-brand-gold/20 grid grid-cols-1 lg:grid-cols-12">
        <Link
          href={`/blog/${post.slug}`}
          className="relative lg:col-span-6 min-h-[240px] lg:min-h-[340px] overflow-hidden block"
        >
          <Image
            src={imageSrc}
            alt={post.imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/15 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-background/20" />
          <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-brand-gold text-black text-[0.7rem] font-bold uppercase tracking-wider px-3 py-1">
            Featured Guide
          </span>
        </Link>

        <div className="lg:col-span-6 p-7 sm:p-9 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3 text-xs text-foreground/65 mb-4">
              <span className="inline-flex items-center rounded-md border border-brand-gold/30 bg-brand-gold/10 px-2.5 py-1 font-semibold text-brand-gold">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-brand-gold" aria-hidden="true" />
                {post.location}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-brand-gold" aria-hidden="true" />
                <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-brand-gold" aria-hidden="true" />
                {post.readingTimeMinutes} min read
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground group-hover:text-brand-gold transition-colors mb-3 leading-snug">
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h2>

            <p className="text-sm sm:text-base text-foreground/70 leading-relaxed mb-6">
              {post.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-foreground/10">
            <div className="flex flex-wrap gap-1.5">
              {post.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="text-[0.7rem] uppercase tracking-wider px-2 py-0.5 rounded border border-brand-gold/20 text-foreground/65"
                >
                  {tag}
                </span>
              ))}
            </div>
            <Link
              href={`/blog/${post.slug}`}
              className="link-slide-arrow inline-flex items-center gap-2 text-sm font-bold text-brand-gold hover:text-brand-violet-light transition-colors"
            >
              Read Full Guide <ArrowRight className="arrow-icon w-4 h-4" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="glass-card glass-card-hover gold-border-card group rounded-xl overflow-hidden border border-brand-gold/15 flex flex-col h-full">
      <Link href={`/blog/${post.slug}`} className="relative h-48 w-full overflow-hidden block">
        <Image
          src={imageSrc}
          alt={post.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
        <span className="absolute bottom-3 left-4 inline-flex items-center rounded-md bg-background/85 backdrop-blur-sm border border-brand-gold/30 px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-brand-gold">
          {post.category}
        </span>
      </Link>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex flex-wrap items-center gap-3 text-xs text-foreground/55 mb-3">
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-brand-gold" aria-hidden="true" />
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-brand-gold" aria-hidden="true" />
            {post.readingTimeMinutes} min read
          </span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-brand-gold" aria-hidden="true" />
            {post.location}
          </span>
        </div>

        <h3 className="text-lg font-bold text-foreground group-hover:text-brand-gold transition-colors leading-snug mb-2.5">
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>

        <p className="text-sm text-foreground/65 leading-relaxed mb-5 flex-1">
          {post.description}
        </p>

        <div className="pt-4 border-t border-foreground/10 flex items-center justify-between gap-3">
          <Link
            href={`/blog/${post.slug}`}
            className="link-slide-arrow inline-flex items-center gap-2 text-sm font-semibold text-brand-gold hover:text-brand-violet-light transition-colors"
          >
            Read article <ArrowRight className="arrow-icon w-4 h-4" />
          </Link>
          {post.tags[0] ? (
            <span className="text-[0.68rem] uppercase tracking-wider px-2 py-0.5 border border-brand-gold/20 rounded text-foreground/55 truncate max-w-[140px]">
              {post.tags[0]}
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
