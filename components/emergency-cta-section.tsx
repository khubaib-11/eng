import { siteConfig } from "@/lib/site-config";
import {
  Phone,

  ArrowUpRight,
} from "lucide-react";
import { WhatsAppIcon } from "./footer";

export function EmergencyCtaSection() {
  return (
    <section className="w-full bg-background py-16 text-foreground lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
          {/* Top Accent Strip */}
          <div
            className="h-1 w-full bg-linear-to-r from-primary via-primary/60 to-transparent"
            aria-hidden="true"
          />

          {/* Subtle Radial Glow */}
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-1 items-center gap-8 p-7 sm:p-10 lg:grid-cols-12 lg:gap-10 lg:p-12">
            {/* Left Side: Live Status, Headline & Guarantees */}
            <div className="lg:col-span-7">
             

              <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-card-foreground sm:text-3xl lg:text-[36px] lg:leading-[1.15]">
               Need Emergency Plumbing?
                <br />
                <span className="text-primary">We&apos;re On Call Right Now.</span>
              </h2>

            

              {/* Quick Trust Pills */}
             
            </div>

            {/* Right Side: Action Box */}
            <div className="lg:col-span-5">
              <div className="flex flex-col gap-3.5 rounded-2xl border border-border bg-background/80 p-5 backdrop-blur-sm sm:p-6">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Emergency Hotline</span>
                  <span className="font-semibold text-emerald-500">
                    Open 24/7
                  </span>
                </div>

                <a
                  href={siteConfig.contact.phoneHref}
                  className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-xs transition-all hover:bg-primary/90 active:scale-[0.98]"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call {siteConfig.contact.phoneInternational}</span>
                </a>

                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-6 text-sm font-semibold text-emerald-600 transition-all hover:border-emerald-500/50 hover:bg-emerald-500/15 active:scale-[0.98] dark:text-emerald-400"
                >
                  <WhatsAppIcon className="h-6 w-6" />
                  <span>Message on WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4 opacity-75" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}