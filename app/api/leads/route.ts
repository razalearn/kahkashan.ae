import { NextResponse } from "next/server";
import { siteSettings } from "@/config/site-settings";
import { siteContact } from "@/lib/site-contact";

type LeadPayload = {
  firstName?: string;
  lastName?: string;
  fullName?: string;
  phone?: string;
  email?: string;
  service?: string;
  message?: string;
  sourceForm?: string;
  calculatorSummary?: string;
  companyWebsite?: string; // Honeypot anti-spam field
  attribution?: {
    utm_source?: string;
    utm_medium?: string;
    utm_campaign?: string;
    utm_term?: string;
    utm_content?: string;
    gclid?: string;
    fbclid?: string;
    landingPage?: string;
    pageUrl?: string;
    referrer?: string;
  };
};

function clean(value: unknown, maxLen = 1000): string {
  return String(value ?? "").trim().slice(0, maxLen);
}

export async function POST(request: Request) {
  let body: LeadPayload;
  try {
    body = (await request.json()) as LeadPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }

  // Silently accept honeypot spam without forwarding
  if (clean(body.companyWebsite)) {
    return NextResponse.json({ ok: true, spamFiltered: true });
  }

  const firstName = clean(body.firstName, 120);
  const lastName = clean(body.lastName, 120);
  const fullName = clean(body.fullName, 200) || [firstName, lastName].filter(Boolean).join(" ").trim();
  const phone = clean(body.phone, 60);
  const email = clean(body.email, 160);
  const service = clean(body.service, 160) || "General Consultation";
  const message = clean(body.message, 2500);
  const sourceForm = clean(body.sourceForm, 100) || "website";
  const calculatorSummary = clean(body.calculatorSummary, 1000);

  if (!fullName || (!phone && !email)) {
    return NextResponse.json(
      { ok: false, error: "Please provide your name and either a phone/WhatsApp number or email." },
      { status: 400 }
    );
  }

  const attr = body.attribution ?? {};
  const timestamp = new Date().toISOString();

  const sheetPayload = {
    timestamp,
    fullName,
    firstName,
    lastName,
    phone,
    email,
    service,
    message,
    calculatorSummary,
    sourceForm,
    utm_source: clean(attr.utm_source, 120),
    utm_medium: clean(attr.utm_medium, 120),
    utm_campaign: clean(attr.utm_campaign, 160),
    utm_term: clean(attr.utm_term, 160),
    utm_content: clean(attr.utm_content, 160),
    gclid: clean(attr.gclid, 200),
    fbclid: clean(attr.fbclid, 200),
    landingPage: clean(attr.landingPage, 500),
    pageUrl: clean(attr.pageUrl, 500),
    referrer: clean(attr.referrer, 500),
    sheetUrl: process.env.GOOGLE_SHEETS_URL || siteSettings.googleSheets.sheetUrl,
    sheetTabName: siteSettings.googleSheets.sheetTabName || "Leads",
  };

  const webhookUrl =
    process.env.GOOGLE_SHEETS_WEBHOOK_URL || siteSettings.googleSheets.webhookUrl;

  let savedToSheets = false;

  if (webhookUrl) {
    try {
      const sheetRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(sheetPayload),
        redirect: "follow",
      });

      if (!sheetRes.ok) {
        return NextResponse.json(
          { ok: false, error: "Could not record your inquiry right now. Please try WhatsApp below." },
          { status: 502 }
        );
      }
      savedToSheets = true;
    } catch {
      return NextResponse.json(
        { ok: false, error: "Network error while submitting your inquiry. Please try WhatsApp below." },
        { status: 502 }
      );
    }
  }

  // Optional Resend email notification if configured in Vercel env vars
  const resendApiKey = process.env.RESEND_API_KEY;
  const recipientEmail = siteSettings.leadCapture.notificationEmail || siteContact.email;
  if (resendApiKey && recipientEmail) {
    try {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || "Kahkashan Leads <onboarding@resend.dev>",
          to: [recipientEmail],
          subject: `New Dubai Lead: ${service} — ${fullName}`,
          text: [
            `Name: ${fullName}`,
            `Phone/WhatsApp: ${phone || "N/A"}`,
            `Email: ${email || "N/A"}`,
            `Service: ${service}`,
            `Source Form: ${sourceForm}`,
            calculatorSummary ? `Calculator Summary: ${calculatorSummary}` : "",
            `Message: ${message || "N/A"}`,
            "",
            `UTM Source: ${sheetPayload.utm_source || "direct"}`,
            `UTM Medium: ${sheetPayload.utm_medium || "-"}`,
            `UTM Campaign: ${sheetPayload.utm_campaign || "-"}`,
            `GCLID: ${sheetPayload.gclid || "-"}`,
            `Page URL: ${sheetPayload.pageUrl || "-"}`,
          ]
            .filter(Boolean)
            .join("\n"),
        }),
      });
    } catch {
      // Do not fail lead capture if optional email alert fails
    }
  }

  const waLines = [
    `Hello Kahkashan, I submitted an inquiry on ${siteContact.website}.`,
    `Name: ${fullName}`,
    `Service: ${service}`,
    phone ? `Phone: ${phone}` : "",
    email ? `Email: ${email}` : "",
    calculatorSummary ? `Setup Scope: ${calculatorSummary}` : "",
    message ? `Details: ${message}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappRedirectUrl = `${siteContact.whatsappHref}?text=${encodeURIComponent(waLines)}`;

  return NextResponse.json({
    ok: true,
    savedToSheets,
    whatsappRedirectUrl,
    whatsappMode: siteSettings.leadCapture.whatsappAfterSubmit,
  });
}
