import { caseStudy } from "@/lib/case-study";
import { AlertTriangle, Bot, TrendingUp } from "lucide-react";

const steps = [
  {
    icon: AlertTriangle,
    title: "The Challenge",
    content: caseStudy.narrative.challenge,
    accent: "text-amber-600 bg-amber-50",
  },
  {
    icon: Bot,
    title: "The Solution",
    content: caseStudy.narrative.solution,
    accent: "text-electric bg-electric/10",
  },
  {
    icon: TrendingUp,
    title: "Summer Outcome (June – August)",
    content: caseStudy.narrative.outcome,
    accent: "text-green-600 bg-green-50",
  },
];

export function CaseStudyNarrative() {
  return (
    <div className="mt-16 grid gap-6 md:grid-cols-3">
      {steps.map((step) => (
        <div
          key={step.title}
          className="rounded-2xl border border-border/60 bg-white p-6 shadow-soft"
        >
          <div
            className={`mb-4 flex size-11 items-center justify-center rounded-xl ${step.accent}`}
          >
            <step.icon className="size-5" />
          </div>
          <h3 className="font-semibold text-navy">{step.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {step.content}
          </p>
        </div>
      ))}
    </div>
  );
}
