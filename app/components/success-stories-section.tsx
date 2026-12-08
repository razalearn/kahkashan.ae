"use client";

import { motion } from "framer-motion";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { StaggerItem, StaggerReveal } from "@/components/ui/stagger-reveal";
import { successStories, successStoriesIntro } from "@/lib/site-success-stories";

type SuccessStoriesSectionProps = {
  showIntro?: boolean;
  className?: string;
};

export function SuccessStoriesSection({ showIntro = true, className = "" }: SuccessStoriesSectionProps) {
  return (
    <section id="testimonials" className={className}>
      <div className="max-w-7xl mx-auto px-6">
        {showIntro && (
          <ScrollReveal className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold text-brand-orange tracking-widest uppercase mb-3">
              {successStoriesIntro.eyebrow}
            </h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight mb-4">
              {successStoriesIntro.title}
            </p>
            <p className="text-foreground/60 text-sm sm:text-base">{successStoriesIntro.description}</p>
          </ScrollReveal>
        )}
        <StaggerReveal className="grid grid-cols-1 md:grid-cols-3 gap-8" stagger={0.12}>
          {successStories.map((story) => (
            <StaggerItem key={story.name}>
              <motion.div
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.99 }}
                className="glass-card glass-card-hover gold-border-card interactive-card rounded-xl p-8 border border-brand-gold/15 flex flex-col justify-between h-full"
              >
                <div>
                  <div className="flex gap-1 text-brand-orange mb-6">{"★".repeat(5)}</div>
                  <p className="text-foreground/75 text-sm italic leading-relaxed mb-6">
                    &ldquo;{story.quote}&rdquo;
                  </p>
                </div>
                <div className="border-t border-foreground/10 pt-4 flex items-center justify-between">
                  <h4 className="text-sm font-bold text-foreground">{story.name}</h4>
                  <div className="text-xs font-bold text-foreground/45 bg-foreground/5 px-2 py-1 rounded">
                    {story.badge}
                  </div>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
