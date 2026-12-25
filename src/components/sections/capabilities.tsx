import { FadeIn } from "@/components/motion/fade-in";
import {
  StaggerChildren,
  StaggerItem,
} from "@/components/motion/stagger-children";
import { Card, CardContent } from "@/components/ui/card";
import { capabilities, capabilitiesIntro } from "@/lib/brand";
import { Phone, Calendar, Target, AlertCircle } from "lucide-react";

const capabilityIcons = [Phone, Calendar, Target, AlertCircle] as const;

export function Capabilities() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            {capabilitiesIntro.headline}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            {capabilitiesIntro.body}
          </p>
        </FadeIn>

        <StaggerChildren className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((capability, index) => {
            const Icon = capabilityIcons[index];
            return (
              <StaggerItem key={capability.title}>
                <Card className="h-full border-border/60 shadow-soft transition-shadow hover:shadow-md">
                  <CardContent className="p-6 text-center">
                    <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-xl bg-electric/10">
                      <Icon className="size-6 text-electric" />
                    </div>
                    <h3 className="font-semibold text-navy">{capability.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {capability.description}
                    </p>
                  </CardContent>
                </Card>
              </StaggerItem>
            );
          })}
        </StaggerChildren>
      </div>
    </section>
  );
}
