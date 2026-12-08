"use client";

import { useState } from "react";
import Image from "next/image";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import {
  Activity,
  Bike,
  BriefcaseBusiness,
  Building2,
  Car,
  HeartPulse,
  Home,
  Landmark,
  PiggyBank,
  Plane,
  Shield,
  ShieldCheck,
  Stethoscope,
  Users,
  X,
} from "lucide-react";
import { CTA, IconButton } from "./Button";
import { cn } from "./cn";

type Product = {
  name: string;
  shortName?: string;
  description?: string;
  href: string;
  icon: typeof Shield;
  image?: string;
  imageAlt?: string;
  color: string;
  hoverColor: string;
};

const A = { color: "bg-accent/10 text-accent", hoverColor: "group-hover:bg-accent group-hover:text-accent-foreground" };
const N = { color: "bg-secondary text-navy", hoverColor: "group-hover:bg-navy group-hover:text-primary-foreground" };

const featured: Product[] = [
  { name: "Life Insurance", shortName: "Life", description: "Term & savings", href: "/life-insurance", icon: ShieldCheck, image: "/images/embrace/products/life.jpg", imageAlt: "Indian family", ...A },
  { name: "Health Insurance", shortName: "Health", description: "Individual & family", href: "/health-insurance", icon: HeartPulse, image: "/images/embrace/products/health.jpg", imageAlt: "Stethoscope and heart", ...N },
  { name: "Motor Insurance", shortName: "Car", description: "Third-party & comp.", href: "/motor-insurance/4-wheeler-insurance", icon: Car, image: "/images/embrace/products/car.jpg", imageAlt: "Family car", ...A },
  { name: "Two Wheeler Insurance", shortName: "Two-wheeler", description: "Bike & scooter", href: "/motor-insurance/2-wheeler-insurance", icon: Bike, image: "/images/embrace/products/two-wheeler.jpg", imageAlt: "Motorcycle", ...N },
  { name: "Family Health", shortName: "Family floater", description: "One plan, everyone", href: "/health-insurance/new-business", icon: Users, image: "/images/embrace/products/family-floater.jpg", imageAlt: "Indian family", ...A },
  { name: "Travel Insurance", shortName: "Travel", description: "Domestic & abroad", href: "/travel-insurance", icon: Plane, image: "/images/embrace/products/travel.jpg", imageAlt: "Travel luggage and aeroplane", ...N },
  { name: "Personal Accident", shortName: "Accident", description: "Personal cover", href: "/personal-accidental", icon: Activity, image: "/images/embrace/products/accident.jpg", imageAlt: "Safety helmet and shield", ...A },
  { name: "Business Insurance", shortName: "Business", description: "Shop, fire, liability", href: "/business-suraksha-policy", icon: BriefcaseBusiness, image: "/images/embrace/products/business.jpg", imageAlt: "Business briefcase and laptop", ...N },
];

const personalProducts: Product[] = [
  { name: "Term Life Insurance", href: "/life-insurance/term-plan", icon: ShieldCheck, ...A },
  { name: "Health Insurance", href: "/health-insurance", icon: HeartPulse, ...N },
  { name: "Family Health Insurance", href: "/health-insurance/new-business", icon: Users, ...A },
  { name: "Personal Accident", href: "/personal-accidental", icon: Activity, ...N },
  { name: "Child Savings Plans", href: "/life-insurance/child-plan", icon: PiggyBank, ...A },
  { name: "Retirement Plans", href: "/life-insurance/retirement-plan", icon: Landmark, ...N },
  { name: "Motor Insurance", href: "/motor-insurance", icon: Car, ...A },
  { name: "Two Wheeler Insurance", href: "/motor-insurance/2-wheeler-insurance", icon: Bike, ...N },
  { name: "Travel Insurance", href: "/travel-insurance", icon: Plane, ...A },
  { name: "Home Insurance", href: "/home-secure-insurance", icon: Home, ...N },
];

const businessProducts: Product[] = [
  { name: "Group Health Insurance", href: "/group-insurance/health", icon: Users, ...A },
  { name: "Group Term Life", href: "/group-insurance/term-life", icon: Shield, ...N },
  { name: "Group Personal Accident", href: "/group-insurance/personal-accidental", icon: Activity, ...A },
  { name: "Property Insurance", href: "/fire-insurance", icon: Building2, ...N },
  { name: "Marine Insurance", href: "/marine-insurance", icon: Plane, ...A },
  { name: "Liability Insurance", href: "/public-liability-insurance", icon: ShieldCheck, ...N },
  { name: "Engineering Insurance", href: "/contractor-all-risk", icon: Stethoscope, ...A },
  { name: "Employee Benefits", href: "/group-insurance/top-up-health", icon: BriefcaseBusiness, ...N },
];

