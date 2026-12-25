type Conversion =
  | "booking_clicked"
  | "demo_started"
  | "demo_completed"
  | "calculator_used"
  | "inquiry_sent"
  | "calendar_opened"
  | "quote_requested";
export function track(event: Conversion) {
  window.dispatchEvent(
    new CustomEvent("voiceharbor:conversion", { detail: { event } }),
  );
}
const fields = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
];
export function campaign(search: string) {
  const query = new URLSearchParams(search);
  const result: Record<string, string> = {};
  for (const key of fields) {
    const value = query.get(key);
    if (value && /^[\w .~-]{1,80}$/.test(value)) result[key] = value;
  }
  return result;
}
export function attribution() {
  const current = campaign(window.location.search);
  try {
    if (Object.keys(current).length)
      sessionStorage.setItem(
        "vh_campaign",
        new URLSearchParams(current).toString(),
      );
    return campaign(sessionStorage.getItem("vh_campaign") || "");
  } catch {
    return current;
  }
}
