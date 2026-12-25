export type KpiMetric = {
  id: string;
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  format?: "number" | "currency" | "compact";
  displayText?: string;
  isText?: boolean;
  tier?: "primary" | "secondary";
};

export const caseStudy = {
  isIllustrative: true,
  illustrativeDisclaimer:
    "Illustrative case study — metrics shown are representative examples for onboarding purposes.",
  month: "This Summer (June, July & August)",
  reportTitle: "Summer Performance Report (June – August)",
  industry: "HVAC",
  location: "San Jose, California",
  companyName: "Posada's Heating & Air Conditioning",
  contact: {
    name: "Luis Posadas",
    role: "Owner",
  },
  intro:
    "This Summer — across June, July, and August — Posada's Heating & Air Conditioning partnered with VoiceHarbor AI to capture peak-season demand, eliminate missed inbound calls, and generate over $70M+ in revenue.",
  narrative: {
    challenge:
      "The business was missing high-value emergency and installation calls while crews were on job sites during peak summer heat. After-hours inquiries often went unanswered, creating lost revenue and delayed scheduling.",
    solution:
      "VoiceHarbor AI was deployed throughout June, July, and August to answer every inbound call instantly, qualify high-ticket service and replacement requests, book appointments, and route urgent HVAC dispatches 24/7.",
    outcome:
      "Across June, July, and August, the customer captured every peak-season opportunity, dramatically scaled booked installations, and generated more than $70,000,000+ in summer revenue.",
  },
  quote:
    "This summer across June, July, and August, we stopped losing peak-season calls. VoiceHarbor AI helped the business generate over $70M+ in revenue while our crews stayed focused in the field.",
  primaryKpis: [
    { id: "calls-answered", label: "Summer Calls Answered", value: 148500, tier: "primary" as const },
    { id: "missed-recovered", label: "Missed Calls Recovered", value: 34200, tier: "primary" as const },
    { id: "leads-captured", label: "Qualified Leads Captured", value: 52400, tier: "primary" as const },
    { id: "appointments", label: "Appointments Booked", value: 28900, tier: "primary" as const },
    { id: "deals-closed", label: "Deals Closed (Jun–Aug)", value: 19400, tier: "primary" as const },
    {
      id: "additional-revenue",
      label: "Summer Revenue Generated",
      value: 70000000,
      prefix: "$",
      suffix: "+",
      format: "compact" as const,
      tier: "primary" as const,
    },
  ],
  secondaryKpis: [
    {
      id: "revenue-before",
      label: "Revenue Before",
      value: 18500000,
      prefix: "$",
      format: "compact" as const,
      tier: "secondary" as const,
    },
    {
      id: "revenue-after",
      label: "Summer Revenue (Jun–Aug)",
      value: 70000000,
      prefix: "$",
      suffix: "+",
      format: "compact" as const,
      tier: "secondary" as const,
    },
    { id: "roi", label: "Summer ROI", value: 380, suffix: "%", tier: "secondary" as const },
    { id: "answer-rate", label: "Call Answer Rate", value: 99, suffix: "%", tier: "secondary" as const },
    {
      id: "conversion-rate",
      label: "Lead Conversion Rate",
      value: 37,
      suffix: "%",
      tier: "secondary" as const,
    },
    {
      id: "response-time",
      label: "Avg Response Time",
      value: 6,
      suffix: " sec",
      tier: "secondary" as const,
    },
    {
      id: "satisfaction",
      label: "Customer Satisfaction",
      value: 46,
      prefix: "+",
      suffix: "%",
      tier: "secondary" as const,
    },
  ],
  before: {
    missedCalls: 11400,
    lostLeads: 7800,
    monthlyRevenue: 18500000,
    conversionRate: 14,
  },
  after: {
    callsCaptured: 148500,
    dealsClosed: 19400,
    monthlyRevenue: 70000000,
    roi: 380,
    growthPct: 278,
  },
  charts: {
    revenueBefore: 18500000,
    revenueAfter: 70000000,
    answerRate: 99,
    conversionRate: 37,
  },
} satisfies {
  isIllustrative: boolean;
  illustrativeDisclaimer: string;
  month: string;
  reportTitle: string;
  industry: string;
  location: string;
  companyName: string;
  contact: { name: string; role: string };
  intro: string;
  narrative: { challenge: string; solution: string; outcome: string };
  quote: string;
  primaryKpis: KpiMetric[];
  secondaryKpis: KpiMetric[];
  before: {
    missedCalls: number;
    lostLeads: number;
    monthlyRevenue: number;
    conversionRate: number;
  };
  after: {
    callsCaptured: number;
    dealsClosed: number;
    monthlyRevenue: number;
    roi: number;
    growthPct: number;
  };
  charts: {
    revenueBefore: number;
    revenueAfter: number;
    answerRate: number;
    conversionRate: number;
  };
};
