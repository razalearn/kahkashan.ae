"use client";

import Image from "next/image";
import { siteLogos } from "@/lib/site-brand";
import { useTheme } from "./theme-toggle";

type SiteLogoProps = {
  className?: string;
  width?: number;
  height?: number;
};

export function SiteLogo({
  className = "w-9 h-9 object-contain shrink-0",
  width = 36,
  height = 36,
}: SiteLogoProps) {
  const { theme, mounted } = useTheme();
  const src = !mounted || theme === "dark" ? siteLogos.dark : siteLogos.light;

  return (
    <Image
      src={src}
      alt={siteLogos.alt}
      width={width}
      height={height}
      className={className}
    />
  );
}
