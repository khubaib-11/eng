"use client";

import * as React from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import {
  MapPin,
  Mail,
  Phone,
  Menu,
  Flame,
  Droplets,
  Sun,
  Moon,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { siteConfig } from "@/lib/site-config";

const navLinks = [
  { label: "HOME", href: "/" },
  { label: "SERVICES", href: "/services" },
  { label: "ABOUT", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "PROJECTS", href: "/projects" },
  { label: "CONTACT", href: "/contact" },
];

function ThemeToggle({ className = "" }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="Toggle theme"
      title="Toggle theme (or press D)"
      className={`flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-primary/50 hover:bg-accent hover:text-primary ${className}`}
    >
      <Sun className="hidden h-4 w-4 dark:block" />
      <Moon className="block h-4 w-4 dark:hidden" />
    </button>
  );
}
export function Navbar() {
  const [open, setOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-background text-foreground">
      {/* Top Utility Bar */}
      <div className="hidden border-b border-border bg-card text-xs text-muted-foreground lg:block">
        <div className="mx-auto flex h-11 max-w-7xl items-center justify-between px-6">
          {/* Left: Address & Email */}
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" />
              <span>{siteConfig.contact.address}</span>
            </div>

            <span className="h-3.5 w-px bg-border" aria-hidden="true" />

            <a
              href="mailto:info@engheatingandplumbing.co.uk"
              className="flex items-center gap-2 transition-colors hover:text-foreground"
            >
              <Mail className="h-3.5 w-3.5 shrink-0 text-primary" />
              <span>info@engheatingandplumbing.co.uk</span>
            </a>
          </div>

          {/* Right: Phone & WhatsApp Pills */}
          <div className="flex items-center gap-3">
            <a
              href={siteConfig.contact.phoneHref}
              className="flex items-center gap-2 rounded-full border border-primary/35 bg-primary/10 px-4 py-1.5 font-medium text-foreground transition-colors hover:border-primary/60 hover:bg-primary/20"
            >
              <Phone className="h-3.5 w-3.5 text-primary" />
              <span>{siteConfig.contact.phoneDisplay}</span>
            </a>

            <a
              href={siteConfig.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-4 py-1.5 font-medium text-emerald-600 transition-colors hover:border-emerald-500/60 hover:bg-emerald-500/20 dark:text-emerald-400"
            >
              {/* <MessageCircle className="h-3.5 w-3.5" /> */}
              <WhatsAppIcon/>
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="border-b border-border bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6">
          {/* Brand Logo (Replace with your <Image /> when ready) */}
          <Link href="/" className="flex items-center gap-2.5">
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

          {/* Desktop Navigation, Theme Toggle & CTA */}
          <div className="hidden items-center gap-6 lg:flex">
            <nav className="flex items-center gap-7">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-xs font-semibold tracking-wider text-foreground/85 transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <ThemeToggle />

              <Link
                href="/estimate"
                className="rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-xs transition-all hover:bg-primary/90 active:scale-[0.98]"
              >
                Free Estimate
              </Link>
            </div>
          </div>

          {/* Mobile Actions & Menu Trigger */}
          <div className="flex items-center gap-2.5 lg:hidden">
            <ThemeToggle />

            <a
              href={siteConfig.contact.phoneHref}
              aria-label="Call us"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/35 bg-primary/10 text-primary"
            >
              <Phone className="h-4 w-4" />
            </a>

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger
                aria-label="Open navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card text-foreground transition-colors hover:bg-accent"
              >
                <Menu className="h-5 w-5" />
              </SheetTrigger>

              <SheetContent
                side="right"
                className="w-75 border-border bg-card text-card-foreground sm:w-87.5"
              >
                <SheetHeader className="border-b border-border pb-4 text-left">
                  <SheetTitle className="text-base font-bold text-foreground">
                    ENG Plumbing &amp; Heating
                  </SheetTitle>
                </SheetHeader>

                <div className="mt-6 flex flex-col gap-6">
                  <nav className="flex flex-col gap-2">
                    {navLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className="rounded-lg px-3 py-2 text-sm font-semibold tracking-wider text-foreground/85 transition-colors hover:bg-accent hover:text-primary"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </nav>

                  <Link
                    href="/estimate"
                    onClick={() => setOpen(false)}
                    className="flex w-full items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    Free Estimate
                  </Link>

                  <div className="mt-2 flex flex-col gap-3 border-t border-border pt-5 text-xs text-muted-foreground">
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="flex items-center gap-2.5 rounded-full border border-primary/35 bg-primary/10 px-4 py-2.5 font-medium text-foreground"
                    >
                      <Phone className="h-4 w-4 text-primary" />
                      <span>{siteConfig.contact.phoneDisplay}</span>
                    </a>

                    <a
                      href={siteConfig.contact.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-4 py-2.5 font-medium text-emerald-600 dark:text-emerald-400"
                    >
                      {/* <MessageCircle className="h-4 w-4" /> */}
                     <WhatsAppIcon/>
                      <span>WhatsApp Us</span>
                    </a>

                    <div className="mt-2 flex items-start gap-2.5 px-1">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>
                        {siteConfig.contact.address}
                      </span>
                    </div>

                    <a
                      href="mailto:info@engheatingandplumbing.co.uk"
                      className="flex items-center gap-2.5 px-1 hover:text-foreground"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-primary" />
                      <span>info@engheatingandplumbing.co.uk</span>
                    </a>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}


function WhatsAppIcon() {
  return(
        <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  )
}