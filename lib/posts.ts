import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import matter from "gray-matter";
import { Marked, type Tokens } from "marked";
import { SERVICE_DIRECTORY, type ServiceReference } from "@/lib/post-utils";

export { SERVICE_DIRECTORY, type ServiceReference };

export type PostFaq = {
  q: string;
  a: string;
};

export type PostHeading = {
  id: string;
  text: string;
  level: 2 | 3;
};

export type BlogPost = {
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
  relatedServices: string[];
  keyTakeaways: string[];
  faqs: PostFaq[];
  featured: boolean;
  draft: boolean;
  readingTimeMinutes: number;
  wordCount: number;
  content: string;
  html: string;
  headings: PostHeading[];
};

const POSTS_DIR = path.join(process.cwd(), "posts");

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function titleFromSlug(slug: string): string {
  return slug
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function stripMarkdown(text: string): string {
  return text
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[`*_~>#]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeIsoDate(value: unknown, fallbackDate: Date): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  if (typeof value === "string" && value.trim()) {
    const parsed = new Date(value.trim());
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.toISOString().slice(0, 10);
    }
  }
  return fallbackDate.toISOString().slice(0, 10);
}

function normalizeStringArray(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value
      .map((item) => (typeof item === "string" ? item.trim() : String(item ?? "").trim()))
      .filter(Boolean);
  }
  if (typeof value === "string" && value.trim()) {
    return value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

function normalizeFaqs(value: unknown): PostFaq[] {
  if (!Array.isArray(value)) return [];
  const faqs: PostFaq[] = [];
  for (const item of value) {
    if (item && typeof item === "object") {
      const record = item as Record<string, unknown>;
      const q = typeof record.q === "string" ? record.q.trim() : typeof record.question === "string" ? record.question.trim() : "";
      const a = typeof record.a === "string" ? record.a.trim() : typeof record.answer === "string" ? record.answer.trim() : "";
      if (q && a) {
        faqs.push({ q, a });
      }
    }
  }
  return faqs;
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function renderMarkdownWithToc(markdown: string): { html: string; headings: PostHeading[] } {
  const headings: PostHeading[] = [];
  const slugCounts = new Map<string, number>();

  const nextHeadingId = (rawText: string) => {
    const base = slugify(stripMarkdown(rawText)) || "section";
    const count = slugCounts.get(base) ?? 0;
    slugCounts.set(base, count + 1);
    return count === 0 ? base : `${base}-${count}`;
  };

  const marked = new Marked({
    gfm: true,
    breaks: false,
  });

  const renderer = new marked.Renderer();

  renderer.heading = function ({ tokens, depth }: Tokens.Heading) {
    const innerHtml = this.parser.parseInline(tokens);
    const plainText = stripMarkdown(
      tokens
        .map((t) => ("raw" in t && typeof t.raw === "string" ? t.raw : ""))
        .join("")
    );
    const id = nextHeadingId(plainText);

    if (depth === 2 || depth === 3) {
      headings.push({
        id,
        text: plainText,
        level: depth,
      });
    }

    return `<h${depth} id="${escapeHtmlAttr(id)}"><a href="#${escapeHtmlAttr(id)}" class="blog-heading-anchor" aria-label="Jump to ${escapeHtmlAttr(plainText)}">#</a>${innerHtml}</h${depth}>\n`;
  };

  renderer.link = function ({ href, title, tokens }: Tokens.Link) {
    const text = this.parser.parseInline(tokens);
    const safeHref = href || "#";
    const isExternal = /^https?:\/\//i.test(safeHref) && !safeHref.includes("kahkashan.ae");
    const titleAttr = title ? ` title="${escapeHtmlAttr(title)}"` : "";
    const externalAttrs = isExternal ? ` target="_blank" rel="noopener noreferrer"` : "";
    return `<a href="${escapeHtmlAttr(safeHref)}"${titleAttr}${externalAttrs}>${text}</a>`;
  };

  renderer.table = function (token: Tokens.Table) {
    const headerCells = token.header
      .map((cell, i) => {
        const align = token.align[i] ? ` style="text-align:${token.align[i]}"` : "";
        return `<th${align}>${this.parser.parseInline(cell.tokens)}</th>`;
      })
      .join("");
    const rowsHtml = token.rows
      .map((row) => {
        const cells = row
          .map((cell, i) => {
            const align = token.align[i] ? ` style="text-align:${token.align[i]}"` : "";
            return `<td${align}>${this.parser.parseInline(cell.tokens)}</td>`;
          })
          .join("");
        return `<tr>${cells}</tr>`;
      })
      .join("");

    return `<div class="blog-table-wrap"><table><thead><tr>${headerCells}</tr></thead><tbody>${rowsHtml}</tbody></table></div>\n`;
  };

  marked.use({ renderer });

  const html = marked.parse(markdown, { async: false }) as string;
  return { html, headings };
}

function parsePostFile(filePath: string, fileName: string): BlogPost | null {
  const raw = fs.readFileSync(filePath, "utf8");
  const stat = fs.statSync(filePath);
  const { data, content } = matter(raw);

  const baseName = fileName.replace(/\.(md|mdx)$/i, "");
  const rawSlug = typeof data.slug === "string" && data.slug.trim() ? data.slug.trim() : baseName;
  const slug = slugify(rawSlug) || slugify(baseName);
  if (!slug) return null;

  const title =
    typeof data.title === "string" && data.title.trim()
      ? data.title.trim()
      : titleFromSlug(slug);

  const plainBody = stripMarkdown(content);
  const wordCount = plainBody ? plainBody.split(/\s+/).length : 0;
  const readingTimeMinutes = Math.max(1, Math.ceil(wordCount / 200));

  const rawDescription =
    typeof data.description === "string" && data.description.trim()
      ? data.description.trim()
      : typeof data.excerpt === "string" && data.excerpt.trim()
        ? data.excerpt.trim()
        : plainBody.slice(0, 160).trim() + (plainBody.length > 160 ? "..." : "");

  const date = normalizeIsoDate(data.date, stat.mtime);
  const updated = data.updated ? normalizeIsoDate(data.updated, stat.mtime) : undefined;
  const category =
    typeof data.category === "string" && data.category.trim()
      ? data.category.trim()
      : "UAE Business Insights";
  const tags = normalizeStringArray(data.tags);
  const location =
    typeof data.location === "string" && data.location.trim()
      ? data.location.trim()
      : "Dubai, UAE";
  const author =
    typeof data.author === "string" && data.author.trim()
      ? data.author.trim()
      : "Kahkashan Editorial Team";
  const image =
    typeof data.image === "string" && data.image.trim()
      ? data.image.trim()
      : undefined;
  const imageAlt =
    typeof data.imageAlt === "string" && data.imageAlt.trim()
      ? data.imageAlt.trim()
      : `${title} — Kahkashan Businessmen Services Dubai`;

  const relatedServices = normalizeStringArray(data.relatedServices ?? data.service).filter(
    (item) => item in SERVICE_DIRECTORY
  );
  const keyTakeaways = normalizeStringArray(data.keyTakeaways);
  const faqs = normalizeFaqs(data.faqs);
  const featured = Boolean(data.featured);
  const draft = Boolean(data.draft);

  const { html, headings } = renderMarkdownWithToc(content);

  return {
    slug,
    title,
    description: rawDescription,
    date,
    updated,
    category,
    tags,
    location,
    author,
    image,
    imageAlt,
    relatedServices,
    keyTakeaways,
    faqs,
    featured,
    draft,
    readingTimeMinutes,
    wordCount,
    content: content.trim(),
    html,
    headings,
  };
}

export const getAllPosts = cache((): BlogPost[] => {
  if (!fs.existsSync(POSTS_DIR)) {
    return [];
  }

  const entries = fs.readdirSync(POSTS_DIR, { withFileTypes: true });
  const posts: BlogPost[] = [];

  for (const entry of entries) {
    if (!entry.isFile()) continue;
    const name = entry.name;
    if (name.startsWith("_") || name.startsWith(".")) continue;
    if (name.toLowerCase() === "readme.md") continue;
    if (!/\.(md|mdx)$/i.test(name)) continue;

    const fullPath = path.join(POSTS_DIR, name);
    const parsed = parsePostFile(fullPath, name);
    if (!parsed) continue;
    if (parsed.draft) continue;

    posts.push(parsed);
  }

  return posts.sort((a, b) => {
    if (a.date !== b.date) {
      return b.date.localeCompare(a.date);
    }
    return a.title.localeCompare(b.title);
  });
});

export const getPostBySlug = cache((slug: string): BlogPost | undefined => {
  const normalized = slugify(slug);
  return getAllPosts().find((post) => post.slug === normalized || post.slug === slug);
});

export const getAllCategories = cache((): string[] => {
  const seen = new Set<string>();
  for (const post of getAllPosts()) {
    seen.add(post.category);
  }
  return Array.from(seen);
});

export function getRelatedPosts(currentPost: BlogPost, limit = 3): BlogPost[] {
  const others = getAllPosts().filter((p) => p.slug !== currentPost.slug);
  const currentTags = new Set(currentPost.tags.map((t) => t.toLowerCase()));

  return others
    .map((candidate) => {
      let score = 0;
      if (candidate.category === currentPost.category) score += 3;
      for (const tag of candidate.tags) {
        if (currentTags.has(tag.toLowerCase())) score += 2;
      }
      for (const svc of candidate.relatedServices) {
        if (currentPost.relatedServices.includes(svc)) score += 1;
      }
      return { candidate, score };
    })
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return b.candidate.date.localeCompare(a.candidate.date);
    })
    .slice(0, limit)
    .map((entry) => entry.candidate);
}

export function formatPostDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-AE", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}
