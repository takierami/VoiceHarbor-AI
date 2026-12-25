"use client";

import { motion } from "framer-motion";
import { FadeIn } from "@/components/motion/fade-in";
import {
  StaggerChildren,
  StaggerItem,
} from "@/components/motion/stagger-children";
import { InlineDemoCTA } from "@/components/ui/cta-buttons";
import { Card, CardContent } from "@/components/ui/card";
import {
  Target,
  Clock,
  Calendar,
  MessageCircle,
  Globe,
  Plug,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { brand } from "@/lib/brand";

const benefitCards = [
  {
    icon: Target,
    title: "Capture Every Opportunity",
    description: "Never let an inbound call slip through the cracks.",
    tier: "benefit" as const,
  },
  {
    icon: Clock,
    title: "Every Call Answered",
    description: "Your front desk is always open—day, night, and weekend.",
    tier: "benefit" as const,
  },
  {
    icon: Calendar,
    title: "Appointments Booked Automatically",
    description: "Schedules fill while you focus on the work in front of you.",
    tier: "benefit" as const,
  },
  {
    icon: MessageCircle,
    title: "Every Caller Treated Well",
    description: "Professional, natural conversations on every call.",
    tier: "benefit" as const,
  },
  {
    icon: Globe,
    title: "Multilingual Support",
    description: "Serve diverse customers without extra staff.",
    tier: "feature" as const,
  },
  {
    icon: Plug,
    title: "Seamless Integrations",
    description: "Connects with your CRM, calendar, and tools.",
    tier: "feature" as const,
  },
];

export function Benefits() {
  const primaryBenefits = benefitCards.filter((b) => b.tier === "benefit");
  const features = benefitCards.filter((b) => b.tier === "feature");

  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Why Businesses Choose VoiceHarbor
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            {brand.valueProposition}
          </p>
        </FadeIn>

        <StaggerChildren className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {primaryBenefits.map((benefit) => (
            <StaggerItem key={benefit.title}>
              <motion.div
                whileHover={{ y: -4, scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <Card className="h-full border-border/60 shadow-soft">
                  <CardContent className="p-6">
                    <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-electric/10">
                      <benefit.icon className="size-6 text-electric" />
                    </div>
                    <h3 className="text-lg font-semibold text-navy">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-muted-foreground">
                      {benefit.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerChildren>

        <FadeIn className="mt-16 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Features
          </p>
        </FadeIn>

        <StaggerChildren className="mt-8 grid gap-6 sm:grid-cols-2 lg:mx-auto lg:max-w-2xl">
          {features.map((feature) => (
            <StaggerItem key={feature.title}>
              <Card
                className={cn(
                  "h-full border-border/40 bg-muted/30 shadow-none"
                )}
              >
                <CardContent className="flex items-start gap-4 p-5">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-electric/10">
                    <feature.icon className="size-5 text-electric" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-navy">{feature.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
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
