"use client";

import { useMemo, useState } from "react";
import { Building2, CheckCircle2, Clock, FileCheck2, MapPin } from "lucide-react";
import { LeadCaptureForm } from "./lead-capture-form";

const JURISDICTIONS = [
  { id: "mainland", label: "Dubai Mainland (DED)", timeline: "2–4 weeks (activity dependent)" },
  { id: "freezone", label: "UAE Free Zone (JAFZA, DMCC, Meydan, RAKEZ)", timeline: "5–10 business days" },
  { id: "unsure", label: "Not Sure — Recommend Best Option", timeline: "Tailored comparison in 24 hrs" },
] as const;

const ACTIVITIES = [
  "Consultancy & Professional Services",
  "General / Commercial Trading",
  "E-Commerce & Online Retail",
  "IT, Software & Media",
  "Restaurant, Café & Food Business",
  "Clinic, Salon & Regulated Activity",
] as const;

const VISA_TIERS = ["0 Visas", "1–2 Visas", "3–5 Visas", "6+ Visas"] as const;

const OFFICE_OPTIONS = [
  "Flexi-Desk / Virtual Package",
  "Serviced / Shared Office",
  "Physical Office or Shop (Ejari)",
] as const;

export function CostCalculatorClient() {
  const [jurisdiction, setJurisdiction] = useState<(typeof JURISDICTIONS)[number]["id"]>("mainland");
  const [activity, setActivity] = useState<string>(ACTIVITIES[0]);
  const [visas, setVisas] = useState<string>(VISA_TIERS[1]);
  const [office, setOffice] = useState<string>(OFFICE_OPTIONS[0]);

  const selectedJurisdiction = useMemo(
    () => JURISDICTIONS.find((j) => j.id === jurisdiction) ?? JURISDICTIONS[0],
    [jurisdiction]
  );

  const authorityRequirements = useMemo(() => {
    const items: string[] = [];
    if (jurisdiction === "mainland") {
      items.push("Dubai Economy (DED) initial approval & trade name reservation");
      items.push("Notarized Memorandum of Association (MOA) / LSA agreement");
    } else if (jurisdiction === "freezone") {
      items.push("Free Zone authority registration & e-channel / establishment card");
      items.push("Shareholder passport & corporate KYC documentation");
    } else {
      items.push("Side-by-side DED Mainland vs Free Zone fee & visa comparison");
    }

    if (
      activity.includes("Restaurant") ||
      activity.includes("Clinic") ||
      office.includes("Ejari")
    ) {
      items.push("Dubai Municipality, Civil Defence, or sector regulatory approvals");
    }

    if (visas !== "0 Visas") {
      items.push(`${visas} residency quota, medical fitness & Emirates ID coordination`);
    }

    items.push("MOJ legal translation & MOFA attestation where foreign documents apply");
    return items;
  }, [jurisdiction, activity, visas, office]);

  const summaryString = `${selectedJurisdiction.label} | ${activity} | ${visas} | ${office}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      <div className="lg:col-span-7 glass-card rounded-2xl border border-brand-gold/25 p-6 sm:p-8 space-y-7">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-gold mb-2">
            Step 1 — Jurisdiction
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {JURISDICTIONS.map((item) => {
              const active = jurisdiction === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setJurisdiction(item.id)}
                  className={`text-left rounded-xl p-4 border transition-colors ${
                    active
                      ? "bg-brand-gold/15 border-brand-gold text-foreground"
                      : "border-foreground/15 hover:border-brand-gold/45 text-foreground/75"
                  }`}
                >
                  <p className="text-sm font-bold leading-snug mb-1">{item.label}</p>
                  <p className="text-xs text-foreground/55">{item.timeline}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-gold mb-2">
            Step 2 — Business Activity
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {ACTIVITIES.map((item) => {
              const active = activity === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setActivity(item)}
                  className={`text-left rounded-lg px-4 py-3 text-sm font-medium border transition-colors ${
                    active
                      ? "bg-brand-gold text-black border-brand-gold font-bold"
                      : "border-foreground/15 hover:border-brand-gold/45 text-foreground/80"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-gold mb-2">
              Step 3 — Visa Quota Needed
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {VISA_TIERS.map((tier) => {
                const active = visas === tier;
                return (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setVisas(tier)}
                    className={`rounded-lg px-3 py-2.5 text-xs sm:text-sm font-semibold border transition-colors ${
                      active
                        ? "bg-brand-gold text-black border-brand-gold"
                        : "border-foreground/15 hover:border-brand-gold/45 text-foreground/80"
                    }`}
                  >
                    {tier}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-gold mb-2">
              Step 4 — Workspace Type
            </p>
            <div className="space-y-2">
              {OFFICE_OPTIONS.map((opt) => {
                const active = office === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setOffice(opt)}
                    className={`w-full text-left rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium border transition-colors ${
                      active
                        ? "bg-brand-gold text-black border-brand-gold font-bold"
                        : "border-foreground/15 hover:border-brand-gold/45 text-foreground/80"
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-brand-gold/25 bg-section-muted/70 p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-extrabold uppercase tracking-[0.14em] text-brand-gold flex items-center gap-2">
              <FileCheck2 className="w-4 h-4" aria-hidden="true" />
              Your Estimated Setup Scope
            </h2>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground/70">
              <Clock className="w-3.5 h-3.5 text-brand-gold" aria-hidden="true" />
              {selectedJurisdiction.timeline}
            </span>
          </div>
          <ul className="space-y-2">
            {authorityRequirements.map((req) => (
              <li key={req} className="flex items-start gap-2 text-xs sm:text-sm text-foreground/80">
                <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="lg:col-span-5 glass-card rounded-2xl border border-brand-gold/30 p-6 sm:p-8 space-y-5 lg:sticky lg:top-28">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold mb-2">
            Exact Government &amp; Service Quote
          </p>
          <h2 className="text-2xl font-extrabold text-foreground tracking-tight mb-2">
            Get Your Tailored Breakdown
          </h2>
          <p className="text-xs sm:text-sm text-foreground/65 leading-relaxed">
            Authority fees vary by activity code and free zone promotion. Share your WhatsApp or email to receive an itemized quotation from our Karama, Dubai team.
          </p>
        </div>

        <div className="rounded-lg border border-brand-gold/20 bg-section-muted/70 px-3.5 py-2.5 text-xs text-foreground/80 space-y-1">
          <p className="font-bold text-brand-gold flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
            Selected Scope
          </p>
          <p>{summaryString}</p>
        </div>

        <LeadCaptureForm
          sourceForm="cost-calculator"
          defaultService="Company Formation (Mainland / Free Zone)"
          calculatorSummary={summaryString}
          submitLabel="Get My Custom Cost Breakdown"
        />

        <p className="text-[0.72rem] text-foreground/50 flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-brand-gold shrink-0" aria-hidden="true" />
          Prepared by Kahkashan Businessmen Services L.L.C · Karama, Dubai
        </p>
      </div>
    </div>
  );
}
