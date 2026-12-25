"use client";
import { useState, useRef } from "react";
import {
  assumptions,
  clamp,
  estimate,
  example,
  type Key,
} from "@/lib/calculator";
import { track } from "@/lib/events";
import { PrimaryCTA } from "@/components/ui/cta-buttons";
const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});
const count = new Intl.NumberFormat("en-US", { maximumFractionDigits: 6 });
export function Calculator() {
  const [values, setValues] = useState(example);
  const [empty, setEmpty] = useState<Key>();
  const used = useRef(false);
  function change(key: Key, raw: string, max: number) {
    if (!used.current) {
      track("calculator_used");
      used.current = true;
    }
    setEmpty(raw === "" ? key : undefined);
    setValues((previous) => ({ ...previous, [key]: clamp(Number(raw), max) }));
  }
  const result = estimate(values);
  return (
    <section id="calculator" className="wrap block-space">
      <p className="kicker">Missed-call calculator</p>
      <h2 className="title">What could missed calls be worth?</h2>
      <p className="lead">
        Start with this hypothetical HVAC business or enter your own whole
        numbers. Use qualified leads for callers who fit your services. All
        amounts are in USD.
      </p>
      <div className="mt-10 grid items-center gap-9 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-4">
          {assumptions.map(({ key, label, max, range, unit }) => (
            <div key={key}>
              <div className="flex items-center justify-between gap-3">
                <label htmlFor={key} className="text-[15px] font-medium">
                  {label}
                  {unit === "%" ? " (%)" : unit ? " ($)" : ""}
                </label>
                <input
                  id={key}
                  type="number"
                  min={0}
                  max={max}
                  step={1}
                  inputMode="numeric"
                  className="field max-w-28 text-right tabular-nums"
                  value={empty === key ? "" : values[key]}
                  onBlur={() => setEmpty(undefined)}
                  onKeyDown={(e) => {
                    if (["-", "+", "e", "E", "."].includes(e.key))
                      e.preventDefault();
                  }}
                  onChange={(e) => change(key, e.target.value, max)}
                />
              </div>
              <input
                type="range"
                aria-label={`${label} slider`}
                min={0}
                max={Math.max(range, values[key])}
                value={values[key]}
                className="block h-9 w-full accent-electric"
                onChange={(e) => change(key, e.target.value, max)}
              />
            </div>
          ))}
          <button
            className="textlink py-2"
            onClick={() => {
              setValues(example);
              setEmpty(undefined);
            }}
          >
            Reset example
          </button>
        </div>
        <div className="min-w-0 rounded-3xl bg-navy p-5 text-white sm:p-9">
          <div aria-live="polite" aria-atomic="true" className="tabular-nums">
            <p className="text-blue-100">
              Potential monthly revenue associated with missed calls
            </p>
            <p className="my-3 text-[clamp(1.7rem,4vw,3rem)] font-semibold tracking-tight [overflow-wrap:anywhere]">
              {money.format(result.monthly)}
            </p>
            <p className="mb-6 text-blue-200">
              {money.format(result.annual)} per year
            </p>
            <dl className="space-y-3 border-t border-white/20 pt-6">
              {[
                ["Missed calls", result.missed],
                ["Qualified opportunities", result.qualified],
                ["Potential customers", result.customers],
              ].map(([text, n]) => (
                <div className="flex justify-between gap-2" key={text}>
                  <dt>{text}</dt>
                  <dd>{count.format(Number(n))}</dd>
                </div>
              ))}
            </dl>
          </div>
          <p className="my-6 text-sm leading-relaxed text-slate-300">
            These estimates are illustrative and depend on your business&apos;s
            actual call volume, lead quality, and conversion rates. They do not
            represent guaranteed revenue.
          </p>
          <PrimaryCTA>Discover How VoiceHarbor Could Help</PrimaryCTA>
        </div>
      </div>
    </section>
  );
}
