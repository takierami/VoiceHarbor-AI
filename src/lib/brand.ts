export const brand = {
  name: "VoiceHarbor AI",
  logoSrc: "/logo.png",
  tagline: "Every Call Finds a Harbor.",
  supportingStatement: "Because every customer deserves someone to answer.",
  positioning: "Your business's 24/7 front desk.",
  primaryMessage: "Never miss another customer again.",
  heroSubhead:
    "Your business never stops receiving opportunities. Neither should your receptionist.",
  heroBody:
    "VoiceHarbor AI answers every call, books appointments, captures leads, and routes urgent requests—24 hours a day.",
  valueProposition:
    "The front desk that answers every call, books appointments, and captures every opportunity.",
  email: "voiceharborai@gmail.com",
  url: "https://voiceharbor.ai",
  calendlyUrl: "https://calendly.com/voiceharborai/30min",
} as const;

export const capabilitiesIntro = {
  headline: "Every missed call is a missed opportunity.",
  body: "VoiceHarbor AI ensures every customer reaches a professional receptionist—even when your team can't answer.",
} as const;

export const capabilities = [
  {
    title: "Answers instantly",
    description: "Every caller is greeted in seconds—day, night, or weekend.",
  },
  {
    title: "Appointments Booked Automatically",
    description: "Schedules land on your calendar while you're with customers.",
  },
  {
    title: "Capture Every Opportunity",
    description: "Qualified leads and details captured on every inbound call.",
  },
  {
    title: "Urgent Calls Reach the Right Person",
    description: "Emergencies and priority requests routed to your team instantly.",
  },
] as const;

export const brandPillars = [
  {
    title: "Reliability",
    subtitle: "Every call answered.",
    description: "Your front desk never closes, never misses a ring.",
  },
  {
    title: "Professionalism",
    subtitle: "Every caller treated well.",
    description: "Natural, branded conversations that reflect your business.",
  },
  {
    title: "Growth",
    subtitle: "More bookings.",
    description: "Turn inbound calls into appointments and revenue.",
  },
] as const;

export const peaceOfMindScenarios = [
  "While you're on the roof...",
  "While you're with a patient...",
  "While you're in court...",
  "While you're serving dinner...",
] as const;

export const peaceOfMindCloser =
  "VoiceHarbor is answering the next customer." as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Industries", href: "/#industries" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Demo", href: "/#demo" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/contact" },
] as const;

export const industries = [
  "HVAC",
  "Healthcare",
  "Dental",
  "Legal",
  "Real Estate",
  "Restaurants",
  "Automotive",
  "Home Services",
  "Property Management",
  "Other",
] as const;
