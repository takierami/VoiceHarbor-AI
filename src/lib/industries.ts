export type Industry = {
  slug: string;
  name: string;
  title: string;
  problem: string;
  scenario: string;
  response: string;
  capture: string;
  outcome: string;
  faq: [string, string][];
  recording?: {
    captions?: string;
    src: string;
    title: string;
    summary: string;
    duration: string;
  };
};
export const sectors: Industry[] = [
  {
    slug: "hvac",
    name: "HVAC",
    title: "AI receptionist for HVAC companies",
    problem:
      "When a heat wave fills the dispatch board, a missed call could be a routine tune-up or an urgent loss of cooling.",
    scenario:
      "A homeowner has no cooling after hours and wants a technician tonight.",
    response:
      "Ask about the affected system and check the service area against your rules.",
    capture: "Collect a callback number, ZIP code, equipment type and urgency.",
    outcome:
      "Try the designated on-call contact if the request qualifies. Otherwise, flag a callback without promising a visit.",
    faq: [
      [
        "Does an urgent call dispatch a truck?",
        "No. Your dispatcher decides whether to send a technician. Call routing depends on your phone setup.",
      ],
      [
        "Can maintenance requests wait until morning?",
        "You can define a separate callback path for seasonal service and tune-ups.",
      ],
    ],
  },
  {
    slug: "dental",
    name: "Dental",
    title: "AI receptionist for dentists",
    problem:
      "A patient ready to schedule a checkup may reach voicemail while the front desk is checking someone in.",
    scenario:
      "A returning patient requests a checkup, then changes the preferred time mid-call.",
    response:
      "Ask whether the caller is returning and explain the scheduling options approved by the practice.",
    capture:
      "Confirm the visit type, callback details and revised time preference.",
    outcome:
      "Offer a confirmed slot only with an approved calendar connection. Otherwise, leave a scheduling request for staff.",
    faq: [
      [
        "Can the receptionist answer treatment questions?",
        "No clinical advice. Treatment and urgent care questions should follow your practice’s human referral instructions.",
      ],
      [
        "Can patients change appointments?",
        "Changes depend on calendar access, identity checks and your cancellation policy. Staff can review requests instead.",
      ],
    ],
    recording: {
      src: "/videos/demo.mp4",
      title: "Dental appointment booking",
      duration: "0:36",
      captions: "/videos/dental.en.vtt",
      summary:
        "The receptionist greets the caller and asks whether they have visited before. The returning caller wants an annual checkup. The receptionist offers weekdays from 8 AM to 5 PM. The caller first asks for 8 AM, then interrupts to request Tuesday at 9 AM. The receptionist confirms the new time in this example.",
    },
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    title: "AI phone answering for healthcare offices",
    problem:
      "Front desk staff often have to choose between helping someone at the counter and answering a routine call about office hours.",
    scenario:
      "A caller wants directions and asks whether a referral is required.",
    response:
      "Read the approved location details and administrative referral policy only.",
    capture:
      "If staff input is needed, request only permitted contact details, not a medical history.",
    outcome:
      "Send unresolved questions to office staff through an approved channel. Clinical concerns need human care.",
    faq: [
      [
        "Can it assess symptoms?",
        "No. The receptionist does not diagnose or provide medical advice. Agree on urgent-call instructions with clinical staff.",
      ],
      [
        "What about patient privacy?",
        "Review vendors, agreements and data handling with your advisers before allowing patient information. No compliance status is implied.",
      ],
    ],
  },
  {
    slug: "legal",
    name: "Legal",
    title: "AI receptionist for law firms",
    problem:
      "A prospective client may call while you are in court. A general voicemail rarely tells intake staff who should follow up.",
    scenario: "A caller wants a consultation about a lease dispute.",
    response:
      "Explain the intake process without evaluating the dispute or advising the caller.",
    capture:
      "Ask for a general practice area, preferred callback time and contact details. Avoid sensitive case facts.",
    outcome:
      "Route the request to intake for a conflict check and a decision about a consultation.",
    faq: [
      [
        "Can it offer legal advice?",
        "No. Attorneys handle legal questions, deadlines and case evaluation.",
      ],
      [
        "Does intake create an engagement?",
        "The workflow should use your approved disclaimer. Staff handle acceptance and engagement documents.",
      ],
    ],
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    title: "AI receptionist for real estate agents",
    problem:
      "While you are leading a showing, a buyer may call about a different property and move on before you return the call.",
    scenario: "A buyer wants a weekend viewing for a specific listing.",
    response:
      "Ask which property they mean and use only approved listing information.",
    capture:
      "Record the listing reference, contact information and preferred viewing window.",
    outcome:
      "Give the listing agent a viewing request to verify against seller access and availability.",
    faq: [
      [
        "Can it confirm a property is still available?",
        "Only with an approved current source. Otherwise the agent should confirm availability.",
      ],
      [
        "Can leads go to different agents?",
        "Routing can be scoped by listing assignment or office, subject to your team’s tools.",
      ],
    ],
  },
  {
    slug: "restaurants",
    name: "Restaurants",
    title: "AI reservation inquiries for restaurants",
    problem:
      "During dinner service, a host may miss a group booking while seating guests.",
    scenario:
      "A party of eight asks about a Friday table and space for a high chair.",
    response:
      "Check your group-size rules and explain whether manager approval is needed.",
    capture:
      "Note the date, time, party size, seating request and callback number.",
    outcome:
      "Pass the request to the host unless a compatible reservation system confirms the table.",
    faq: [
      [
        "Can large parties follow a separate process?",
        "Yes, define a threshold for a manager callback and any deposit information the host has approved.",
      ],
      [
        "Can it answer allergy questions?",
        "Refer ingredient and allergy questions to trained restaurant staff rather than offering safety assurances.",
      ],
    ],
  },
  {
    slug: "automotive",
    name: "Automotive",
    title: "AI answering service for auto repair shops",
    problem:
      "Service advisers handling drop-offs can miss calls from drivers looking for a repair slot.",
    scenario: "A driver wants to leave a car for a brake inspection tomorrow.",
    response: "Explain approved drop-off hours without diagnosing the vehicle.",
    capture:
      "Collect year, make, model, callback number and requested service.",
    outcome:
      "Give the service desk a request to match with bay capacity before committing to a time.",
    faq: [
      [
        "Can it estimate repair costs?",
        "Only share approved published prices. A technician should review repair estimates.",
      ],
      [
        "What if the driver asks if the car is safe?",
        "Refer the caller to a qualified professional. The receptionist should not make safety judgments.",
      ],
    ],
  },
  {
    slug: "home-services",
    name: "Home Services",
    title: "AI receptionist for home services",
    problem:
      "A plumber working under a sink or an electrician on a ladder cannot easily stop to qualify the next job.",
    scenario:
      "A homeowner calls about a leaking fixture and asks for a same-day visit.",
    response:
      "Check whether the trade, job type and address fit your service rules.",
    capture:
      "Ask for the job description, ZIP code, callback number and access window.",
    outcome:
      "Flag priority requests for the crew lead or collect an estimate request for the next opening.",
    faq: [
      [
        "Can I use the AI answering service for plumbers only after hours?",
        "If your carrier supports scheduled forwarding, you can test a closed-hours route while keeping daytime calls with your office.",
      ],
      [
        "What about jobs outside my service area?",
        "Provide accepted ZIP codes and a polite response for areas you do not cover.",
      ],
    ],
  },
  {
    slug: "property-management",
    name: "Property Management",
    title: "AI receptionist for property managers",
    problem:
      "A late-night maintenance call may need a different response depending on the building and the issue.",
    scenario:
      "A tenant reports water leaking through a ceiling after the office closes.",
    response:
      "Match the building to its maintenance instructions and ask the approved urgency questions.",
    capture:
      "Record the unit, affected area and callback details without requesting access codes.",
    outcome:
      "Attempt the designated maintenance contact and follow your backup plan if they do not answer.",
    faq: [
      [
        "Can different buildings have different contacts?",
        "Provide a current on-call list for each property and test the fallback for unknown addresses.",
      ],
      [
        "Will this create a work order?",
        "Only if a compatible work-order connection is verified. Otherwise scope a handoff to the property team.",
      ],
    ],
  },
];
