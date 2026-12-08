export const serviceDropdownLinks = [
  { href: "/services/translation", label: "Translation" },
  { href: "/services/notary-attestation", label: "Notary & Attestation" },
  { href: "/services/company-formation", label: "Company Formation" },
  { href: "/services/pro-services", label: "Visa PRO Services" },
  { href: "/services/approvals", label: "Government Approvals" },
  { href: "/services/legal-assistance", label: "Legal Case Assistance" },
] as const;

export const mainNavLinks = [
  { href: "/blog", label: "Blog" },
  { href: "/membership", label: "Membership" },
  { href: "/success-stories", label: "Success Stories" },
  { href: "/faq", label: "FAQs" },
  { href: "/support", label: "Support" },
] as const;

export const navLinkClass =
  "text-sm font-medium text-foreground hover:text-brand-gold transition-colors whitespace-nowrap shrink-0";

export const navLinkOnDarkHeroClass =
  "text-sm font-medium text-starlight-white hover:text-brand-gold transition-colors whitespace-nowrap shrink-0";
