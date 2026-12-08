export type ServiceReference = {
  slug: string;
  title: string;
  href: string;
  description: string;
};

export const SERVICE_DIRECTORY: Record<string, ServiceReference> = {
  "company-formation": {
    slug: "company-formation",
    title: "Company Formation in Dubai",
    href: "/services/company-formation",
    description: "Mainland, Free Zone, and Offshore company setup, trade licensing, and incorporation across the UAE.",
  },
  "pro-services": {
    slug: "pro-services",
    title: "UAE Visa & PRO Services",
    href: "/services/pro-services",
    description: "Golden Visa, Investor, Employment, Family visas, Emirates ID, and government PRO submissions.",
  },
  "notary-attestation": {
    slug: "notary-attestation",
    title: "Notary & MOFA Attestation",
    href: "/services/notary-attestation",
    description: "Public & private notary, MOFA attestation, embassy legalization, and document authentication in Dubai.",
  },
  translation: {
    slug: "translation",
    title: "Certified Legal Translation",
    href: "/services/translation",
    description: "MOJ-certified Arabic ↔ English legal translation, business translation, editing, and proofreading.",
  },
  approvals: {
    slug: "approvals",
    title: "UAE Government Approvals",
    href: "/services/approvals",
    description: "Municipality, Civil Defence, RTA, DHA, food establishment, and regulatory permits & NOCs.",
  },
  "legal-assistance": {
    slug: "legal-assistance",
    title: "Legal Case Assistance",
    href: "/services/legal-assistance",
    description: "Commercial disputes, contract review, labour matters, VAT & corporate tax compliance support.",
  },
};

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
