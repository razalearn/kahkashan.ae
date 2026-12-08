"use client";

import { motion } from "framer-motion";
import type { ElementType, ReactNode } from "react";

type HeroFadeUpProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: ElementType;
};

export function HeroFadeUp({ children, className = "", delay = 0, as = "div" }: HeroFadeUpProps) {
  const MotionTag = motion.create(as);

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </MotionTag>
  );
}

type HeroFadeUpActionsProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function HeroFadeUpActions({ children, className = "", delay = 0.3 }: HeroFadeUpActionsProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay }}
    >
      {children}
    </motion.div>
  );
}

type AnimatedHeroContentProps = {
  wrapperClassName?: string;
  eyebrow?: string;
  eyebrowClassName?: string;
  title: ReactNode;
  titleClassName?: string;
  description?: ReactNode;
  descriptionClassName?: string;
  actions?: ReactNode;
  actionsClassName?: string;
  actionsDelay?: number;
  align?: "center" | "start";
};

export function AnimatedHeroContent({
  wrapperClassName = "",
  eyebrow,
  eyebrowClassName = "",
  title,
  titleClassName = "",
  description,
  descriptionClassName = "",
  actions,
  actionsClassName = "",
  actionsDelay = 0.3,
  align = "center",
}: AnimatedHeroContentProps) {
  const alignClass = align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <div className={wrapperClassName}>
      <div className={`flex flex-col ${alignClass}`}>
        {eyebrow ? (
          <HeroFadeUp as="p" delay={0} className={eyebrowClassName}>
            {eyebrow}
          </HeroFadeUp>
        ) : null}
        <HeroFadeUp as="h1" delay={0.1} className={titleClassName}>
          {title}
        </HeroFadeUp>
        {description ? (
          <HeroFadeUp as="p" delay={0.2} className={descriptionClassName}>
            {description}
          </HeroFadeUp>
        ) : null}
        {actions ? (
          <HeroFadeUpActions className={actionsClassName} delay={actionsDelay}>
            {actions}
          </HeroFadeUpActions>
        ) : null}
      </div>
    </div>
  );
}
