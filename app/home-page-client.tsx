"use client";

import React from "react";
import { HeroNetworkCanvas } from "./components/hero-network-canvas";
import { BlogPostCard, type BlogPostSummary } from "./components/blog-post-card";
import { LeadCaptureForm } from "./components/lead-capture-form";
import { SuccessStoriesSection } from "./components/success-stories-section";
import { SiteFooter } from "./components/site-footer";
import { SiteHeader, useHeaderOffset } from "./components/site-header";
import { siteImages } from "@/lib/site-images";
import { siteContact, siteTrust } from "@/lib/site-contact";
import { pushMarketingEvent } from "@/lib/tracking";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MotionButton } from "@/components/ui/motion-button";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { StaggerItem, StaggerReveal } from "@/components/ui/stagger-reveal";
import {
  ChevronRight,
  ArrowRight,
  Building2,
  Calculator,
  Languages,
  MapPin,
  MessageCircle,
  Phone,
  Scale,
  Briefcase,
  Stamp,
  CarFront,
  Bitcoin,
  Ship,
  ShieldCheck,
  Radio,
  Plane,
  Gem,
  Trophy,
  Landmark,
  Cpu,
  Factory,
  Clapperboard,
  BadgeCheck,
  type LucideIcon,
} from "lucide-react";

const partnerLogos: { name: string; icon: LucideIcon }[] = [
  { name: "JAFZA", icon: Ship },
  { name: "DMCC", icon: Gem },
  { name: "DAFZA", icon: Plane },
  { name: "RAKEZ", icon: Building2 },
  { name: "Meydan Free Zone", icon: Trophy },
  { name: "Dubai DED", icon: Landmark },
  { name: "Dubai Silicon Oasis", icon: Cpu },
  { name: "Ajman Free Zone", icon: Factory },
  { name: "SHAMS", icon: Clapperboard },
  { name: "Golden Visa", icon: BadgeCheck },
];

const services = [
  {
    icon: Building2,
    title: "Company Formation",
    image: siteImages.services.companyFormation,
    imageAlt: "Dubai downtown skyline and corporate towers",
    body: "Mainland, free zone, and offshore setup across the UAE — from structure selection and trade licensing to shareholder documentation and your first operational day.",
    tags: ["Mainland", "Free Zone", "Offshore"],
    href: "/services/company-formation",
  },
  {
    icon: Briefcase,
    title: "Visa PRO Services",
    image: "/customer-service-support-solution-businessman-offering-digital-support-with-global-communication-icons-contact-us-page-online-helpdesk-247-service-ai-chatbot-email-ai-assistance.jpg",
    imageAlt: "UAE visa PRO services and processing in Dubai",
    body: "Comprehensive PRO support for employment, investor, family, and Golden Visa applications — managing documentation, government submissions, renewals, and Emirates ID processing across the UAE.",
    tags: ["Employment Visa", "Golden Visa", "Family Visa"],
    href: "/services/pro-services",
  },
  {
    icon: Languages,
    title: "Translation, Editing & Proofreading",
    image: siteImages.services.translation,
    imageAlt: "Legal translation and certified document services",
    body: "Certified legal translation for contracts, court files, and government paperwork. Business translation for corporate and marketing materials. Expert editing and proofreading for presentations and documents.",
    tags: ["Legal Translation", "Business", "Proofreading"],
    href: "/services/translation",
  },
  {
    icon: Scale,
    title: "Legal Case Assistance",
    image: "/attractive-young-lawyer-office-business-woman-lawyers-discussing-contract-papers-with-brass-scale-wooden-desk-office-law-legal-services-advice-justice-real-estate-concept.jpg",
    imageAlt: "Legal case assistance and compliance advisory in Dubai",
    body: "Structured legal case assistance for commercial disputes, contract matters, labour issues, and regulatory compliance — coordinating documentation and authority correspondence across the UAE.",
    tags: ["Tax Compliance", "Disputes", "Labour Matters"],
    href: "/services/legal-assistance",
  },
  {
    icon: Stamp,
    title: "Notary & Attestation Services",
    image: siteImages.services.attestation,
    imageAlt: "Official documents prepared for notary and MOFA attestation",
    body: "Comprehensive notary, MOFA, embassy legalization, and document authentication for personal, educational, commercial, and corporate use in the UAE and abroad.",
    tags: ["Notary", "MOFA", "Attestation"],
    href: "/services/notary-attestation",
  },
  {
    icon: ShieldCheck,
    title: "Government Approvals",
    image: "/government%20approvals.jpg",
    imageAlt: "UAE government approvals and regulatory liaison services",
    body: "Professional government liaison for permits, licenses, clearances, and NOCs across UAE authorities — municipality, civil defence, immigration, healthcare, and industry-specific approvals.",
    tags: ["Permits", "NOCs", "Regulatory"],
    href: "/services/approvals",
  },
];