function splitName(name: string): [string, string | null] {
  const words = name.split(" ");
  if (words.length <= 1) return [name, null];
  if (words.length === 2) return [words[0]!, words[1]!];
  return [words.slice(0, -1).join(" "), words[words.length - 1]!];
}

function ProductLink({ product, compact = false, onClick }: { product: Product; compact?: boolean; onClick?: () => void }) {
  const Icon = product.icon;
  const [line1, line2] = splitName(product.name);
  return (
    <a
      href={product.href}
      onClick={onClick}
      className={cn(
        "group flex shrink-0 flex-col items-center text-center text-navy transition-colors hover:text-accent",
        compact
          ? "w-[10.75rem] overflow-hidden rounded-[1.25rem] border border-line bg-card px-3 pb-5 pt-3 lg:w-auto lg:min-w-0 lg:flex-1"
          : "min-h-28 justify-center px-3 py-3",
      )}
    >
      {compact && product.image ? (
        <span className="relative block h-28 w-full overflow-hidden rounded-xl bg-section-ice">
          <Image
            src={product.image}
            alt={product.imageAlt ?? ""}
            width={400}
            height={280}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </span>
      ) : (
        <span
          className={cn(
            "grid place-items-center transition-all duration-300 group-hover:-translate-y-1",
            product.color,
            product.hoverColor,
            compact ? "h-14 w-14 rounded-xl" : "h-14 w-14 rounded-lg",
          )}
        >
          <Icon className={compact ? "h-7 w-7" : "h-6 w-6"} strokeWidth={1.7} aria-hidden="true" />
        </span>
      )}
      <span className={cn("font-semibold leading-tight", compact ? "mt-4 text-base" : "mt-3 text-sm")}>
        {compact ? (
          product.shortName
        ) : (
          <>
            <span className="block">{line1}</span>
            {line2 && <span className="block">{line2}</span>}
          </>
        )}
      </span>
      {compact && <span className="mt-2 text-sm text-muted-foreground">{product.description}</span>}
    </a>
  );
}

export function ProductMenu() {
  const [tab, setTab] = useState<"personal" | "business">("personal");
  const [open, setOpen] = useState(false);
  const products = tab === "personal" ? personalProducts : businessProducts;

  return (
    <section aria-label="Insurance products" className="border-y border-line bg-background py-12 lg:py-16">
      <div className="mx-auto max-w-[1280px] px-4 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-5">
          <h2 className="text-2xl font-bold text-navy-deep sm:text-3xl lg:text-4xl">What would you like to protect?</h2>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="shrink-0 text-sm font-semibold text-accent transition-colors hover:text-navy sm:text-base"
          >
            See all products
          </button>
        </div>

        <Dialog open={open} onClose={() => setOpen(false)} className="relative z-[70]">
          <div className="fixed inset-0 bg-navy-deep/55 backdrop-blur-sm" aria-hidden="true" />
          <div className="fixed inset-0 flex items-center justify-center p-4">
            <DialogPanel className="embrace flex max-h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-line bg-card shadow-2xl focus:outline-none">
              <div className="flex items-center justify-between border-b border-line px-5 py-4 sm:px-7">
                <DialogTitle className="text-2xl font-bold text-navy-deep">All insurance products</DialogTitle>
                <IconButton aria-label="Close product list" onClick={() => setOpen(false)}>
                  <X className="h-5 w-5" aria-hidden="true" />
                </IconButton>
              </div>
              <div className="flex gap-2 border-b border-line px-5 pt-3 sm:px-7" role="tablist" aria-label="Product type">
                {(["personal", "business"] as const).map((value) => (
                  <button
                    key={value}
                    type="button"
                    role="tab"
                    aria-selected={tab === value}
                    onClick={() => setTab(value)}
                    className={cn(
                      "border-b-2 px-3 py-3 text-sm font-semibold capitalize transition-colors",
                      tab === value ? "border-accent text-navy" : "border-transparent text-muted-foreground hover:text-navy",
                    )}
                  >
                    {value} Insurance
                  </button>
                ))}
              </div>
              <div className="overflow-y-auto bg-sand/55 p-5 sm:p-7">
                <div role="tabpanel" className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                  {products.map((product) => (
                    <ProductLink key={product.name} product={product} onClick={() => setOpen(false)} />
                  ))}
                </div>
                <div className="mt-6 flex justify-center">
                  <a href="#contact" onClick={() => setOpen(false)}>
                    <CTA>Consult an Advisor</CTA>
                  </a>
                </div>
              </div>
            </DialogPanel>
          </div>
        </Dialog>

        <div className="flex items-stretch justify-start gap-4 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {featured.map((product) => (
            <ProductLink key={product.name} product={product} compact />
          ))}
        </div>
      </div>
    </section>
  );
}
