import Link from "next/link";
import {
  Wrench,
  Flame,
  Clock,
  ShieldCheck,
  Thermometer,
  Droplets,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";

interface ServiceItem {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
}

const services: ServiceItem[] = [
  {
    title: "Boiler Servicing",
    description:
      "Annual maintenance to keep your boiler running efficiently and safely.",
    href: "/services/boiler-servicing",
    icon: Wrench,
  },
  {
    title: "Boiler Installation",
    description:
      "Expert installation of new boilers with manufacturer warranties.",
    href: "/services/boiler-installation",
    icon: Flame,
  },
  {
    title: "Emergency Plumbers",
    description:
      "24/7 emergency response for urgent plumbing issues.",
    href: "/services/emergency-plumbers",
    icon: Clock,
  },
  {
    title: "Gas Safety Certificates",
    description:
      "Landlord gas safety inspections and certification.",
    href: "/services/gas-safety-certificates",
    icon: ShieldCheck,
  },
  {
    title: "Central Heating",
    description:
      "Complete heating system installation, repair, and maintenance.",
    href: "/services/central-heating",
    icon: Thermometer,
  },
  {
    title: "All Plumbing Work",
    description:
      "Complete plumbing solutions for bathrooms, kitchens, and more.",
    href: "/services/all-plumbing-work",
    icon: Droplets,
  },
];

export function ServicesSection() {
  return (
    <section className="w-full bg-background py-20 text-foreground lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-primary sm:text-4xl lg:text-[42px]">
            Our Expert Services
          </h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            Comprehensive plumbing and heating solutions for your home and
            business
          </p>
          {/* Short Accent Divider Bar */}
          <div
            className="mx-auto mt-6 h-1 w-14 rounded-full bg-primary"
            aria-hidden="true"
          />
        </div>

        {/* 3x2 Services Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <Link
                key={service.title}
                href={service.href}
                className="group flex flex-col items-center rounded-2xl border border-border bg-card px-7 py-10 text-center transition-all duration-200 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg"
              >
                {/* Rounded Icon Badge */}
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary transition-colors group-hover:border-primary/50 group-hover:bg-primary/15">
                  <Icon className="h-6 w-6" />
                </div>

                {/* Title */}
                <h3 className="mt-6 text-lg font-bold tracking-tight text-card-foreground">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>

                {/* Learn More Action */}
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-primary uppercase">
                  <span>LEARN MORE</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}