const authorities = [
  { abbr: "RTA", icon: CarFront, name: "RTA & DCAA", desc: "Transport & Aviation approvals" },
  { abbr: "VARA", icon: Bitcoin, name: "Virtual Assets Regulatory Authority", desc: "Virtual assets & crypto compliance" },
  { abbr: "DM", icon: Building2, name: "Dubai Municipality & RERA", desc: "Civic & real estate approvals" },
  { abbr: "DXB", icon: Ship, name: "Customs, Port & Maritime Authority", desc: "Trade & logistics compliance" },
  { abbr: "DXP", icon: ShieldCheck, name: "Dubai Police & SIRA", desc: "Security regulations & clearances" },
  { abbr: "TDRA", icon: Radio, name: "TDRA & DHA", desc: "Telecom & health authority submissions" },
];

const visaTypes = [
  { name: "Golden Visa — 10-Year UAE Residency", badge: "10 Years", desc: "For professionals, investors, and innovators" },
  { name: "Investor & Partner Visas", badge: null, desc: null },
  { name: "Employment Visas", badge: null, desc: null },
  { name: "Family Visas", badge: null, desc: null },
];

type HomePageClientProps = {
  latestPosts?: BlogPostSummary[];
};

export default function HomePageClient({ latestPosts = [] }: HomePageClientProps) {
  const headerOffset = useHeaderOffset();

  return (
    <div className="relative min-h-screen bg-background text-foreground font-sans selection:bg-cosmic-gold selection:text-deep-space-navy">
      {/* BACKGROUND GRAPHICS — subtle accents; grid only in day mode */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-brand-violet/10 blur-[150px] animate-pulse-slow dark:hidden" />
        <div className="absolute top-[30%] right-[-10%] w-[60%] h-[60%] rounded-full bg-brand-cyan/80% opacity-5 blur-[180px] animate-pulse-slow dark:hidden" style={{ animationDelay: "2s" }} />
        <div className="absolute bottom-[10%] left-[20%] w-[45%] h-[45%] rounded-full bg-brand-orange/10 blur-[130px] animate-pulse-slow dark:hidden" style={{ animationDelay: "4s" }} />
      </div>

      <SiteHeader />

      {/* HERO */}
      <section
        id="hero"
        className={`hero-section relative flex flex-col items-center justify-center overflow-hidden transition-[padding] duration-300 ${headerOffset}`}
      >
        <div className="hero-bg" aria-hidden="true">
          <div className="hero-bg-photo">
            <Image
              src="/business-people-casual-meeting.jpg"
              alt=""
              fill
              priority
              quality={75}
              sizes="100vw"
              className="hero-bg-photo-img object-cover object-[center_35%]"
            />
          </div>
          <HeroNetworkCanvas className="hero-bg-network" />
          <div className="hero-bg-photo-scrim" />
          <div className="hero-bg-base" />
          <div className="hero-bg-aurora" />
          <div className="hero-bg-orb hero-bg-orb-1" />
          <div className="hero-bg-orb hero-bg-orb-2" />
          <div className="hero-bg-orb hero-bg-orb-3" />
          <div className="hero-bg-ring" />
          <div className="hero-bg-sweep" />
          <div className="hero-bg-shine" />
          <div className="hero-bg-particles" />
          <div className="hero-bg-noise" />
          <div className="hero-bg-fade" />
        </div>

        <div className="hero-content relative z-10 w-full max-w-3xl mx-auto px-6 sm:px-10 lg:px-16 py-10 md:py-14 text-center">
          <div className="flex flex-col items-center gap-6 sm:gap-7 md:gap-8">
            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, type: "spring", stiffness: 260, damping: 22 }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
            >
              <a
                href={siteTrust.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-trust-badge inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 transition-colors duration-300"
              >
                <span className="flex items-center gap-0.5 text-brand-gold text-sm leading-none" aria-hidden="true">
                  {Array.from({ length: siteTrust.stars }).map((_, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 + i * 0.06, type: "spring", stiffness: 400 }}
                    >
                      ★
                    </motion.span>
                  ))}
                </span>
                <span className="text-xs sm:text-sm text-foreground/95 whitespace-nowrap">
                  <span className="font-bold text-foreground">{siteTrust.ratingLabel}</span>
                  <span className="text-foreground/60 mx-1.5">•</span>
                  <span className="font-semibold text-[#00B67A]">{siteTrust.platform}</span>
                </span>
              </a>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="hero-headline text-2xl sm:text-3xl lg:text-[2.75rem] font-extrabold tracking-tight leading-[1.15] max-w-2xl mx-auto"
            >
              <span className="block sm:whitespace-nowrap">Trusted for Business.</span>
              <span className="block">Trusted for Legal Solutions.</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto pt-1"
            >
              <MotionButton href="#contact" variant="primary">
                Start Your Business <ChevronRight className="w-5 h-5" />
              </MotionButton>
              <MotionButton href="#services" variant="secondary">
                Explore Services
              </MotionButton>
            </motion.div>
          </div>
        </div>

          {/* Hero image + stat cards — hidden for now
          <div className="w-full max-w-xl flex flex-col gap-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-brand-gold/25 shadow-2xl shadow-brand-gold/10"
            >
              <Image
                src={siteImages.hero.src}
                alt={siteImages.hero.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-space-navy/70 via-deep-space-navy/20 to-transparent dark:from-deep-space-navy/80" />
              <div className="absolute top-4 left-4 bg-brand-gold text-black text-[0.65rem] font-bold uppercase tracking-wider px-3 py-1.5 rounded">
                Dubai · UAE Licensed Support
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-starlight-white text-sm font-semibold">Trusted corporate services partner</p>
                <p className="text-starlight-white/75 text-xs mt-1">Setup · Compliance · Visa · Translation</p>
              </div>
            </motion.div>
            <div className="grid grid-cols-2 gap-4">
            {[
              { number: "10+", label: "Free Zones Covered" },
              { number: "6", label: "Gov. Authority Portals" },
              { number: "3", label: "Membership Tiers" },
              { number: "UAE", label: "Based in Dubai" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className="glass-card glass-card-hover gold-border-card rounded-xl p-5 border border-brand-gold/15"
              >
                <div className="text-2xl sm:text-3xl font-extrabold text-gradient-gold leading-none mb-1">{stat.number}</div>
                <div className="text-[0.7rem] text-foreground/60 tracking-wide uppercase">{stat.label}</div>
              </motion.div>
            ))}
            </div>
          </div>
          */}
      </section>

      {/* MARQUEE TRUST BAR */}
      <section className="border-y border-foreground/10 bg-section-muted py-10 overflow-hidden relative">
        <ScrollReveal className="max-w-7xl mx-auto px-6 mb-4 flex justify-between items-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-foreground/60">
            Trusted Across UAE Free Zones & Government Portals
          </span>
          <span className="h-[1px] flex-1 bg-gradient-to-r from-foreground/10 to-transparent ml-6 hidden md:block" />
        </ScrollReveal>
        <div className="flex overflow-hidden select-none w-full relative">
          <div className="flex gap-16 py-3 animate-marquee whitespace-nowrap min-w-full">
            {[...partnerLogos, ...partnerLogos, ...partnerLogos].map((logo, idx) => {
              const PartnerIcon = logo.icon;
              return (
              <div key={idx} className="marquee-item flex items-center gap-3 text-foreground/60 hover:text-brand-gold transition-colors duration-300 cursor-default">
                <span className="marquee-icon-wrap flex items-center justify-center w-8 h-8 shrink-0 rounded-lg bg-brand-gold/10 border border-brand-gold/20 text-brand-gold">
                  <PartnerIcon className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                </span>
                <span className="text-sm font-bold tracking-wider uppercase">{logo.name}</span>
              </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 bg-background border-b border-foreground/10 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <StaggerReveal className="grid grid-cols-2 gap-4 order-2 lg:order-1" stagger={0.12}>
              <StaggerItem className="about-photo relative col-span-2 aspect-[16/9] overflow-hidden rounded-2xl border border-brand-gold/20 group">
                <Image src={siteImages.about.office.src} alt={siteImages.about.office.alt} fill quality={75} sizes="(max-width: 1024px) 100vw, 560px" className="about-photo-img object-cover transition-transform duration-700 group-hover:scale-105" />
              </StaggerItem>
              <StaggerItem className="about-photo relative aspect-square overflow-hidden rounded-xl border border-brand-gold/15 group">
                <Image src={siteImages.about.consultation.src} alt={siteImages.about.consultation.alt} fill quality={75} sizes="(max-width: 1024px) 50vw, 280px" className="about-photo-img object-cover transition-transform duration-700 group-hover:scale-105" />
              </StaggerItem>
              <StaggerItem className="about-photo relative aspect-square overflow-hidden rounded-xl border border-brand-gold/15 group">
                <Image src={siteImages.about.documents.src} alt={siteImages.about.documents.alt} fill quality={75} sizes="(max-width: 1024px) 50vw, 280px" className="about-photo-img object-cover transition-transform duration-700 group-hover:scale-105" />
              </StaggerItem>
            </StaggerReveal>
            <ScrollReveal className="order-1 lg:order-2" direction="right">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold mb-3">Who We Are</p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight mb-5 leading-tight">
                <span className="block">Business. Translation.</span>
                <span className="block">Notary &amp; Attestation.</span>
                <span className="block">One Partner. Every Solution.</span>
              </h2>
              <div className="text-foreground/60 text-base leading-relaxed max-w-lg mb-8 space-y-4">
                <p>
                  Business is more than paperwork. It is about building opportunities, protecting interests, and creating lasting success.
                </p>
                <p>
                  At Kahkashan Businessmen Services, we bring together business consultancy, legal support, legal translation, notary, attestation, and government services under one trusted name. Our integrated approach enables entrepreneurs, professionals, and organizations to manage every stage of their business journey through a single, reliable partner.
                </p>
                <p>
                  Driven by professionalism, precision, and integrity, we simplify complex processes so our clients can focus on what matters most—growing with confidence.
                </p>
              </div>
              <div className="flex flex-col gap-4">
              {[
                {
                  icon: "◎",
                  label: "Our Vision",
                  title: "Building Confidence. Enabling Growth.",
                  body: "To become the UAE's most trusted provider of integrated business, legal, translation, and notary solutions—recognized for excellence, professionalism, and lasting client relationships.",
                },
                {
                  icon: "✦",
                  label: "Our Mission",
                  title: "Delivering Excellence Through Every Solution.",
                  body: "To simplify business and legal processes by delivering reliable, accurate, and client-focused solutions through one dedicated partner, helping individuals and businesses succeed with confidence.",
                },
              ].map((pillar) => (
                <motion.div
                  key={pillar.label}
                  whileHover={{ x: 4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  className="glass-card glass-card-hover gold-border-card interactive-card flex gap-5 p-5 rounded-r-lg border-l-[3px] border-l-cosmic-gold"
                >
                  <div className="w-10 h-10 shrink-0 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold text-lg">{pillar.icon}</div>
                  <div>
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-brand-gold mb-1">{pillar.label}</p>
                    <p className="font-semibold text-foreground mb-1">{pillar.title}</p>
                    <p className="text-sm text-foreground/60 leading-relaxed">{pillar.body}</p>
                  </div>
                </motion.div>
              ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 max-w-7xl mx-auto px-6 relative">
        <ScrollReveal className="mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold mb-3">What We Do</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight mb-4">Integrated Business &amp; Legal Solutions</h2>
          <p className="text-foreground/60 text-base max-w-2xl mb-6 leading-relaxed">
            From company formation and government services to certified translation, notary, attestation, and legal documentation, we provide everything you need to establish, manage, and grow your presence in the UAE.
          </p>
          <div className="h-0.5 w-12 bg-brand-gold mb-6" />
        </ScrollReveal>
        <StaggerReveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" stagger={0.08}>
          {services.map((service) => {
            const ServiceIcon = service.icon;
            const card = (
            <motion.div
              whileHover={{ y: -8 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
              className="glass-card glass-card-hover gold-border-card interactive-card group rounded-xl overflow-hidden border border-brand-gold/15 flex flex-col h-full"
            >
              <div className="relative h-44 w-full card-image-zoom">
                <Image src={service.image} alt={service.imageAlt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                <div className="absolute bottom-3 left-4 w-11 h-11 rounded-xl bg-brand-gold/90 border border-brand-gold flex items-center justify-center text-deep-space-navy transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  <ServiceIcon className="w-5 h-5" />
                </div>
              </div>
              <div className="p-6 pt-4 flex flex-col flex-1">
              <h3 className="text-xl font-bold text-brand-violet-light mb-3 group-hover:text-brand-gold transition-colors duration-300">{service.title}</h3>
              <p className="text-foreground/60 text-sm leading-relaxed mb-5 flex-1">{service.body}</p>
              <div className="flex flex-wrap gap-2 mb-5">
                {service.tags.map((tag) => (
                  <span key={tag} className="text-[0.72rem] uppercase tracking-wider px-2.5 py-1 border border-brand-gold/25 rounded text-brand-gold/80 transition-colors duration-300 group-hover:border-brand-gold/45 group-hover:bg-brand-gold/5">
                    {tag}
                  </span>
                ))}
              </div>
              <Link
                href={service.href}
                className="link-slide-arrow inline-flex items-center gap-2 text-sm font-semibold text-brand-gold hover:text-brand-violet-light transition-colors mt-auto"
              >
                Learn more <ArrowRight className="arrow-icon w-4 h-4" />
              </Link>
              </div>
            </motion.div>
            );

            return (
              <StaggerItem key={service.title}>
                {card}
              </StaggerItem>
            );
          })}
        </StaggerReveal>
      </section>

      {/* GOVERNMENT APPROVALS */}
      <section id="approvals" className="py-24 max-w-7xl mx-auto px-6">
        <ScrollReveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold mb-3">UAE Government Approvals</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight mb-4">Regulatory Approvals & Permits</h2>
          <p className="text-foreground/60 text-base max-w-xl mb-8 leading-relaxed">
            Municipality, civil defence, food establishment, immigration, healthcare, education, industrial, tourism, and NOC approvals — managed end-to-end on your behalf.
          </p>
          <Link
            href="/services/approvals"
            className="link-slide-arrow inline-flex items-center gap-2 text-sm font-semibold text-brand-gold hover:text-brand-violet-light transition-colors mb-14"
          >
            View Government Approvals Services <ArrowRight className="arrow-icon w-4 h-4" />
          </Link>
        </ScrollReveal>
        <StaggerReveal className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" stagger={0.06}>
          {authorities.map((auth) => {
            const AuthorityIcon = auth.icon;
            return (
            <StaggerItem key={auth.abbr}>
            <motion.div
              whileHover={{ y: -5, x: 2 }}
              whileTap={{ scale: 0.98 }}
              className="glass-card glass-card-hover gold-border-card interactive-card rounded-lg p-5 border border-brand-gold/15 flex gap-4 items-start h-full"
            >
              <div className="w-12 h-12 shrink-0 rounded-xl bg-brand-gold/10 border border-brand-gold/25 flex items-center justify-center text-brand-gold transition-transform duration-300 group-hover:scale-110">
                <AuthorityIcon className="w-6 h-6" strokeWidth={1.75} />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground mb-1">{auth.name}</p>
                <p className="text-xs text-foreground/45">{auth.desc}</p>
              </div>
            </motion.div>
            </StaggerItem>
            );
          })}
        </StaggerReveal>
      </section>

      {/* VISA */}
      <section id="visa" className="py-24 bg-section-muted border-y border-foreground/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center lg:items-start">
            <ScrollReveal direction="left">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold mb-3">Visa & Residency</p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight mb-4">Complete Residency Solutions, Stress-Free</h2>
              <p className="text-foreground/60 text-base leading-relaxed mb-6">
                Our specialists manage the full residency journey — employment, investor, family, Golden Visa, and domestic worker visas from application through approval.
              </p>
              <Link
                href="/services/pro-services"
                className="link-slide-arrow inline-flex items-center gap-2 text-sm font-semibold text-brand-gold hover:text-brand-violet-light transition-colors mb-8"
              >
                View Visa PRO Services <ArrowRight className="arrow-icon w-4 h-4" />
              </Link>
              <StaggerReveal className="flex flex-col gap-4" stagger={0.08}>
                {visaTypes.map((visa) => (
                  <StaggerItem key={visa.name}>
                  <motion.div
                    whileHover={{ x: 6 }}
                    whileTap={{ scale: 0.99 }}
                    className="glass-card glass-card-hover gold-border-card interactive-card flex items-center gap-4 p-4 rounded-lg border border-brand-gold/15"
                  >
                    <div className="w-2 h-2 rounded-full bg-brand-gold shrink-0" />
                    <div className="flex-1 min-w-0">
                      <span className="text-sm font-medium text-foreground block">{visa.name}</span>
                      {visa.desc && <span className="text-xs text-foreground/45 mt-0.5 block">{visa.desc}</span>}
                    </div>
                    {visa.badge && (
                      <span className="shrink-0 bg-brand-gold text-black text-[0.68rem] font-bold uppercase tracking-wider px-2.5 py-1 rounded">
                        {visa.badge}
                      </span>
                    )}
                  </motion.div>
                  </StaggerItem>
                ))}
              </StaggerReveal>
            </ScrollReveal>
            <ScrollReveal direction="right" delay={0.1} className="flex justify-center items-center lg:justify-center lg:items-start lg:mt-8 lg:pt-4">
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="relative w-full max-w-xs sm:max-w-sm lg:mx-auto"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-brand-gold/25 shadow-2xl shadow-brand-gold/15 mb-4">
                  <Image
                    src={siteImages.visa.src}
                    alt={siteImages.visa.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 320px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-space-navy/60 via-transparent to-transparent" />
                </div>
                <div className="rounded-2xl p-6 sm:p-7 text-center bg-gradient-to-br from-brand-gold to-brand-orange shadow-2xl shadow-brand-gold/25 -mt-10 mx-3 relative z-10">
              <p className="text-xs uppercase tracking-[0.12em] text-deep-space-navy/70 mb-2">UAE Golden Visa</p>
              <p className="text-5xl sm:text-6xl font-extrabold text-deep-space-navy leading-none mb-1">10</p>
              <p className="text-sm uppercase tracking-wider text-deep-space-navy/80 mb-4">Year Residency</p>
              <p className="text-sm text-deep-space-navy/60 leading-relaxed">
                For elite professionals,
                <br />
                investors & innovators
              </p>
              </div>
              </motion.div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CLIENT SUCCESS STORIES */}
      <SuccessStoriesSection className="py-24 bg-background border-b border-foreground/10" />

      {/* LATEST BLOG POSTS */}
      {latestPosts.length > 0 ? (
        <section id="blog" className="py-24 max-w-7xl mx-auto px-6 border-b border-foreground/10">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold mb-3">
                Insights &amp; Local Guides
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight mb-3">
                Latest UAE Business &amp; Visa Posts
              </h2>
              <p className="text-foreground/60 text-base max-w-2xl leading-relaxed">
                Actionable checklists and local Dubai guidance on company formation, Golden Visas, MOFA attestation, and MOJ legal translation.
              </p>
            </div>
            <Link
              href="/blog"
              className="link-slide-arrow inline-flex items-center gap-2 text-sm font-semibold text-brand-gold hover:text-brand-violet-light transition-colors shrink-0"
            >
              View All Posts <ArrowRight className="arrow-icon w-4 h-4" />
            </Link>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {latestPosts.map((post) => (
              <BlogPostCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      ) : null}

      {/* CONTACT */}
      <section id="contact" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-section-muted to-background pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(173,133,54,0.07)_0%,transparent_70%)] pointer-events-none dark:hidden" />
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <ScrollReveal className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
              Get In Touch — Karama, Dubai
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight leading-tight">
              Ready to Build Your Business in the UAE?
            </h2>
            <p className="text-foreground/65 text-base leading-relaxed max-w-lg">
              From your first trade licence to Golden Visas, MOFA attestation, and MOJ legal translation — speak directly with our Dubai team.
            </p>

            <div className="glass-card rounded-2xl border border-brand-gold/20 p-6 space-y-3 text-sm text-foreground/75">
              <p className="font-bold text-foreground flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-1" aria-hidden="true" />
                <span>{siteContact.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-gold shrink-0" aria-hidden="true" />
                <a
                  href={siteContact.mobileHref}
                  onClick={() => pushMarketingEvent("phone_call_click", { location: "homepage_contact" })}
                  className="font-semibold text-foreground hover:text-brand-gold transition-colors"
                >
                  {siteContact.mobile}
                </a>
                <span className="text-foreground/50">· {siteContact.hours}</span>
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={`${siteContact.whatsappHref}?text=${encodeURIComponent(siteContact.defaultWhatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => pushMarketingEvent("whatsapp_click", { location: "homepage_contact" })}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] px-5 py-3 text-sm font-bold text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                WhatsApp Dubai Desk
              </a>
              <Link
                href="/cost-calculator"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-brand-gold/35 hover:border-brand-gold px-5 py-3 text-sm font-semibold text-foreground hover:text-brand-gold transition-colors"
              >
                <Calculator className="w-4 h-4 text-brand-gold" aria-hidden="true" />
                Setup Cost Estimator
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="lg:col-span-6">
            <div className="glass-card rounded-2xl border border-brand-gold/25 p-6 sm:p-8 shadow-xl">
              <h3 className="text-xl font-extrabold text-foreground mb-1.5">
                Request a Free Consultation
              </h3>
              <p className="text-xs sm:text-sm text-foreground/60 mb-5">
                Submit your details — our specialist will contact you within one business day.
              </p>
              <LeadCaptureForm
                sourceForm="homepage-contact"
                submitLabel="Get Free Dubai Consultation"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
