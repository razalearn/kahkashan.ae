
export type ServiceSlug =
  | "translation"
  | "company-formation"
  | "legal-assistance";

export type ServicePageContent = {
  slug: ServiceSlug;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  heroImage: string;
  heroImageAlt: string;
  overview: string;
  highlights: string[];
  offerings: { title: string; description: string }[];
  process: { step: string; title: string; description: string }[];
  faqs: { q: string; a: string }[];
  faqImage?: string;
  faqImageAlt?: string;
};

const sharedProcess = {
  consultation: { step: "01", title: "Consultation", description: "We review your requirements, documents, and target authority." },
  preparation: { step: "02", title: "Preparation", description: "Documents are compiled, verified, and formatted to meet UAE standards." },
  submission: { step: "03", title: "Submission", description: "Applications are filed through the correct channels with full tracking." },
  completion: { step: "04", title: "Completion", description: "Final approvals, delivery, and follow-up support until your matter is closed." },
};

export const servicePages: Record<ServiceSlug, ServicePageContent> = {
  translation: {
    slug: "translation",
    metaTitle: "Legal Translation Dubai | Certified Translation Services | Kahkashan",
    metaDescription:
      "MOJ-ready legal translation in Dubai for contracts, court documents, and certificates. Arabic ↔ English plus business translation, editing, and proofreading by Kahkashan.",
    eyebrow: "Translation Services",
    title: "Legal Translation, Editing & Proofreading",
    subtitle:
      "Accurate, court-ready translations and polished business documents — delivered with the precision UAE authorities expect.",
    heroImage: "/translation.jpg",
    heroImageAlt: "Legal translation and certified document services in Dubai",
    overview:
      "Kahkashan provides end-to-end language support for individuals and businesses operating in the UAE. From contracts and court filings to marketing materials and government submissions, our translators combine linguistic accuracy with deep familiarity of UAE legal and administrative terminology.",
    highlights: [
      "MOJ-approved legal translators available",
      "Arabic ↔ English and multilingual support",
      "Same-day options for urgent submissions",
      "Editing and proofreading by subject-matter specialists",
    ],
    offerings: [
      { title: "Legal Translation", description: "Certified translation of contracts, powers of attorney, court judgments, and certificates for UAE courts and government entities." },
      { title: "Business Translation", description: "Corporate policies, agreements, financial statements, and marketing materials adapted for UAE and GCC markets." },
      { title: "Editing & Proofreading", description: "Structural editing and final proofreading for proposals, presentations, and official correspondence." },
      { title: "Certified Copies & Formatting", description: "Document formatting and certification aligned with MOFA, MOJ, and embassy requirements." },
    ],
    process: [
      { step: "01", title: "Document Review", description: "We assess your document type, target authority, and required certification level." },
      { step: "02", title: "Translation & QA", description: "Specialist translators work on your file, followed by a secondary review for accuracy." },
      { step: "03", title: "Certification", description: "Legal certification or notarization is arranged where required for official use." },
      { step: "04", title: "Delivery", description: "Receive digital and hard copies ready for courts, embassies, or government portals." },
    ],
    faqs: [
      { q: "Do you provide MOJ-certified legal translation?", a: "Yes. We coordinate certified legal translation accepted by UAE courts, notaries, and government departments." },
      { q: "How fast can you translate urgent documents?", a: "Express turnaround is available for many document types. Share your deadline and we will confirm feasibility immediately." },
      { q: "Can you translate and attest in one process?", a: "Absolutely. We manage translation, notarization, and MOFA attestation as a single streamlined workflow." },
    ],
    faqImage: "/translationservices.jpeg",
    faqImageAlt: "Professional translation services at Kahkashan Businessmen Services",
  },
  "company-formation": {
    slug: "company-formation",
    metaTitle: "Company Formation Dubai | Mainland & Free Zone Business Setup | Kahkashan",
    metaDescription:
      "Business setup in Dubai — mainland, free zone, and offshore company formation. Trade licensing, structure selection, and full incorporation support by Kahkashan.",
    eyebrow: "Company Formation",
    title: "Mainland, Free Zone & Offshore Setup",
    subtitle:
      "Launch your UAE business with the right structure, licence, and approvals — from trade name reservation to your first operational day.",
    heroImage: "/BusinessStepupnew.jpeg",
    heroImageAlt: "Company formation and business setup in Dubai",
    overview:
      "Choosing between mainland, free zone, or offshore setup affects your ownership, visa eligibility, and operational scope. Kahkashan guides entrepreneurs and enterprises through structure selection, trade licensing, shareholder documentation, and every government approval required to start trading in the UAE.",
    highlights: [
      "Mainland DED and Dubai Economy licensing",
      "Free zones: JAFZA, DMCC, DAFZA, RAKEZ & more",
      "Shareholder and corporate document preparation",
      "Bank account and visa coordination post-setup",
    ],
    offerings: [
      { title: "Mainland Company Setup", description: "DED licensing, trade name registration, office lease guidance, and initial approval management across Dubai." },
      { title: "Free Zone Incorporation", description: "End-to-end setup across JAFZA, DMCC, DSO, Meydan, SHAMS, Ajman Free Zone, and RAKEZ." },
      { title: "Offshore & Holding Structures", description: "Strategic entity formation for asset holding, international trade, and group structuring." },
      { title: "Licence Amendments & Renewals", description: "Activity additions, partner changes, and annual licence renewal management." },
    ],
    process: [
      { step: "01", title: "Structure & Activity", description: "We recommend the optimal jurisdiction and licence activities based on your business model." },
      { step: "02", title: "Documentation", description: "Shareholder passports, MOA/AOA, and lease agreements are prepared and submitted." },
      { step: "03", title: "Licence Issuance", description: "Trade name, initial approval, and final licence are secured through the relevant authority." },
      { step: "04", title: "Go-Live Support", description: "Bank introduction, visa processing, and compliance onboarding to start operations." },
    ],
    faqs: [
      { q: "Mainland or free zone — which is better for me?", a: "It depends on your target market, visa needs, and office requirements. We provide a tailored comparison during consultation." },
      { q: "How long does company formation take?", a: "Free zone setups can complete in days; mainland timelines vary by activity. We give a realistic schedule upfront." },
      { q: "Can foreign nationals own 100% of a UAE company?", a: "Yes, in most free zones and for many mainland activities under current UAE regulations. We confirm eligibility for your sector." },
    ],
  },
  "legal-assistance": {
    slug: "legal-assistance",
    metaTitle: "Legal Case Assistance in Dubai | Kahkashan Businessmen Services",
    metaDescription:
      "Legal and financial compliance support in Dubai. VAT, corporate tax, commercial disputes, contract law, and regulatory advisory.",
    eyebrow: "Legal Case Assistance",
    title: "Legal & Financial Compliance Support",
    subtitle:
      "Practical legal assistance for commercial disputes, contract matters, labour issues, and regulatory compliance across the UAE.",
    heroImage: "/attractive-young-lawyer-office-business-woman-lawyers-discussing-contract-papers-with-brass-scale-wooden-desk-office-law-legal-services-advice-justice-real-estate-concept.jpg",
    heroImageAlt: "Legal case assistance and compliance advisory in Dubai",
    overview:
      "Business in the UAE demands rigorous compliance with tax, labour, and commercial law. When disputes arise or regulatory questions emerge, Kahkashan provides structured legal case assistance — coordinating documentation, authority correspondence, and advisory support so you can resolve matters efficiently and protect your interests.",
    highlights: [
      "VAT and corporate tax registration & filing",
      "Commercial dispute documentation support",
      "Contract review and labour matter assistance",
      "Corporate governance and compliance advisory",
    ],
    offerings: [
      { title: "Tax Compliance", description: "VAT and corporate tax registration, filing, strategic planning, and FTA correspondence." },
      { title: "Commercial Disputes", description: "Case documentation, demand letters, and coordination with legal counsel for business disputes." },
      { title: "Contract & Labour Matters", description: "Contract review, employment dispute documentation, and MOHRE-related case support." },
      { title: "Regulatory Compliance", description: "Ongoing alignment with UAE commercial law, licensing conditions, and sector regulations." },
    ],
    process: [
      { step: "01", title: "Case Assessment", description: "We review your situation, relevant contracts, and authority requirements." },
      { step: "02", title: "Documentation", description: "Evidence, correspondence, and filings are prepared to support your position." },
      { step: "03", title: "Authority Liaison", description: "We coordinate with courts, tribunals, FTA, MOHRE, and other bodies as needed." },
      { step: "04", title: "Resolution Support", description: "Follow-through until settlement, judgment, or compliance correction is achieved." },
    ],
    faqs: [
      { q: "Do you provide licensed legal representation in court?", a: "We provide legal case assistance, documentation, and coordination. Court representation is arranged through our network of licensed legal partners when required." },
      { q: "Can you help with VAT penalties or FTA audits?", a: "Yes. We assist with FTA correspondence, penalty mitigation documentation, and compliance correction plans." },
      { q: "Do you support labour complaints and MOHRE cases?", a: "We prepare documentation, coordinate filings, and support employers and employees through MOHRE processes." },
    ],
  },
};

export const servicePageList = Object.values(servicePages);

export function getServicePage(slug: string): ServicePageContent | undefined {
  return servicePages[slug as ServiceSlug];
}
