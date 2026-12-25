"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type KpiCounterProps = {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  valueClassName?: string;
  duration?: number;
  format?: "number" | "currency" | "compact";
};

function formatValue(value: number, format: "number" | "currency" | "compact") {
  if (format === "compact") {
    if (value >= 1_000_000) {
      const millions = value / 1_000_000;
      const formatted = Number.isInteger(millions)
        ? millions.toFixed(0)
        : millions.toFixed(1).replace(/\.0$/, "");
      return `${formatted}M`;
    }
    if (value >= 1_000) {
      const thousands = value / 1_000;
      const formatted = Number.isInteger(thousands)
        ? thousands.toFixed(0)
        : thousands.toFixed(1).replace(/\.0$/, "");
      return `${formatted}K`;
    }
  }
  return value.toLocaleString("en-US");
}

export function KpiCounter({
  value,
  prefix = "",
  suffix = "",
  className,
  valueClassName,
  duration = 2000,
  format = "number",
}: KpiCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const prefersReducedMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  const staticDisplay = `${prefix}${formatValue(value, format)}${suffix}`;
  const shouldAnimate = !prefersReducedMotion && isInView;

  useEffect(() => {
    if (!shouldAnimate) return;

    const start = performance.now();
    let frame: number;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * value));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [shouldAnimate, value, duration]);

  const display = prefersReducedMotion
    ? staticDisplay
    : `${prefix}${formatValue(isInView ? count : 0, format)}${suffix}`;

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      <span className={valueClassName}>{display}</span>
    </span>
  );
}
