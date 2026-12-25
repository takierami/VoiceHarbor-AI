"use client";

import { KpiCounter } from "@/components/motion/kpi-counter";
import { caseStudy } from "@/lib/case-study";
import { ArrowDown, TrendingDown, TrendingUp } from "lucide-react";

function MetricRow({
  label,
  value,
  prefix,
  suffix,
  format,
}: {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  format?: "number" | "currency" | "compact";
}) {
  return (
    <div className="flex items-center justify-between border-b border-border/40 py-3 last:border-0">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="font-semibold text-navy">
        <KpiCounter
          value={value}
          prefix={prefix}
          suffix={suffix}
          format={format}
        />
      </span>
    </div>
  );
}

export function CaseStudyBeforeAfter() {
  const { before, after } = caseStudy;

  return (
    <div className="mt-16">
      <h3 className="mb-8 text-center text-2xl font-bold text-navy">
        Before vs After VoiceHarbor AI (June, July &amp; August)
      </h3>

      <div className="grid items-center gap-6 lg:grid-cols-[1fr_auto_1fr]">
        <div className="rounded-2xl border border-red-200/60 bg-red-50/50 p-6">
          <div className="mb-4 flex items-center gap-2">
            <TrendingDown className="size-5 text-red-500" />
            <h4 className="font-semibold text-navy">Before VoiceHarbor AI</h4>
          </div>
          <MetricRow label="Missed Calls (Summer)" value={before.missedCalls} />
          <MetricRow label="Lost Leads" value={before.lostLeads} />
          <MetricRow
            label="Prior Revenue"
            value={before.monthlyRevenue}
            prefix="$"
            format="compact"
          />
          <MetricRow
            label="Conversion Rate"
            value={before.conversionRate}
            suffix="%"
          />
        </div>

        <div className="flex justify-center">
          <div className="flex size-12 items-center justify-center rounded-full border border-border bg-white shadow-soft">
            <ArrowDown className="size-5 text-electric lg:-rotate-90" />
          </div>
        </div>

        <div className="rounded-2xl border border-green-200/60 bg-green-50/50 p-6">
          <div className="mb-4 flex items-center gap-2">
            <TrendingUp className="size-5 text-green-600" />
            <h4 className="font-semibold text-navy">After VoiceHarbor AI (This Summer)</h4>
          </div>
          <MetricRow label="Summer Calls Captured" value={after.callsCaptured} />
          <MetricRow label="Deals Closed (Jun–Aug)" value={after.dealsClosed} />
          <MetricRow
            label="Summer Revenue"
            value={after.monthlyRevenue}
            prefix="$"
            suffix="+"
            format="compact"
          />
          <MetricRow label="ROI" value={after.roi} suffix="%" />
          <MetricRow
            label="Revenue Growth"
            value={after.growthPct}
            prefix="+"
            suffix="%"
          />
        </div>
      </div>
    </div>
  );
}
