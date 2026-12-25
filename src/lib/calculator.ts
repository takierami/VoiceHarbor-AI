export const assumptions = [
  {
    key: "calls",
    label: "Inbound calls per month",
    max: 100000,
    range: 2000,
    unit: "",
  },
  { key: "miss", label: "Calls missed", max: 100, range: 100, unit: "%" },
  {
    key: "quality",
    label: "Missed callers who are qualified leads",
    max: 100,
    range: 100,
    unit: "%",
  },
  {
    key: "conversion",
    label: "Qualified leads who become customers",
    max: 100,
    range: 100,
    unit: "%",
  },
  {
    key: "value",
    label: "Average revenue per customer",
    max: 1000000,
    range: 5000,
    unit: "$",
  },
] as const;
export type Key = (typeof assumptions)[number]["key"];
export const example: Record<Key, number> = {
  calls: 400,
  miss: 15,
  quality: 50,
  conversion: 20,
  value: 350,
};
export function clamp(value: number, max: number) {
  return Number.isFinite(value)
    ? Math.min(max, Math.max(0, Math.round(value)))
    : 0;
}
export function estimate(input: Record<Key, number>) {
  const { calls, miss, quality, conversion, value } = Object.fromEntries(
    assumptions.map(({ key, max }) => [key, clamp(input[key], max)]),
  );
  const missed = (calls * miss) / 100,
    qualified = (missed * quality) / 100,
    customers = (qualified * conversion) / 100;
  const monthly = customers * value;
  return { missed, qualified, customers, monthly, annual: monthly * 12 };
}
