import { SERVICE_DIRECTORY, getAllPosts } from "@/lib/posts";
import { siteContact, siteTrust, siteUrl } from "@/lib/site-contact";
import { siteFaqs } from "@/lib/site-faqs";
import { membershipPlans } from "@/lib/site-membership";

export const dynamic = "force-static";

export async function GET() {
  const posts = getAllPosts();
  const services = Object.values(SERVICE_DIRECTORY);

  const lines: string[] = [
    `# ${siteContact.legalName}`,
    "",
    `> ${siteContact.slogan} Dubai-based corporate services partner in Karama, Dubai, UAE providing company formation (Mainland, Free Zone, Offshore), UAE Visa & PRO services (Golden Visa, Investor, Employment, Family), MOJ-certified legal translation, notary & MOFA attestation, UAE government approvals, and legal case assistance.`,
    "",
    "## Office & Local Contact (Karama, Dubai, UAE)",
    `- Legal Name: ${siteContact.legalName}`,
    `- Address: ${siteContact.address}`,
    `- Phone / Mobile: ${siteContact.mobile}`,
    `- Email: ${siteContact.email}`,
    `- Hours: ${siteContact.hours}`,
    `- Website: ${siteUrl}`,
    `- Google Maps: ${siteContact.mapsHref}`,
    `- Trustpilot: ${siteTrust.href} (${siteTrust.ratingLabel})`,
    "",
    "## Core Services",
    ...services.map((s) => `- [${s.title}](${siteUrl}${s.href}): ${s.description}`),
    "",
    "## Membership & Key Pages",
    `- [Kahkashan+ Membership](${siteUrl}/membership): ${membershipPlans.map((p) => p.name).join(", ")} business support tiers.`,
    `- [Client Success Stories](${siteUrl}/success-stories): Verified client outcomes across Mainland, Free Zone, and Visa services.`,
    `- [Frequently Asked Questions](${siteUrl}/faq): ${siteFaqs.length} Q&As on UAE business setup, Golden Visas, translation, and attestation.`,
    `- [Client Support & Consultation](${siteUrl}/support): Online inquiry form and Dubai WhatsApp support.`,
    `- [Blog & UAE Business Guides](${siteUrl}/blog): Searchable repository of Dubai and UAE business, visa, and legal guides.`,
    `- [Dubai Business Setup Cost Estimator](${siteUrl}/cost-calculator): Interactive tool to scope Mainland vs Free Zone licensing, visas, and required UAE approvals.`,
    `- [Full Knowledge Base (for LLMs)](${siteUrl}/llms-full.txt): Complete single-file Markdown documentation of all services, FAQs, and articles.`,
    `- [RSS Feed](${siteUrl}/rss.xml): XML feed of latest blog posts.`,
    "",
    "## Blog Posts & Local Dubai Guides",
    ...(posts.length > 0
      ? posts.map(
          (post) =>
            `- [${post.title}](${siteUrl}/blog/${post.slug}) (${post.date} · ${post.category} · ${post.location}): ${post.description}`
        )
      : ["- No published posts yet."]),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
