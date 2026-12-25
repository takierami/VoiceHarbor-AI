import { FadeIn } from "@/components/motion/fade-in";
import {
  StaggerChildren,
  StaggerItem,
} from "@/components/motion/stagger-children";
import { Card, CardContent } from "@/components/ui/card";
import { brandPillars } from "@/lib/brand";
import { Shield, Award, TrendingUp } from "lucide-react";

const pillarIcons = [Shield, Award, TrendingUp] as const;

export function BrandPillars() {
  return (
    <section className="bg-muted/40 py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Built on What Matters
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Peace of mind while you focus on the work. VoiceHarbor handles the
            phone so every opportunity finds a harbor.
          </p>
        </FadeIn>

        <StaggerChildren className="mt-16 grid gap-6 md:grid-cols-3">
          {brandPillars.map((pillar, index) => {
            const Icon = pillarIcons[index];
            return (
              <StaggerItem key={pillar.title}>
                <Card className="h-full border-border/60 shadow-soft">
                  <CardContent className="p-8 text-center">
                    <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-navy text-white">
                      <Icon className="size-7" />
                    </div>
                    <h3 className="text-xl font-bold text-navy">{pillar.title}</h3>
                    <p className="mt-2 text-lg font-medium text-electric">
                      {pillar.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {pillar.description}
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
