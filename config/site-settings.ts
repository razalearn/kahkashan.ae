/**
 * ============================================================================
 * KAHKASHAN ONE-FILE MARKETING, CONTACT & GOOGLE SHEETS CONFIG
 * ============================================================================
 * Edit ONLY this file in your private GitHub repository whenever you want to:
 *   1. Change your inquiry email, phone number, or WhatsApp redirect number
 *   2. Connect or swap your Google Sheet link / Apps Script Web App URL
 *   3. Control automatic WhatsApp redirection after a user submits a form
 *   4. Add Google Tag Manager, GA4, Google Ads, Meta Pixel, or Clarity IDs
 *
 * After committing changes to GitHub, Vercel automatically rebuilds & updates
 * the entire website, JSON-LD Local SEO schema, forms, and lead routing.
 * ============================================================================
 */

export const siteSettings = {
  contact: {
    /** Displayed phone & tel: link */
    mobile: "+971 50 108 6300",
    /** Digits only with country code (no +, spaces, or dashes) for WhatsApp links */
    whatsappNumber: "971501086300",
    /** Default WhatsApp pre-filled message for floating/footer buttons */
    defaultWhatsappMessage:
      "Hello Kahkashan, I'd like to inquire about your UAE business & legal services.",
    /** Primary inquiry / notification email shown on the website */
    email: "info@kahkashan.ae",
    /** Landline / secondary phone */
    landline: "+971 50 108 6300",
  },

  leadCapture: {
    /**
     * Redirect behavior after someone submits a lead form:
     * - "button": Show a success card with a "Continue on WhatsApp" button (recommended — safest against popup blockers)
     * - "auto": Automatically open WhatsApp with pre-filled lead details 1.2s after saving to Google Sheets
     * - "none": Only show confirmation message (no WhatsApp button)
     */
    whatsappAfterSubmit: "button" as "button" | "auto" | "none",

    /**
     * Optional: If you also want email notifications via Resend, set RESEND_API_KEY
     * in Vercel Environment Variables and keep your recipient email here.
     */
    notificationEmail: "info@kahkashan.ae",
  },

  googleSheets: {
    /**
     * Paste your Google Sheet link here (so you can swap sheets anytime).
     * Our Apps Script (see GOOGLE_SHEETS_AND_MARKETING_SETUP.md) reads `sheetUrl`
     * from the payload, so you can change this Google Sheet URL in GitHub anytime
     * without redeploying the Apps Script!
     */
    sheetUrl: "",

    /** Tab name inside the Google Sheet where leads will be appended */
    sheetTabName: "Leads",

    /**
     * Paste the deployed Google Apps Script Web App URL (https://script.google.com/macros/s/.../exec).
     * You can also override this via Vercel Environment Variable: GOOGLE_SHEETS_WEBHOOK_URL
     */
    webhookUrl: "",
  },

  tracking: {
    /** Google Tag Manager Container ID (e.g. "GTM-XXXXXXX") — leave "" to disable */
    gtmId: "",
    /** Google Analytics 4 Measurement ID (e.g. "G-XXXXXXXXXX") — leave "" if loaded via GTM */
    ga4Id: "",
    /** Google Ads Tag ID (e.g. "AW-XXXXXXXXX") — leave "" if not used */
    googleAdsId: "",
    /** Google Ads Conversion Label for Lead Form submissions (e.g. "AbCdEfGhIjK") */
    googleAdsLeadLabel: "",
    /** Meta (Facebook/Instagram) Pixel ID (e.g. "123456789012345") — leave "" to disable */
    metaPixelId: "",
    /** Microsoft Clarity Project ID (free heatmaps & recordings) — leave "" to disable */
    clarityId: "",
  },
} as const;
