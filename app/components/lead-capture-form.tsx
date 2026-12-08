"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { siteSettings } from "@/config/site-settings";
import { siteContact } from "@/lib/site-contact";
import { getAttribution, pushMarketingEvent } from "@/lib/tracking";

const SERVICE_OPTIONS = [
  "Company Formation (Mainland / Free Zone)",
  "UAE Golden Visa & Residency",
  "Visa PRO Services (Employment / Family / Investor)",
  "Notary & MOFA Attestation",
  "MOJ-Certified Legal Translation",
  "UAE Government Approvals & Permits",
  "Legal Case Assistance",
  "Kahkashan+ Membership",
  "General Consultation",
] as const;

type LeadCaptureFormProps = {
  sourceForm: string;
  defaultService?: string;
  calculatorSummary?: string;
  variant?: "support" | "card";
  submitLabel?: string;
};

type FormStatus = "idle" | "submitting" | "success" | "error";

export function LeadCaptureForm({
  sourceForm,
  defaultService = SERVICE_OPTIONS[0],
  calculatorSummary = "",
  variant = "card",
  submitLabel = "Request Free Consultation",
}: LeadCaptureFormProps) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [selectedService, setSelectedService] = useState(defaultService);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = new FormData(form);
    const firstName = String(data.get("firstName") ?? "").trim();
    const lastName = String(data.get("lastName") ?? "").trim();
    const fullName = String(data.get("fullName") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const service = String(data.get("service") ?? selectedService).trim();
    const message = String(data.get("message") ?? "").trim();
    const companyWebsite = String(data.get("companyWebsite") ?? "").trim();

    try {
      const attribution = getAttribution();
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          lastName,
          fullName,
          phone,
          email,
          service,
          message,
          sourceForm,
          calculatorSummary,
          companyWebsite,
          attribution,
        }),
      });

      const result = (await response.json()) as {
        ok?: boolean;
        error?: string;
        whatsappRedirectUrl?: string;
      };

      if (!response.ok || !result.ok) {
        setStatus("error");
        setErrorMsg(result.error || "Unable to submit right now. Please message us on WhatsApp.");
        return;
      }

      pushMarketingEvent("generate_lead", {
        service,
        source_form: sourceForm,
        utm_source: attribution.utm_source || "direct",
        utm_campaign: attribution.utm_campaign || "none",
      });

      const redirectUrl = result.whatsappRedirectUrl || "";
      setWhatsappUrl(redirectUrl);
      setStatus("success");
      form.reset();

      if (siteSettings.leadCapture.whatsappAfterSubmit === "auto" && redirectUrl) {
        setTimeout(() => {
          window.open(redirectUrl, "_blank", "noopener,noreferrer");
        }, 900);
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again or reach us directly on WhatsApp.");
    }
  };

  if (status === "success") {
    const showWhatsappBtn =
      siteSettings.leadCapture.whatsappAfterSubmit !== "none" && Boolean(whatsappUrl);

    return (
      <div
        className={
          variant === "support"
            ? "support-fields support-success"
            : "glass-card rounded-2xl border border-brand-gold/30 p-7 sm:p-8 text-center space-y-4"
        }
      >
        <div className="flex justify-center">
          <CheckCircle2 className="w-11 h-11 text-brand-gold" aria-hidden="true" />
        </div>
        <h3 className="text-xl sm:text-2xl font-extrabold text-brand-gold">
          Inquiry Received
        </h3>
        <p className="text-sm sm:text-base text-foreground/75 leading-relaxed max-w-md mx-auto">
          Thank you. Our Dubai specialist team in Karama has received your details and will respond within one business day.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          {showWhatsappBtn ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                pushMarketingEvent("whatsapp_click", {
                  location: `${sourceForm}_post_submit`,
                  service: selectedService,
                })
              }
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] px-5 py-3 text-sm font-bold text-white transition-colors w-full sm:w-auto"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              Continue on WhatsApp
            </a>
          ) : null}
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-brand-gold/35 hover:border-brand-gold px-5 py-3 text-sm font-semibold text-foreground hover:text-brand-gold transition-colors w-full sm:w-auto"
          >
            Send Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  const inputClass =
    variant === "support"
      ? undefined
      : "w-full rounded-lg border border-foreground/15 bg-background/85 px-4 py-3 text-sm text-foreground placeholder:text-foreground/45 focus:outline-none focus:border-brand-gold transition-colors";

  return (
    <form
      className={variant === "support" ? "support-fields" : "space-y-4 text-left"}
      onSubmit={handleSubmit}
    >
      {/* Anti-spam honeypot */}
      <input
        type="text"
        name="companyWebsite"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      {variant === "support" ? (
        <div className="support-row">
          <input
            type="text"
            name="firstName"
            placeholder="First Name *"
            required
            autoComplete="given-name"
          />
          <input
            type="text"
            name="lastName"
            placeholder="Last Name *"
            required
            autoComplete="family-name"
          />
        </div>
      ) : (
        <input
          type="text"
          name="fullName"
          placeholder="Your Full Name *"
          required
          autoComplete="name"
          className={inputClass}
        />
      )}

      <div className={variant === "support" ? "support-row" : "grid grid-cols-1 sm:grid-cols-2 gap-4"}>
        <input
          type="tel"
          name="phone"
          placeholder="Phone / WhatsApp (+971...) *"
          required
          autoComplete="tel"
          className={inputClass}
        />
        <input
          type="email"
          name="email"
          placeholder="Email Address *"
          required
          autoComplete="email"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor={`service-${sourceForm}`} className="sr-only">
          Service Required
        </label>
        <select
          id={`service-${sourceForm}`}
          name="service"
          value={selectedService}
          onChange={(e) => setSelectedService(e.target.value)}
          className={inputClass}
        >
          {SERVICE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <textarea
        name="message"
        placeholder={
          calculatorSummary
            ? "Any extra notes (preferred free zone, timeline, or questions)..."
            : "Tell us briefly what you need (e.g., Mainland LLC, Golden Visa, MOFA attestation)..."
        }
        rows={variant === "support" ? 5 : 3}
        className={inputClass}
      />

      {errorMsg ? (
        <div className="text-sm text-red-500 flex flex-col gap-2">
          <p>{errorMsg}</p>
          <a
            href={`${siteContact.whatsappHref}?text=${encodeURIComponent(siteContact.defaultWhatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-[#25D366] hover:underline"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            Message us directly on WhatsApp instead
          </a>
        </div>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className={
          variant === "support"
            ? "btn btn-gold"
            : "w-full inline-flex items-center justify-center gap-2 rounded-lg bg-brand-gold hover:bg-brand-violet-light px-6 py-3.5 text-sm font-bold text-black transition-colors disabled:opacity-60"
        }
      >
        {status === "submitting" ? "Submitting..." : submitLabel}
        {variant === "card" ? <ArrowRight className="w-4 h-4" aria-hidden="true" /> : null}
      </button>
    </form>
  );
}
