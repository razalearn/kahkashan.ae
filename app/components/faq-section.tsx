"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import type { SiteFaq } from "@/lib/site-faqs";

type FaqSectionProps = {
  faqs: SiteFaq[];
  title?: string;
  description?: string;
  eyebrow?: string;
  showIntro?: boolean;
};

export function FaqSection({
  faqs,
  title = "Frequently Asked Questions",
  description = "Quick answers on business setup, visas, attestation, and our services across the UAE.",
  eyebrow = "Query Index",
  showIntro = true,
}: FaqSectionProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const accordion = (
    <div className={`space-y-3 ${showIntro ? "" : "max-w-3xl mx-auto"}`}>
      {faqs.map((faq, index) => {
        const isOpen = openFaqIndex === index;
        return (
          <div key={faq.q} className="glass-card glass-card-hover gold-border-card rounded-xl border border-brand-gold/15 overflow-hidden">
            <button
              type="button"
              onClick={() => setOpenFaqIndex(isOpen ? null : index)}
              aria-expanded={isOpen}
              className="w-full flex items-start justify-between gap-4 p-5 sm:p-6 text-left hover:bg-brand-gold/5 transition-colors"
            >
              <h3 className="text-base font-bold text-foreground flex items-start gap-2.5 flex-1 min-w-0">
                <span className="text-brand-gold-lighter font-semibold shrink-0">Q.</span>
                <span>{faq.q}</span>
              </h3>
              <ChevronDown
                className={`w-5 h-5 text-brand-gold shrink-0 mt-0.5 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <p className="text-foreground/60 text-xs sm:text-sm leading-relaxed px-6 pb-5 sm:pb-6 pl-11 sm:pl-12 border-t border-foreground/10 pt-4">
                    {faq.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );

  if (!showIntro) {
    return accordion;
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start lg:items-center">
      <div className="text-center max-w-md mx-auto lg:px-4">
        <h2 className="text-xs font-bold text-brand-violet-light tracking-widest uppercase mb-3 flex items-center justify-center gap-2">
          <HelpCircle className="w-4.5 h-4.5 text-brand-violet-light" aria-hidden="true" />
          {eyebrow}
        </h2>
        <p className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight mb-4">{title}</p>
        <p className="text-foreground/60 text-sm leading-relaxed">{description}</p>
      </div>
      {accordion}
    </div>
  );
}
