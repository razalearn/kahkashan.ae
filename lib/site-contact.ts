import { siteSettings } from "@/config/site-settings";

const cleanTel = siteSettings.contact.mobile.replace(/[^\d+]/g, "");
const cleanLandline = siteSettings.contact.landline.replace(/[^\d+]/g, "");
const cleanWhatsapp = siteSettings.contact.whatsappNumber.replace(/\D/g, "");

export const siteContact = {
  slogan: "Your Success, Handled with Care!",
  mobile: siteSettings.contact.mobile,
  mobileHref: `tel:${cleanTel}`,
  whatsappHref: `https://wa.me/${cleanWhatsapp}`,
  whatsappNumber: cleanWhatsapp,
  defaultWhatsappMessage: siteSettings.contact.defaultWhatsappMessage,
  landline: siteSettings.contact.landline,
  landlineHref: `tel:${cleanLandline}`,
  email: siteSettings.contact.email,
  emailHref: `mailto:${siteSettings.contact.email}`,
  website: "www.kahkashan.ae",
  websiteHref: "https://www.kahkashan.ae",
  legalName: "Kahkashan Businessmen Services L.L.C",
  addressLines: [
    "Kahkashan Businessmen Services L.L.C",
    "Office No: 427, Lobby-1",
    "Mezzanine Floor",
    "Unique World Business Center",
    "Hamsah Building",
    "P.O. Box 87556",
    "Karama, Dubai, UAE",
  ],
  address:
    "Office No: 427, Lobby-1, Mezzanine Floor, Unique World Business Center, Hamsah Building, P.O. Box 87556, Karama, Dubai, UAE",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Unique+World+Business+Center+Hamsah+Building+Karama+Dubai+UAE",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Unique+World+Business+Center+Hamsah+Building+Karama+Dubai+UAE&output=embed",
  shortAddress: "Karama, Dubai, UAE",
  hours: "Mon – Sat: 9:00 AM – 7:30 PM",
  announcementHours: "Mon – Sat: 9:00 AM – 6:00 PM",
  announcementLocation: "Karama, Dubai, UAE",
  social: {
    facebook: "https://www.facebook.com/share/1J9uMF5FLP/",
    instagram: "https://www.instagram.com/kahkashan.ae?utm_source=qr&igsh=MWUwa2JsbmU5eGtyMg%3D%3D",
    linkedin: "https://www.linkedin.com/company/kahkashan/",
  },
} as const;

export const siteUrl = "https://www.kahkashan.ae";

export const siteTrust = {
  rating: 4.9,
  ratingLabel: "4.9 Rating",
  platform: "Trustpilot",
  href: "https://www.trustpilot.com/review/kahkashan.ae",
  stars: 5,
} as const;
