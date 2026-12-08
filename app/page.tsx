import type { Metadata } from "next";
import type { BlogPostSummary } from "@/app/components/blog-post-card";
import { getAllPosts } from "@/lib/posts";
import { pageMetadata } from "@/lib/seo";
import HomePageClient from "./home-page-client";

export const metadata: Metadata = pageMetadata({
  title: "Business Setup Dubai | Company Formation, PRO & Visa Services | Kahkashan",
  description:
    "Kahkashan Businessmen Services in Karama, Dubai — company formation, mainland & free zone setup, legal translation, notary, MOFA attestation, PRO services, government approvals, and Golden Visa support across the UAE.",
  path: "/",
  keywords: [
    "Business Setup Dubai",
    "Company Formation Dubai",
    "PRO Services Karama Dubai",
    "MOFA Attestation Dubai",
    "MOJ Legal Translation Dubai",
    "UAE Golden Visa Services",
    "Kahkashan Businessmen Services",
  ],
});

export default function HomePage() {
  const latestPosts: BlogPostSummary[] = getAllPosts()
    .slice(0, 3)
    .map((post) => ({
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

  return <HomePageClient latestPosts={latestPosts} />;
}
