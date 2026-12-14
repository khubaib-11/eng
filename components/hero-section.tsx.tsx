import Link from "next/link";
import { Phone, ArrowRight, Star,  } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { WhatsAppIcon } from "./footer";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[calc(100vh-7.75rem)] w-full items-center overflow-hidden bg-background text-foreground">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/images/hero-bg.jpg')`,
        }}
        aria-hidden="true"
      />

      {/* Directional Vignette using your theme's --background token */}
      <div
        className="absolute inset-0 bg-linear-to-r from-background via-background/90 to-background/40"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-linear-to-t from-background via-transparent to-background/65"
        aria-hidden="true"
      />

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="max-w-2xl">
          {/* Status Pill */}
          <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-border bg-card/85 px-4 py-1.5 text-xs font-medium text-foreground backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="text-primary">Gas Safe Registered</span>
            <span className="text-muted-foreground">—</span>
            <span>Birmingham&apos;s Trusted Engineers</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl lg:leading-[1.1]">
            Need a Plumber
            <br />
            in <span className="text-primary">Birmingham</span>?
            <br />
            We&apos;re Here to
            <br />
            Help
          </h1>

          {/* Subtitle */}
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Professional plumbing and heating services. From emergency repairs
            to full boiler installations — our Gas Safe registered engineers
            deliver 5-star rated service across Birmingham.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-xs transition-all hover:bg-primary/90 active:scale-[0.98]"
            >
              <Phone className="h-4 w-4" />
              <span>Call Now: +44 0752 7874539</span>
            </a>

            <Link
              href="/estimate"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-secondary/85 px-7 text-sm font-semibold text-secondary-foreground backdrop-blur-sm transition-all hover:bg-secondary active:scale-[0.98]"
            >
              <span>Get Free Quote</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Trust & Availability Row */}
          <div className="mt-10 flex flex-col gap-3 text-xs font-medium text-muted-foreground sm:text-sm">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <div className="flex items-center gap-1.5 text-foreground">
                <div className="flex items-center text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <span>500+ Happy Customers</span>
              </div>

              <span className="text-border" aria-hidden="true">
                |
              </span>

              <span>5-Star Google Rated</span>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span>Available 24/7</span>
              <span className="text-border" aria-hidden="true">
                |
              </span>
              <span>Gas Safe Registered</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <a
        href={siteConfig.contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed right-6 bottom-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
      >
        {/* <MessageCircle className="h-7 w-7 fill-current" /> */}
        <WhatsAppIcon className="w-8 h-8"/>
      </a>
    </section>
  );
}