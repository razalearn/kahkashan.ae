import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { siteContact, siteUrl } from "@/lib/site-contact";
import { siteLogos } from "@/lib/site-brand";
import { FloatingWhatsAppButton } from "@/app/components/floating-whatsapp-button";
import { MarketingScripts } from "@/app/components/marketing-scripts";
import { siteSettings } from "@/config/site-settings";
import { defaultOgImage } from "@/lib/seo";
import { SERVICE_DIRECTORY } from "@/lib/post-utils";
import { JsonLd } from "@/app/components/json-ld";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Business Setup Dubai | Company Formation, PRO & Visa Services | Kahkashan",
    template: "%s | Kahkashan Businessmen Services",
  },
  description:
    "Kahkashan Businessmen Services in Dubai — company formation, mainland & free zone setup, legal translation, notary, attestation, PRO services, government approvals, and Golden Visa support across the UAE.",
  metadataBase: new URL(siteUrl),
  alternates: {
    types: {
      "application/rss+xml": `${siteUrl}/rss.xml`,
    },
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    title: "Business Setup Dubai | Company Formation, PRO & Visa Services | Kahkashan",
    description:
      "Company formation, PRO services, legal translation, notary, attestation, and visa support in Dubai and across the UAE.",
    url: siteUrl,
    siteName: "Kahkashan Businessmen Services",
    locale: "en_AE",
    type: "website",
    images: [
      {
        url: defaultOgImage.url,
        width: defaultOgImage.width,
        height: defaultOgImage.height,
        alt: defaultOgImage.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Business Setup Dubai | Company Formation, PRO & Visa Services | Kahkashan",
    description:
      "Company formation, PRO services, legal translation, notary, attestation, and visa support in Dubai and across the UAE.",
    images: [defaultOgImage.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: siteContact.legalName,
        alternateName: "Kahkashan Businessmen Services",
        url: siteUrl,
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}${siteLogos.light}`,
        },
        description:
          "Premier partner in Dubai for comprehensive corporate solutions, business setup, legal translation, notary, MOFA attestation, government approvals, and visa services across the UAE and GCC.",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Office No: 427, Lobby-1, Mezzanine Floor, Unique World Business Center, Hamsah Building",
          addressLocality: "Karama",
          addressRegion: "Dubai",
          postalCode: "87556",
          addressCountry: "AE",
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: siteContact.mobile,
            email: siteContact.email,
            contactType: "customer service",
            areaServed: "AE",
            availableLanguage: ["English", "Arabic"],
          },
        ],
        sameAs: [
          siteContact.websiteHref,
          siteContact.social.facebook,
          siteContact.social.instagram,
          siteContact.social.linkedin,
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteUrl}/#localbusiness`,
        name: siteContact.legalName,
        image: `${siteUrl}${defaultOgImage.url}`,
        url: siteUrl,
        telephone: siteContact.mobile,
        email: siteContact.email,
        priceRange: "$$",
        hasMap: siteContact.mapsHref,
        parentOrganization: {
          "@id": `${siteUrl}/#organization`,
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "Office No: 427, Lobby-1, Mezzanine Floor, Unique World Business Center, Hamsah Building",
          addressLocality: "Karama",
          addressRegion: "Dubai",
          postalCode: "87556",
          addressCountry: "AE",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 25.2432,
          longitude: 55.3028,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            opens: "09:00",
            closes: "19:30",
          },
        ],
        areaServed: [
          { "@type": "City", name: "Dubai" },
          { "@type": "Place", name: "Karama, Dubai" },
          { "@type": "Place", name: "Bur Dubai, Dubai" },
          { "@type": "Place", name: "Business Bay, Dubai" },
          { "@type": "Place", name: "Downtown Dubai" },
          { "@type": "Place", name: "Deira, Dubai" },
          { "@type": "Country", name: "United Arab Emirates" },
        ],
        knowsAbout: [
          "Dubai Mainland Company Formation",
          "UAE Free Zone Business Setup",
          "UAE Golden Visa",
          "Dubai Visa PRO Services",
          "MOFA Attestation Dubai",
          "Notary Public Services Dubai",
          "MOJ Certified Legal Translation Dubai",
          "UAE Government Approvals",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Corporate & Legal Solutions in Dubai",
          itemListElement: Object.values(SERVICE_DIRECTORY).map((svc) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: svc.title,
              description: svc.description,
              url: `${siteUrl}${svc.href}`,
            },
          })),
        },
        sameAs: [
          siteContact.social.facebook,
          siteContact.social.instagram,
          siteContact.social.linkedin,
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "Kahkashan Businessmen Services",
        description:
          "Business setup, PRO services, Golden Visa, legal translation, notary, and MOFA attestation in Dubai, UAE.",
        inLanguage: "en-AE",
        publisher: {
          "@id": `${siteUrl}/#organization`,
        },
      },
    ],
  };

  return (
    <html lang="en" className={`${plusJakartaSans.variable} dark h-full antialiased`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");document.documentElement.classList.toggle("dark",t!=="light");}catch(e){document.documentElement.classList.add("dark");}})();`,
          }}
        />
        <JsonLd data={structuredGraph} />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        {(process.env.NEXT_PUBLIC_GTM_ID || siteSettings.tracking.gtmId) ? (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${encodeURIComponent(process.env.NEXT_PUBLIC_GTM_ID || siteSettings.tracking.gtmId)}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        ) : null}
        {children}
        <FloatingWhatsAppButton />
        <MarketingScripts />
      </body>
    </html>
  );
}
