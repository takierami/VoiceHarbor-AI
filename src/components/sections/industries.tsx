import { FadeIn } from "@/components/motion/fade-in";
import { StaggerChildren, StaggerItem } from "@/components/motion/stagger-children";
import { InlineDemoCTA } from "@/components/ui/cta-buttons";
import {
  Thermometer,
  HeartPulse,
  Smile,
  Scale,
  Home,
  UtensilsCrossed,
  Car,
  Hammer,
  Building2,
} from "lucide-react";

const industryItems = [
  { name: "HVAC", icon: Thermometer },
  { name: "Healthcare", icon: HeartPulse },
  { name: "Dental", icon: Smile },
  { name: "Legal", icon: Scale },
  { name: "Real Estate", icon: Home },
  { name: "Restaurants", icon: UtensilsCrossed },
  { name: "Automotive", icon: Car },
  { name: "Home Services", icon: Hammer },
  { name: "Property Management", icon: Building2 },
] as const;

export function Industries() {
  return (
    <section id="industries" className="scroll-mt-24 bg-muted/40 py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Built for service businesses.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            For any business where every inbound call is an opportunity—and
            missing one costs you revenue.
          </p>
        </FadeIn>

        <StaggerChildren className="mx-auto mt-16 flex max-w-4xl flex-wrap items-center justify-center gap-4">
          {industryItems.map(({ name, icon: Icon }) => (
            <StaggerItem key={name}>
              <div className="flex items-center gap-3 rounded-2xl border border-border/60 bg-white px-5 py-3.5 shadow-soft transition-all hover:-translate-y-0.5 hover:border-electric/40 hover:shadow-md">
                <div className="flex size-10 items-center justify-center rounded-xl bg-navy text-white">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <span className="font-semibold text-navy">{name}</span>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>

        <FadeIn className="mt-12 text-center">
          <InlineDemoCTA />
        </FadeIn>
      </div>
    </section>
  );
}
