"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type AnimatedCounterProps = {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  className?: string;
  duration?: number;
  isText?: boolean;
  displayText?: string;
};

export function AnimatedCounter({
  value,
  suffix = "",
  prefix = "",
  label,
  className,
  duration = 2000,
  isText = false,
  displayText,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const prefersReducedMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  const staticDisplay = isText
    ? (displayText ?? label)
    : `${prefix}${value.toLocaleString("en-US")}${suffix}`;

  const shouldAnimate = !isText && !prefersReducedMotion && isInView;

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

  const display = isText || prefersReducedMotion
    ? staticDisplay
    : `${prefix}${(isInView ? count : 0).toLocaleString("en-US")}${suffix}`;

  return (
    <div ref={ref} className={cn("text-center tabular-nums", className)}>
      <div className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
        {isText ? displayText ?? label : display}
      </div>
      <p className="mt-2 text-sm text-blue-100/80 sm:text-base">{label}</p>
    </div>
  );
}
