export type MembershipPlan = {
  crown: string;
  name: string;
  tagline: string;
  featured: boolean;
  features: string[];
};

export const membershipPlans: MembershipPlan[] = [
  {
    crown: "👑",
    name: "Platinum Club",
    tagline:
      "Priority access with personalised support and exclusive benefits for enterprises with the most demanding operational needs.",
    featured: false,
    features: [
      "Dedicated account manager",
      "Priority processing on all requests",
      "Exclusive PRO outsourcing",
      "Quarterly compliance review",
    ],
  },
  {
    crown: "♛",
    name: "Gold Club",
    tagline:
      "Comprehensive business support with fast-track solutions for growing companies across the UAE.",
    featured: true,
    features: [
      "Fast-track document processing",
      "License renewal management",
      "Translation & proofreading credits",
      "Monthly compliance check-in",
    ],
  },
  {
    crown: "♚",
    name: "Silver Club",
    tagline: "Cost-effective support tailored for start-ups and SMEs building their presence in the UAE.",
    featured: false,
    features: [
      "Setup guidance & advisory",
      "Document drafting assistance",
      "Standard government submissions",
      "On-demand support access",
    ],
  },
];

export const membershipIntro = {
  eyebrow: "Kahkashan+",
  title: "Premium Business Support Program",
  description:
    "A tiered membership programme offering elite administrative and operational support — keeping your business efficient and fully compliant year-round.",
};
