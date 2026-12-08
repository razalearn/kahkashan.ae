import Link from "next/link";
import { SiteLogo } from "./site-logo";
import { siteContact } from "@/lib/site-contact";
import { serviceDropdownLinks } from "@/lib/site-nav";

const socialLinks = [
  {
    href: siteContact.social.instagram,
    label: "Instagram",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    href: siteContact.social.facebook,
    label: "Facebook",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
        <path d="M22 12.07C22 6.48 17.52 2 11.93 2S1.86 6.48 1.86 12.07c0 5.02 3.66 9.18 8.44 9.93v-7.03H7.9v-2.9h2.4V9.85c0-2.37 1.41-3.68 3.56-3.68 1.03 0 2.11.18 2.11.18v2.33h-1.19c-1.17 0-1.54.73-1.54 1.48v1.77h2.62l-.42 2.9h-2.2V22c4.78-.75 8.44-4.91 8.44-9.93z" />
      </svg>
    ),
  },
  {
    href: siteContact.social.linkedin,
    label: "LinkedIn",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0z" />
      </svg>
    ),
  },
  {
    href: `${siteContact.whatsappHref}?text=${encodeURIComponent("Hello Kahkashan, I'd like to inquire about your services.")}`,
    label: "WhatsApp",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-foreground/10 bg-navy-deep py-16 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
          <div className="md:col-span-3 space-y-5">
            <Link href="/" className="flex items-center gap-3">
              <SiteLogo />
              <span className="flex flex-col leading-none">
                <span className="text-lg font-bold tracking-wider text-gradient-gold">KAHKASHAN</span>
                <span className="text-[0.6rem] font-medium uppercase text-gradient-gold tracking-[0.35em]">Business Services</span>
              </span>
            </Link>
            <p className="text-foreground/60 text-sm leading-relaxed max-w-sm">
              {siteContact.slogan} Dubai-based corporate solutions — business setup, document handling, attestation, notary, PRO services, government approvals, visa support, and ongoing compliance across the UAE and GCC.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {socialLinks.map(({ href, label, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-foreground/60 hover:text-brand-gold transition-colors"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-8 gap-10">
            <div className="space-y-4 lg:col-span-2 lg:min-w-[12rem]">
              <h4 className="text-sm font-bold text-foreground">Services</h4>
              <ul className="space-y-3 text-sm text-foreground/60 font-medium">
                {serviceDropdownLinks.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="hover:text-brand-gold transition-colors">{item.label}</Link>
                  </li>
                ))}
                {/* <li><Link href="/#services" className="hover:text-brand-gold transition-colors">All Services</Link></li> */}
              </ul>
            </div>
            <div className="space-y-4 lg:col-span-2 lg:min-w-[11rem]">
              <h4 className="text-sm font-bold text-foreground">Company</h4>
              <ul className="space-y-3 text-sm text-foreground/60 font-medium">
                <li><Link href="/#about" className="hover:text-brand-gold transition-colors">About Kahkashan</Link></li>
                <li><Link href="/membership" className="hover:text-brand-gold transition-colors">Kahkashan+ Membership</Link></li>
                <li><Link href="/success-stories" className="hover:text-brand-gold transition-colors">Success Stories</Link></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-foreground">Resources</h4>
              <ul className="space-y-3 text-sm text-foreground/60 font-medium">
                <li><Link href="/blog" className="hover:text-brand-gold transition-colors">Blog &amp; Guides</Link></li>
                <li><Link href="/cost-calculator" className="hover:text-brand-gold transition-colors">Cost Estimator</Link></li>
                <li><Link href="/services/approvals" className="hover:text-brand-gold transition-colors">Approvals</Link></li>
                <li><Link href="/faq" className="hover:text-brand-gold transition-colors">FAQs</Link></li>
                <li><Link href="/#about" className="hover:text-brand-gold transition-colors">About</Link></li>
                <li><Link href="/support" className="hover:text-brand-gold transition-colors">Support</Link></li>
              </ul>
            </div>
            <div className="space-y-4 py-1 sm:pr-2 lg:col-span-3 lg:min-w-[20rem]">
              <h4 className="text-sm font-bold text-foreground">Contact Us</h4>
              <ul className="space-y-4 text-sm text-foreground/60 font-medium">
                <li>
                  <a
                    href={siteContact.mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground/75 whitespace-pre-line leading-relaxed pr-1 hover:text-brand-gold transition-colors"
                  >
                    {siteContact.addressLines.join("\n")}
                  </a>
                </li>
                <li>
                  <a
                    href={siteContact.emailHref}
                    className="text-foreground/75 hover:text-brand-gold transition-colors break-all"
                  >
                    {siteContact.email}
                  </a>
                </li>
                <li>
                  <a
                    href={siteContact.websiteHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground/75 hover:text-brand-gold transition-colors"
                  >
                    {siteContact.website}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-foreground/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-foreground/45">
          <div>© {new Date().getFullYear()} {siteContact.legalName}. {siteContact.shortAddress}</div>
          <div className="flex gap-6 text-sm font-medium">
            <Link href="/#services" className="hover:text-brand-gold transition-colors">Services</Link>
            <Link href="/blog" className="hover:text-brand-gold transition-colors">Blog</Link>
            <Link href="/membership" className="hover:text-brand-gold transition-colors">Membership</Link>
            <Link href="/services/pro-services" className="hover:text-brand-gold transition-colors">Visa</Link>
            <Link href="/support" className="hover:text-brand-gold transition-colors">Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
