import {
  CheckCircle2,
  Clock,
  Shield,
  Heart,

  type LucideIcon,
} from "lucide-react";

import Image from "next/image";
import van from '../public/van.jpeg'

interface FeatureItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

const features: FeatureItem[] = [
  {
    title: "Gas Safe Registered",
    description:
      "Fully qualified and certified engineers for your safety.",
    icon: CheckCircle2,
  },
  {
    title: "24/7 Emergency Service",
    description:
      "Round-the-clock availability for urgent repairs.",
    icon: Clock,
  },
  {
    title: "Fully Insured",
    description:
      "Complete peace of mind with full insurance coverage.",
    icon: Shield,
  },
  {
    title: "5-Star Rated",
    description:
      "Consistently excellent reviews from satisfied customers.",
    icon: Heart,
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="w-full bg-background py-20 text-foreground lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Heading, Intro & Feature List */}
          <div className="lg:col-span-6">
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
              Why Choose ENG
              <br />
              Plumbing &amp; Heating?
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
              We&apos;re not just plumbers — we&apos;re your trusted local
              experts committed to excellence.
            </p>

            {/* 4-Item Feature Stack */}
            <div className="mt-9 flex flex-col gap-6">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div key={feature.title} className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>

                    <div>
                      <h3 className="text-base font-bold text-foreground">
                        {feature.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Image Card with Placeholder */}
          <div className="lg:col-span-6">
              {/* Replace this placeholder div with your <Image /> when ready */}
              <Image src={van} alt="Van Image" width={10000} height={100000}/>

          </div>
        </div>
      </div>
    </section>
  );
}