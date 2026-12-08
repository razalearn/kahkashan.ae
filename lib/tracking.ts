import { siteSettings } from "@/config/site-settings";

export type LeadAttribution = {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_term: string;
  utm_content: string;
  gclid: string;
  fbclid: string;
  landingPage: string;
  pageUrl: string;
  referrer: string;
};

const STORAGE_KEY = "kahkashan_attribution_v1";

const EMPTY_ATTRIBUTION: LeadAttribution = {
  utm_source: "",
  utm_medium: "",
  utm_campaign: "",
  utm_term: "",
  utm_content: "",
  gclid: "",
  fbclid: "",
  landingPage: "",
  pageUrl: "",
  referrer: "",
};

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export function captureAttribution(): LeadAttribution {
  if (typeof window === "undefined") return EMPTY_ATTRIBUTION;

  let stored: Partial<LeadAttribution> = {};
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (raw) {
      stored = JSON.parse(raw) as Partial<LeadAttribution>;
    }
  } catch {
    stored = {};
  }

  const params = new URLSearchParams(window.location.search);
  const currentUrl = window.location.href;

  const updated: LeadAttribution = {
    utm_source: params.get("utm_source") || stored.utm_source || "",
    utm_medium: params.get("utm_medium") || stored.utm_medium || "",
    utm_campaign: params.get("utm_campaign") || stored.utm_campaign || "",
    utm_term: params.get("utm_term") || stored.utm_term || "",
    utm_content: params.get("utm_content") || stored.utm_content || "",
    gclid: params.get("gclid") || stored.gclid || "",
    fbclid: params.get("fbclid") || stored.fbclid || "",
    landingPage: stored.landingPage || window.location.pathname + window.location.search,
    pageUrl: currentUrl,
    referrer: stored.referrer || document.referrer || "",
  };

  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota or private-mode errors
  }

  return updated;
}

export function getAttribution(): LeadAttribution {
  return captureAttribution();
}

export function pushMarketingEvent(eventName: string, payload: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...payload,
  });

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, payload);

    const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || siteSettings.tracking.googleAdsId;
    const leadLabel =
      process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL || siteSettings.tracking.googleAdsLeadLabel;

    if (eventName === "generate_lead" && adsId && leadLabel) {
      window.gtag("event", "conversion", {
        send_to: `${adsId}/${leadLabel}`,
      });
    }
  }

  if (typeof window.fbq === "function") {
    if (eventName === "generate_lead") {
      window.fbq("track", "Lead", payload);
    } else if (eventName === "whatsapp_click" || eventName === "phone_call_click") {
      window.fbq("track", "Contact", payload);
    }
  }
}
