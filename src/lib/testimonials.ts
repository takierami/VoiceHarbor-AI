export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
  avatar: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "sarah-mitchell",
    quote: "Our missed calls dropped dramatically.",
    name: "Sarah Mitchell",
    role: "Office Manager",
    company: "Apex Dental",
    initials: "SM",
    avatar: "/testimonials/sarah-mitchell.webp",
  },
  {
    id: "james-rodriguez",
    quote:
      "The AI books appointments while our staff focuses on customers.",
    name: "James Rodriguez",
    role: "Operations Director",
    company: "CoolAir HVAC",
    initials: "JR",
    avatar: "/testimonials/james-rodriguez.webp",
  },
  {
    id: "emily-chen",
    quote: "The setup was incredibly fast.",
    name: "Emily Chen",
    role: "Managing Partner",
    company: "Chen & Associates Law",
    initials: "EC",
    avatar: "/testimonials/emily-chen.webp",
  },
  {
    id: "marcus-williams",
    quote:
      "We capture leads at 2 AM now. VoiceHarbor paid for itself in the first month.",
    name: "Marcus Williams",
    role: "Broker Owner",
    company: "Harbor Realty Group",
    initials: "MW",
    avatar: "/testimonials/marcus-williams.webp",
  },
  {
    id: "lisa-park",
    quote:
      "Reservation calls during dinner rush are handled perfectly. Guests love it.",
    name: "Lisa Park",
    role: "General Manager",
    company: "Parkside Bistro",
    initials: "LP",
    avatar: "/testimonials/lisa-park.webp",
  },
];
