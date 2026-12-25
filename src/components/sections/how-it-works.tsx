"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { FadeIn } from "@/components/motion/fade-in";
import { InlineDemoCTA } from "@/components/ui/cta-buttons";
import { Phone, Headphones, UserCheck, CalendarCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
  {
    icon: Phone,
    step: 1,
    title: "Customer calls your business",
    description: "A potential customer dials your number — day, night, or weekend.",
  },
  {
    icon: Headphones,
    step: 2,
    title: "Answered instantly",
    description:
      "VoiceHarbor picks up in seconds with a natural, branded greeting.",
  },
  {
    icon: UserCheck,
    step: 3,
    title: "Qualified and assisted professionally",
    description:
      "Details are gathered, questions answered, and urgent matters routed.",
  },
  {
    icon: CalendarCheck,
    step: 4,
    title: "Booked or routed to your team",
    description:
      "Appointments land on your calendar, or calls transfer to your team.",
  },
];

export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="how-it-works" className="scroll-mt-24 py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            What Happens on Every Call
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            From ring to resolution in four seamless steps.
          </p>
        </FadeIn>

        <div ref={ref} className="relative mt-16">
          <div className="absolute left-8 top-0 h-full w-px bg-border lg:left-1/2" />
          <motion.div
            className="absolute left-8 top-0 w-px bg-electric lg:left-1/2"
            initial={{ height: "0%" }}
            animate={
              isInView && !prefersReducedMotion
                ? { height: "100%" }
                : { height: prefersReducedMotion ? "100%" : "0%" }
            }
            transition={{ duration: 1.2, ease: "easeInOut" }}
          />

          <div className="space-y-8 lg:space-y-0">
            {steps.map((step, index) => (
              <FadeIn
                key={step.step}
                delay={index * 0.1}
                className="relative lg:grid lg:grid-cols-2 lg:gap-12"
              >
                <div
                  className={cn(
                    "lg:py-8",
                    index % 2 === 0
                      ? "lg:pr-12 lg:text-right"
                      : "lg:col-start-2 lg:pl-12 lg:text-left"
                  )}
                >
                  <div
                    className={cn(
                      "flex items-start gap-4",
                      index % 2 === 0 && "lg:flex-row-reverse"
                    )}
                  >
                    <div className="relative z-10 flex size-16 shrink-0 items-center justify-center rounded-2xl border-2 border-electric bg-white shadow-soft">
                      <step.icon className="size-7 text-electric" />
                    </div>
                    <div>
                      <span className="text-sm font-semibold text-electric">
                        Step {step.step}
                      </span>
                      <h3 className="mt-1 text-xl font-semibold text-navy">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        <FadeIn className="mt-12 text-center">
          <InlineDemoCTA />
        </FadeIn>
      </div>
    </section>
  );
}
