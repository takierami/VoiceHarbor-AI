import {
  Headset,
  CalendarDays,
  ContactRound,
  PhoneForwarded,
} from "lucide-react";
import Link from "next/link";
const actions = [
  {
    icon: Headset,
    title: "Answer routine questions",
    text: "Use your approved hours, service areas and FAQs for after-hours or overflow calls.",
  },
  {
    icon: ContactRound,
    title: "Qualify new leads",
    text: "Ask what the caller needs, where they are and how to reach them.",
  },
  {
    icon: CalendarDays,
    title: "Arrange appointments",
    text: "Collect a preferred time, or book directly with a verified calendar connection.",
  },
  {
    icon: PhoneForwarded,
    title: "Bring in a person",
    text: "Try a transfer under your routing rules, with a callback request as a fallback.",
  },
];
export function Capabilities() {
  return (
    <section
      id="how-it-works"
      className="wrap block-space grid gap-12 lg:grid-cols-[.75fr_1fr] lg:gap-16"
    >
      <div>
        <p className="kicker">How it works</p>
        <h2 className="title">When you can’t pick up, what happens next?</h2>
        <p className="lead mb-5">
          A caller who reaches voicemail may try another business. Choose when
          to forward calls to VoiceHarbor and what your AI receptionist should
          do next.
        </p>
        <Link href="/industries" className="textlink">
          Explore all industries
        </Link>
      </div>
      <div className="grid gap-8 sm:grid-cols-2">
        {actions.map(({ icon: Icon, title, text }) => (
          <div key={title}>
            <Icon className="text-electric" />
            <h3 className="mt-4 text-lg font-semibold">{title}</h3>
            <p className="mt-2 leading-relaxed text-slate-600">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
