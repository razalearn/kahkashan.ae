"use client";

import { motion } from "framer-motion";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { StaggerItem, StaggerReveal } from "@/components/ui/stagger-reveal";
import { membershipIntro, membershipPlans } from "@/lib/site-membership";

type MembershipSectionProps = {
  showIntro?: boolean;
  className?: string;
};

export function MembershipSection({ showIntro = true, className = "" }: MembershipSectionProps) {
  return (
    <section id="membership" className={className}>
      <div className="max-w-7xl mx-auto px-6">
        {showIntro && (
          <ScrollReveal className="mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold mb-3">
              {membershipIntro.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight mb-4">
              {membershipIntro.title}
            </h2>
            <p className="text-foreground/60 text-base max-w-xl">{membershipIntro.description}</p>
          </ScrollReveal>
        )}
        <StaggerReveal className="grid grid-cols-1 md:grid-cols-3 gap-8" stagger={0.12}>
          {membershipPlans.map((plan) => (
            <StaggerItem key={plan.name}>
              <motion.div
                whileHover={{ y: -8, scale: plan.featured ? 1.02 : 1.01 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className={`interactive-card rounded-xl p-8 border relative overflow-hidden h-full ${
                  plan.featured
                    ? "glass-card glass-card-hover gold-border-card bg-gradient-to-br from-dark-card to-background border-brand-gold shadow-lg shadow-brand-gold/10"
                    : "glass-card glass-card-hover gold-border-card border-brand-gold/15"
                }`}
              >
                {plan.featured && (
                  <span className="absolute top-4 right-4 bg-brand-gold text-black text-[0.68rem] font-bold uppercase tracking-wider px-2.5 py-1 rounded">
                    Most Popular
                  </span>
                )}
                <div className="text-3xl mb-4">{plan.crown}</div>
                <h3 className="text-2xl font-bold text-brand-gold mb-3">{plan.name}</h3>
                <p className="text-sm text-foreground/60 leading-relaxed mb-6">{plan.tagline}</p>
                <ul className="space-y-2.5">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="text-sm text-foreground/75 pl-5 relative before:content-['✦'] before:absolute before:left-0 before:text-brand-gold before:text-[0.6rem] before:top-0.5"
                    >
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
