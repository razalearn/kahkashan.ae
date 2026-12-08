export type ContentGroup = {
  title: string;
  items: string[];
};

export type ContentSection = {
  id: string;
  title: string;
  intro?: string;
  groups?: ContentGroup[];
  items?: string[];
};

export type RichServicePageContent = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  heroImage: string;
  heroImageAlt: string;
  intro: string[];
  sections: ContentSection[];
  whyChoose: string[];
  process?: { title: string; description: string }[];
  commitment: string;
  closingCta: string;
};
