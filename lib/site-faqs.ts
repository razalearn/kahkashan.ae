import { servicePageList } from "./service-pages";

export type SiteFaq = {
  q: string;
  a: string;
};

const baseSiteFaqs: SiteFaq[] = [
  {
    q: "How long does UAE business setup typically take?",
    a: "Mainland setups via DED typically take 2–4 weeks depending on activity type and approvals required. Free zone incorporations can be completed in 5–10 business days. We provide a clear timeline at your initial consultation.",
  },
  {
    q: "What is the Kahkashan+ membership programme?",
    a: "Kahkashan+ is our tiered premium support programme — Platinum, Gold, and Silver — offering elite administrative and operational support including PRO services, document processing, compliance management, and priority government submissions year-round.",
  },
  {
    q: "Who qualifies for the UAE Golden Visa?",
    a: "The 10-year Golden Visa is available to investors, entrepreneurs, specialised talents, scientists, and outstanding students. We assess your eligibility and manage the full application from submission through approval.",
  },
  {
    q: "Do you provide attestation and notary services?",
    a: "Yes. We handle document attestation through MOFA, MOJ, and MOE, as well as personal and corporate notarization — available in-person at our office or remotely from your home or workplace.",
  },
];

export const siteFaqs: SiteFaq[] = [
  ...baseSiteFaqs,
  ...servicePageList.flatMap((page) => page.faqs),
];

export const siteFaqIntro = {
  eyebrow: "Query Index",
  title: "Frequently Asked Questions",
  description: "Quick answers on business setup, visas, attestation, and our services across the UAE.",
};
