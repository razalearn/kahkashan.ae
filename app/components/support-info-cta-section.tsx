"use client";

import Link from "next/link";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { siteContact } from "@/lib/site-contact";

type CtaButton = {
  label: string;
  href: string;
  variant: "gold" | "outline-gold";
  external?: boolean;
};

type SupportInfoCtaSectionProps = {
  title: string;
  description: string;
  showAvailability?: boolean;
  buttons: CtaButton[];
  className?: string;
};

export function SupportInfoCtaSection({
  title,
  description,
  showAvailability = true,
  buttons,
  className = "",
}: SupportInfoCtaSectionProps) {
  return (
    <section className={`support-info-cta${className ? ` ${className}` : ""}`}>
      <ScrollReveal className="support-info-cta-inner">
        <div className="support-info-block">
          <h2>{title}</h2>
          <p>{description}</p>
          {showAvailability ? <p className="avail">Availability: {siteContact.hours}</p> : null}
          <div className="support-cta-actions">
            {buttons.map((button) => {
              const className = button.variant === "outline-gold" ? "btn btn-outline-gold" : "btn btn-gold";
              const content = (
                <>
                  {button.label}
                  <span className="arrow" aria-hidden="true">
                    →
                  </span>
                </>
              );

              return button.external ? (
                <a
                  key={button.href + button.label}
                  href={button.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={className}
                >
                  {content}
                </a>
              ) : (
                <Link key={button.href + button.label} href={button.href} className={className}>
                  {content}
                </Link>
              );
            })}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
