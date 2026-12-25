"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { caseStudy } from "@/lib/case-study";
import { CaseStudyKpiCard } from "@/components/sections/case-study/case-study-kpi-card";
import { KpiCounter } from "@/components/motion/kpi-counter";

function ProgressRing({
  value,
  label,
  color,
}: {
  value: number;
  label: string;
  color: string;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const prefersReducedMotion = useReducedMotion();
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <svg
        ref={ref}
        width="100"
        height="100"
        viewBox="0 0 100 100"
        className="-rotate-90"
        aria-hidden="true"
      >
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="8"
          className="text-muted"
        />
        <motion.circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{
            strokeDashoffset:
              isInView || prefersReducedMotion ? offset : circumference,
          }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <p className="mt-2 text-2xl font-bold text-navy">
        <KpiCounter value={value} suffix="%" />
      </p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  );
}

function RevenueChart() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const prefersReducedMotion = useReducedMotion();
  const max = caseStudy.charts.revenueAfter;
  const chartHeight = 128;
  const beforeHeight = (caseStudy.charts.revenueBefore / max) * chartHeight;
  const afterHeight = (caseStudy.charts.revenueAfter / max) * chartHeight;

  return (
    <div ref={ref} className="rounded-xl border border-border/60 bg-muted/10 p-5">
      <p className="mb-4 text-sm font-semibold text-navy">
        Summer Revenue (June, July &amp; August)
      </p>
      <div className="flex h-40 items-end justify-center gap-8">
        <div className="flex flex-col items-center gap-2">
          <motion.div
            className="w-16 rounded-t-lg bg-red-200"
            initial={{ height: 0 }}
            animate={{
              height:
                isInView || prefersReducedMotion ? beforeHeight : 0,
            }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          />
          <span className="text-xs text-muted-foreground">Before</span>
          <span className="text-sm font-semibold text-navy">
            <KpiCounter
              value={caseStudy.charts.revenueBefore}
              prefix="$"
              format="compact"
            />
          </span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <motion.div
            className="w-16 rounded-t-lg bg-electric"
            initial={{ height: 0 }}
            animate={{
              height:
                isInView || prefersReducedMotion ? afterHeight : 0,
            }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          />
          <span className="text-xs text-muted-foreground">Summer (Jun–Aug)</span>
          <span className="text-sm font-semibold text-navy">
            <KpiCounter
              value={caseStudy.charts.revenueAfter}
              prefix="$"
              suffix="+"
              format="compact"
            />
          </span>
        </div>
      </div>
    </div>
  );
}

function ConversionBar() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const prefersReducedMotion = useReducedMotion();
  const value = caseStudy.charts.conversionRate;

  return (
    <div ref={ref} className="rounded-xl border border-border/60 bg-muted/10 p-5">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-semibold text-navy">Lead Conversion Rate</p>
        <span className="text-lg font-bold text-electric">
          <KpiCounter value={value} suffix="%" />
        </span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-muted">
        <motion.div
          className="h-full rounded-full bg-electric"
          initial={{ width: 0 }}
          animate={{
            width: isInView || prefersReducedMotion ? `${value}%` : 0,
          }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}

export function CaseStudyDashboard() {
  return (
    <div className="mt-16 overflow-hidden rounded-2xl border border-border/60 bg-white shadow-soft">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 bg-muted/30 px-5 py-4 sm:px-6">
        <div className="flex items-center gap-2">
          <span className="size-2 animate-pulse rounded-full bg-green-500" />
          <span className="text-sm font-semibold text-navy">
            {caseStudy.reportTitle}
          </span>
        </div>
        <span className="text-xs text-muted-foreground">{caseStudy.month}</span>
      </div>

      <div className="space-y-6 p-5 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {caseStudy.primaryKpis.map((metric) => (
            <CaseStudyKpiCard key={metric.id} metric={metric} large />
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {caseStudy.secondaryKpis.map((metric) => (
            <CaseStudyKpiCard key={metric.id} metric={metric} />
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <RevenueChart />
          <div className="flex items-center justify-center rounded-xl border border-border/60 bg-muted/10 p-5">
            <ProgressRing
              value={caseStudy.charts.answerRate}
              label="Call Answer Rate"
              color="#2563EB"
            />
          </div>
          <ConversionBar />
        </div>
      </div>
    </div>
  );
}
