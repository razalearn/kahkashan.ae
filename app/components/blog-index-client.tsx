"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { BlogPostCard, type BlogPostSummary } from "./blog-post-card";

type BlogIndexClientProps = {
  posts: BlogPostSummary[];
  categories: string[];
};

export function BlogIndexClient({ posts, categories }: BlogIndexClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState<string>("");

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;

      const haystack = [
        post.title,
        post.description,
        post.category,
        post.location,
        ...post.tags,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [posts, selectedCategory, query]);

  const showFeatured = selectedCategory === "All" && !query.trim();
  const featuredPost = showFeatured
    ? filteredPosts.find((p) => p.featured) ?? filteredPosts[0]
    : undefined;
  const gridPosts = featuredPost
    ? filteredPosts.filter((p) => p.slug !== featuredPost.slug)
    : filteredPosts;

  return (
    <div className="space-y-10">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-foreground/10">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter posts by category">
          {["All", ...categories].map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-colors border ${
                  active
                    ? "bg-brand-gold text-black border-brand-gold"
                    : "bg-transparent text-foreground/70 border-foreground/15 hover:border-brand-gold/50 hover:text-brand-gold"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-80">
          <Search
            className="w-4 h-4 text-foreground/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Dubai business guides..."
            aria-label="Search blog posts"
            className="w-full rounded-lg border border-foreground/15 bg-background/80 pl-10 pr-9 py-2 text-sm text-foreground placeholder:text-foreground/45 focus:outline-none focus:border-brand-gold"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-foreground/50 hover:text-foreground"
            >
              <X className="w-4 h-4" />
            </button>
          ) : null}
        </div>
      </div>

      {filteredPosts.length === 0 ? (
        <div className="glass-card rounded-2xl border border-brand-gold/15 p-10 text-center">
          <p className="text-lg font-bold text-foreground mb-2">No matching articles found</p>
          <p className="text-sm text-foreground/60 mb-5">
            Try clearing your search filter or choosing another category.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setQuery("");
            }}
            className="inline-flex items-center justify-center rounded-lg bg-brand-gold px-5 py-2.5 text-xs font-bold text-black hover:bg-brand-violet-light transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {featuredPost ? <BlogPostCard post={featuredPost} featuredLayout /> : null}

          {gridPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {gridPosts.map((post) => (
                <BlogPostCard key={post.slug} post={post} />
              ))}
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
