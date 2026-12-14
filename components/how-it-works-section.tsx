import { siteConfig } from "@/lib/site-config";
import {
  Phone,
  FileText,
  Calendar,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";

interface StepItem {
  step: number;
  title: string;
  description: string;
  icon: LucideIcon;
}

const steps: StepItem[] = [
  {
    step: 1,
    title: "Call Us",
    description:
      "Give us a call or send a WhatsApp message. Tell us about your plumbing or heating issue.",
    icon: Phone,
  },
  {
    step: 2,
    title: "Get a Quote",
    description:
      "We'll provide a clear, honest quote with no hidden fees. You decide if you want to proceed.",
    icon: FileText,
  },
  {
    step: 3,
    title: "We Book a Visit",
    description:
      "Pick a date and time that works for you. We'll arrive on time and ready to work.",
    icon: Calendar,
  },
  {
    step: 4,
    title: "Job Done!",
    description:
      "We complete the work to the highest standard, clean up, and make sure you're 100% satisfied.",
    icon: CheckCircle2,
  },
];

export function HowItWorksSection() {
  return (
    <section className="w-full bg-background py-20 text-foreground lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-primary sm:text-4xl lg:text-[42px]">
            How It Works
          </h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            Getting help is easy — just 4 simple steps
          </p>
          {/* Short Accent Divider Bar */}
          <div
            className="mx-auto mt-6 h-1 w-14 rounded-full bg-primary"
            aria-hidden="true"
          />
        </div>

        {/* 4-Step Cards with Connecting Horizontal Line */}
        <div className="relative mt-16">
          {/* Desktop Horizontal Connector Line */}
          <div
            className="absolute top-15 right-[12.5%] left-[12.5%] hidden h-px bg-primary/35 lg:block"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {steps.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.step}
                  className="relative flex flex-col items-center rounded-2xl border border-border bg-card px-6 pt-10 pb-9 text-center transition-all duration-200 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg"
                >
                  {/* Floating Number Badge Overlapping Top Border */}
                  <div className="absolute -top-4 left-1/2 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-primary text-xs font-extrabold text-primary-foreground shadow-xs ring-4 ring-background">
                    {item.step}
                  </div>

                  {/* Circular Icon Container */}
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" />
                  </div>

                  {/* Title */}
                  <h3 className="mt-6 text-base font-bold tracking-tight text-card-foreground sm:text-lg">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Centered CTA Pill */}
        <div className="mt-14 flex justify-center">
          <a
            href={siteConfig.contact.phoneHref}
            className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-primary px-8 text-sm font-semibold text-primary-foreground shadow-xs transition-all hover:bg-primary/90 active:scale-[0.98]"
          >
            <Phone className="h-4 w-4" />
            <span>Call Now — Let&apos;s Get Started</span>
          </a>
        </div>
      </div>
    </section>
  );
}