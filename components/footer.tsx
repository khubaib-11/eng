import Link from "next/link";
import { Phone, Mail, MapPin, Flame, Droplets } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

const ourServices = [
  { label: "Boiler Servicing", href: "/services/boiler-servicing" },
  { label: "Boiler Installation", href: "/services/boiler-installation" },
  { label: "Emergency Plumbers", href: "/services/emergency-plumbers" },
  {
    label: "Gas Safety Certificates",
    href: "/services/gas-safety-certificates",
  },
];

const socialLinks = [
  {
    name: "WhatsApp",
    href: siteConfig.contact.whatsappHref,
    icon: WhatsAppIcon,
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com",
    icon: TikTokIcon,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com",
    icon: FacebookIcon,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com",
    icon: InstagramIcon,
  },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-border bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:pt-20">
        {/* Top 4-Column Grid */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Brand & Description */}
          <div className="lg:col-span-4 lg:pr-6">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card">
                <div className="relative flex items-center">
                  <Droplets className="h-5 w-5 text-primary" />
                  <Flame className="-ml-1.5 h-5 w-5 text-primary/80" />
                </div>
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-lg font-extrabold tracking-tight text-foreground">
                  ENG <span className="text-primary">PLUMBING</span>
                </span>
                <span className="text-[11px] font-bold tracking-widest text-muted-foreground uppercase">
                  &amp; HEATING LTD
                </span>
              </div>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Professional plumbing and heating services across Birmingham and
              the West Midlands. Gas Safe registered engineers providing reliable
              solutions for your home and business.
            </p>

            {/* Social Icon Row */}
            <div className="mt-6 flex items-center gap-2.5">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:border-primary/50 hover:bg-accent hover:text-primary"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold tracking-wider text-foreground uppercase">
              QUICK LINKS
            </h3>
            <ul className="mt-5 flex flex-col gap-3 text-sm text-muted-foreground">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold tracking-wider text-foreground uppercase">
              OUR SERVICES
            </h3>
            <ul className="mt-5 flex flex-col gap-3 text-sm text-muted-foreground">
              {ourServices.map((service) => (
                <li key={service.label}>
                  <Link
                    href={service.href}
                    className="transition-colors hover:text-primary"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Us */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold tracking-wider text-foreground uppercase">
              CONTACT US
            </h3>
            <ul className="mt-5 flex flex-col gap-3.5 text-sm text-muted-foreground">
              <li>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-foreground"
                >
                  <Phone className="h-4 w-4 shrink-0 text-primary" />
                  <span>{siteConfig.contact.phoneInternational}</span>
                </a>
              </li>

              <li>
                <a
                  href={siteConfig.contact.emailHref}
                  className="inline-flex items-center gap-2.5 break-all transition-colors hover:text-foreground"
                >
                  <Mail className="h-4 w-4 shrink-0 text-primary" />
                  <span>{siteConfig.contact.email}</span>
                </a>
              </li>

              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>
                  {siteConfig.contact.address}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Accreditation Pills */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border pt-7 text-xs text-muted-foreground sm:flex-row">
          <p>
            &copy; {currentYear} {siteConfig.name}. All rights
            reserved.
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 font-medium text-primary">
              Gas Safe Registered
            </span>
            <span className="rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 font-medium text-primary">
              Fully Insured
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}