import { governmentApprovalsPage } from "@/lib/government-approvals-content";
import { notaryAttestationPage } from "@/lib/notary-attestation-content";
import { getAllPosts } from "@/lib/posts";
import { servicePageList } from "@/lib/service-pages";
import { siteContact, siteUrl } from "@/lib/site-contact";
import { siteFaqs } from "@/lib/site-faqs";
import { membershipPlans } from "@/lib/site-membership";
import { visaProServicesPage } from "@/lib/visa-pro-services-content";

export const dynamic = "force-static";

export async function GET() {
  const posts = getAllPosts();
  const richPages = [notaryAttestationPage, governmentApprovalsPage, visaProServicesPage];

  const sections: string[] = [
    `# ${siteContact.legalName} — Complete Knowledge Base`,
    "",
    `Canonical URL: ${siteUrl}`,
    `Address: ${siteContact.address}`,
    `Phone: ${siteContact.mobile}`,
    `Email: ${siteContact.email}`,
    `Hours: ${siteContact.hours}`,
    `Google Maps: ${siteContact.mapsHref}`,
    "",
    "---",
    "",
    "## Core Services",
    "",
    ...servicePageList.flatMap((svc) => [
      `### ${svc.title}`,
      `URL: ${siteUrl}/services/${svc.slug}`,
      svc.metaDescription,
      "",
      svc.overview,
      "",
      "Offerings:",
      ...svc.offerings.map((o) => `- **${o.title}**: ${o.description}`),
      "",
      "Process:",
      ...svc.process.map((p) => `- ${p.step} ${p.title}: ${p.description}`),
      "",
    ]),
    ...richPages.flatMap((svc) => [
      `### ${svc.title}`,
      `URL: ${siteUrl}/services/${svc.slug}`,
      svc.metaDescription,
      "",
      ...svc.intro,
      "",
      ...svc.sections.flatMap((sec) => [
        `#### ${sec.title}`,
        ...(sec.intro ? [sec.intro] : []),
        ...(sec.items ? sec.items.map((item) => `- ${item}`) : []),
        ...(sec.groups
          ? sec.groups.flatMap((g) => [`- **${g.title}**: ${g.items.join(", ")}`])
          : []),
        "",
      ]),
    ]),
    "---",
    "",
    "## Kahkashan+ Membership Tiers",
    `URL: ${siteUrl}/membership`,
    "",
    ...membershipPlans.flatMap((plan) => [
      `### ${plan.name}`,
      plan.tagline,
      ...plan.features.map((f) => `- ${f}`),
      "",
    ]),
    "---",
    "",
    "## Frequently Asked Questions",
    `URL: ${siteUrl}/faq`,
    "",
    ...siteFaqs.flatMap((faq) => [`**Q: ${faq.q}**`, `A: ${faq.a}`, ""]),
    "---",
    "",
    "## Published Blog Articles & Guides",
    `Index URL: ${siteUrl}/blog`,
    "",
    ...posts.flatMap((post) => [
      `### ${post.title}`,
      `URL: ${siteUrl}/blog/${post.slug}`,
      `Date: ${post.date}${post.updated ? ` (Updated: ${post.updated})` : ""}`,
      `Category: ${post.category} | Location: ${post.location}`,
      `Summary: ${post.description}`,
      ...(post.keyTakeaways.length > 0
        ? ["", "Key Takeaways:", ...post.keyTakeaways.map((k) => `- ${k}`)]
        : []),
      "",
      post.content,
      ...(post.faqs.length > 0
        ? [
            "",
            "Article FAQs:",
            ...post.faqs.flatMap((f) => [`- **${f.q}** ${f.a}`]),
          ]
        : []),
      "",
      "---",
      "",
    ]),
  ];

  return new Response(sections.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
