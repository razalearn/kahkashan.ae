"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { AnnouncementBar, useAnnouncementVisible } from "./announcement-bar";
import { ThemeToggle } from "./theme-toggle";
import { SiteLogo } from "./site-logo";
import { mainNavLinks, navLinkClass, navLinkOnDarkHeroClass, serviceDropdownLinks } from "@/lib/site-nav";

export function SiteHeader() {
  const pathname = usePathname();
  const announcementVisible = useAnnouncementVisible();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);
  const servicesCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openServicesMenu = () => {
    if (servicesCloseTimerRef.current) {
      clearTimeout(servicesCloseTimerRef.current);
      servicesCloseTimerRef.current = null;
    }
    setServicesOpen(true);
  };

  const closeServicesMenu = () => {
    servicesCloseTimerRef.current = setTimeout(() => setServicesOpen(false), 120);
  };

  useEffect(() => {
    return () => {
      if (servicesCloseTimerRef.current) clearTimeout(servicesCloseTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const contactHref = pathname === "/" ? "#contact" : "/#contact";
  const isServiceActive = pathname.startsWith("/services/");
  const isDarkHeroPage =
    pathname === "/blog" ||
    pathname === "/membership" ||
    pathname === "/success-stories" ||
    pathname === "/faq" ||
    pathname === "/support";
  const headerOnDarkHero = isDarkHeroPage && !scrolled;
  const linkClass = headerOnDarkHero ? navLinkOnDarkHeroClass : navLinkClass;
  const iconButtonClass =
    "border-transparent bg-transparent shadow-none hover:text-brand-gold transition-colors";
  const mobileMenuButtonClass = headerOnDarkHero
    ? `md:hidden flex items-center justify-center w-10 h-10 rounded-lg text-starlight-white ${iconButtonClass}`
    : `md:hidden flex items-center justify-center w-10 h-10 rounded-lg text-foreground ${iconButtonClass}`;
  const themeToggleVariant = headerOnDarkHero ? "on-dark-hero" : "default";

  return (
    <>
      <AnnouncementBar />
      <header
        className={`fixed left-0 right-0 z-50 transition-all duration-300 ${announcementVisible ? "top-9" : "top-0"} ${headerOnDarkHero ? "header-on-dark-hero" : ""} ${scrolled ? "glass-nav py-3 shadow-xl" : "bg-transparent py-3"}`}
      >
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-[auto_1fr_auto] md:grid-cols-3 items-center gap-4">
          <Link href="/" className="flex items-center gap-3 group shrink-0 justify-self-start">
            <SiteLogo className="w-9 h-9 object-contain shrink-0 group-hover:scale-105 transition-transform" />
            <span className="flex flex-col leading-none font-heading">
              <span className="text-xl font-bold tracking-wider text-gradient-gold">KAHKASHAN</span>
              <span className="text-[0.55rem] font-medium uppercase text-gradient-gold tracking-[0.35em]">Businessmen Services</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center justify-center gap-3 lg:gap-4 xl:gap-5 flex-nowrap min-w-0">
            <div
              ref={servicesRef}
              className="relative"
              onMouseEnter={openServicesMenu}
              onMouseLeave={closeServicesMenu}
            >
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                className={`inline-flex items-center gap-1 ${linkClass} ${isServiceActive ? "text-brand-gold" : ""}`}
              >
                Services
                <ChevronDown className={`w-4 h-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-1/2 top-full z-50 w-[min(18rem,calc(100vw-2rem))] -translate-x-1/2 pt-3"
                  >
                    <div className="rounded-xl border border-brand-gold/20 bg-background shadow-2xl shadow-black/20 overflow-hidden max-h-[min(24rem,calc(100vh-8rem))] overflow-y-auto">
                    <ul className="py-2">
                      {serviceDropdownLinks.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={() => setServicesOpen(false)}
                            className={`block px-4 py-2.5 text-sm font-medium text-foreground hover:bg-brand-gold/10 hover:text-brand-gold transition-colors ${pathname === item.href ? "bg-brand-gold/10 text-brand-gold" : ""}`}
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {mainNavLinks.map((item) => {
              const isActive = pathname === item.href || (item.href === "/blog" && pathname.startsWith("/blog"));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`${linkClass} ${isActive ? "text-brand-gold" : ""}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-3 shrink-0 justify-self-end">
            <ThemeToggle className="hidden sm:flex" variant={themeToggleVariant} />
            <Link
              href={contactHref}
              className="hidden md:inline-flex items-center gap-1 whitespace-nowrap bg-brand-gold hover:bg-brand-violet-light text-black text-xs font-bold px-4 py-1.5 rounded-md transition-colors"
            >
              Get Started <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <ThemeToggle className="sm:hidden" variant={themeToggleVariant} />
            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className={mobileMenuButtonClass}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden overflow-hidden glass-nav border-t border-foreground/10"
            >
              <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col items-center text-center gap-1">
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  aria-expanded={mobileServicesOpen}
                  className={`w-full flex items-center justify-center gap-1 py-2.5 ${linkClass}`}
                >
                  Services
                  <ChevronDown className={`w-4 h-4 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="w-full overflow-hidden"
                    >
                      {serviceDropdownLinks.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className={`block w-full text-center py-2.5 ${linkClass}`}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>

                {mainNavLinks.map((item) => {
                  const isActive = pathname === item.href || (item.href === "/blog" && pathname.startsWith("/blog"));
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`w-full text-center py-2.5 ${linkClass} ${isActive ? "text-brand-gold" : ""}`}
                    >
                      {item.label}
                    </Link>
                  );
                })}

                <Link
                  href={contactHref}
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-2 inline-flex items-center justify-center gap-1 bg-brand-gold hover:bg-brand-violet-light text-black text-xs font-bold px-4 py-2 rounded-md transition-colors"
                >
                  Get Started <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}

export function useHeaderOffset() {
  const announcementVisible = useAnnouncementVisible();
  return announcementVisible ? "pt-28 md:pt-32" : "pt-24 md:pt-24";
}
