"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

type MotionButtonVariant = "primary" | "secondary";

type MotionButtonProps = {
  href: string;
  variant?: MotionButtonVariant;
  className?: string;
  children: ReactNode;
  external?: boolean;
};

const variantClass: Record<MotionButtonVariant, string> = {
  primary: "btn-motion btn-motion-primary",
  secondary: "btn-motion btn-motion-secondary",
};

const motionProps = {
  whileHover: { y: -3, scale: 1.02 },
  whileTap: { scale: 0.96, y: 0 },
  transition: { type: "spring" as const, stiffness: 420, damping: 24 },
};

function ButtonContent({ children }: { children: ReactNode }) {
  return (
    <>
      <span className="btn-motion-shine" aria-hidden="true" />
      <span className="relative z-10 inline-flex items-center justify-center gap-2">{children}</span>
    </>
  );
}

export function MotionButton({
  href,
  variant = "primary",
  className = "",
  children,
  external,
}: MotionButtonProps) {
  const cls = `${variantClass[variant]} ${className}`.trim();

  if (external || href.startsWith("http")) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cls}
        {...motionProps}
      >
        <ButtonContent>{children}</ButtonContent>
      </motion.a>
    );
  }

  if (href.startsWith("#")) {
    return (
      <motion.a href={href} className={cls} {...motionProps}>
        <ButtonContent>{children}</ButtonContent>
      </motion.a>
    );
  }

  const MotionLink = motion.create(Link);

  return (
    <MotionLink href={href} className={cls} {...motionProps}>
      <ButtonContent>{children}</ButtonContent>
    </MotionLink>
  );
}
