import { DemoVideo } from "@/components/demo/demo-video";
import { FadeIn } from "@/components/motion/fade-in";
import {
  StaggerChildren,
  StaggerItem,
} from "@/components/motion/stagger-children";
import { InlineDemoCTA } from "@/components/ui/cta-buttons";
import { Card, CardContent } from "@/components/ui/card";
import {
  Wrench,
  Smile,
  Scale,
  UtensilsCrossed,
  Building2,
} from "lucide-react";

const scenarios = [
  {
    icon: Wrench,
    title: "Emergency HVAC Repair",
    description:
      "AI triages urgency, collects address and issue details, and dispatches your on-call technician.",
  },
  {
    icon: Smile,
    title: "Dental Appointment Booking",
    description:
      "Schedules cleanings and checkups directly into your calendar while confirming insurance info.",
  },
  {
    icon: Scale,
    title: "New Legal Consultation",
    description:
      "Qualifies case type, gathers contact details, and books initial consultation slots.",
  },
  {
    icon: UtensilsCrossed,
    title: "Restaurant Reservation",
    description:
      "Handles party size, dietary needs, and preferred seating — even during peak hours.",
  },
  {
    icon: Building2,
    title: "Property Inquiry",
    description:
      "Answers listing questions, schedules showings, and captures buyer qualification data.",
  },
];

export function DemoSection() {
  return (
    <section id="demo" className="scroll-mt-24 bg-muted/40 py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Hear VoiceHarbor In Action
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Listen to how VoiceHarbor handles real customer calls across
            industries — naturally, professionally, and around the clock.
          </p>
        </FadeIn>

        <FadeIn delay={0.1} className="mx-auto mt-12 max-w-4xl">
          <DemoVideo videoSrc="/videos/demo.mp4" />
        </FadeIn>

        <StaggerChildren className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {scenarios.map((scenario) => (
            <StaggerItem key={scenario.title}>
              <Card className="h-full border-border/60 shadow-soft transition-shadow hover:shadow-md">
                <CardContent className="p-5">
                  <div className="mb-3 flex size-10 items-center justify-center rounded-lg bg-electric/10">
                    <scenario.icon className="size-5 text-electric" />
                  </div>
                  <h3 className="font-semibold text-navy">{scenario.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {scenario.description}
                  </p>
                </CardContent>
              </Card>
            </StaggerItem>
          ))}
        </StaggerChildren>

        <FadeIn className="mt-10 text-center">
          <InlineDemoCTA />
        </FadeIn>
      </div>
    </section>
  );
}
