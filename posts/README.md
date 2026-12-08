# How to Publish a New Blog Post (GitHub + Vercel)

No admin panel or database is required. Every `.md` or `.mdx` file added to this `posts/` folder is automatically published when you commit to GitHub and Vercel rebuilds.

## Quick Steps on GitHub

1. Open the `posts/` folder in your GitHub repository.
2. Click **Add file → Create new file**.
3. Name the file with a URL-friendly slug ending in `.md`, for example:
   `dubai-investor-visa-checklist-2026.md`
4. Copy the template from [`_template.md`](./_template.md), fill in your title, description, date, category, location, and Markdown body.
5. Click **Commit changes** to `main`.

## What Updates Automatically on Every Push

- **Homepage** (`/#blog` — latest 3 posts)
- **Blog Index** (`/blog` — searchable and filterable by category)
- **Article Page** (`/blog/<slug>` — with Table of Contents, Article JSON-LD, FAQPage JSON-LD, and automatic social share image)
- **Google Sitemap** (`/sitemap.xml`)
- **RSS Feed** (`/rss.xml`)
- **LLM Knowledge Endpoints** (`/llms.txt` and `/llms-full.txt`)

## Notes

- Files starting with `_` (like `_template.md`) or `README.md` are ignored and will not appear as blog posts.
- Set `draft: true` in frontmatter if you want to save a draft in GitHub without publishing it live.
- Use `location` (e.g., `"Karama, Dubai"`, `"Dubai Mainland"`, `"UAE"`) and `faqs` in frontmatter to boost Local SEO and Google/LLM Rich Results.
