"use client";

import { KpiCounter } from "@/components/motion/kpi-counter";
import type { KpiMetric } from "@/lib/case-study";
import { cn } from "@/lib/utils";

type CaseStudyKpiCardProps = {
  metric: KpiMetric;
  large?: boolean;
};

export function CaseStudyKpiCard({ metric, large }: CaseStudyKpiCardProps) {
  const isCurrency = metric.prefix === "$";
  const format = metric.format ?? (isCurrency ? "currency" : "number");

  return (
    <div
      className={cn(
        "min-w-0 rounded-xl border border-border/60 bg-muted/20 p-5 transition-shadow hover:shadow-md",
        large && "p-6"
      )}
    >
      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {metric.label}
      </p>
      <p
        className={cn(
          "mt-2 truncate font-bold tracking-tight text-navy",
          large ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl"
        )}
      >
        <KpiCounter
          value={metric.value}
          prefix={metric.prefix}
          suffix={metric.suffix}
          format={format}
        />
      </p>
    </div>
  );
}
