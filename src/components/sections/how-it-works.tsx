const steps = [
  [
    "Discovery",
    "Choose the calls you want help with and when your team should answer first.",
  ],
  [
    "Receptionist setup",
    "Review the greeting, disclosure, approved answers and questions for qualifying a lead.",
  ],
  [
    "Connections and routing",
    "Check phone forwarding and software permissions. Set transfer rules and a backup contact.",
  ],
  [
    "Testing and approval",
    "Try routine calls, interruptions, uncertain answers and failed transfers before you approve activation.",
  ],
  [
    "Activation and review",
    "Agree on support contacts, review frequency and how to request changes to the script.",
  ],
];
export function HowItWorks() {
  return (
    <section className="block-space wash">
      <div className="wrap grid gap-10 lg:grid-cols-2">
        <div>
          <p className="kicker">Getting started</p>
          <h2 className="title">
            Your rules, from the first greeting to the handoff.
          </h2>
          <p className="lead max-w-md">
            Bring your business details, opening hours, FAQs, appointment rules,
            escalation contacts and a list of your calendar and software
            requirements.
          </p>
        </div>
        <ol className="space-y-7">
          {steps.map(([title, text], i) => (
            <li key={title} className="flex gap-5">
              <span className="font-semibold text-electric">0{i + 1}</span>
              <div>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-1 leading-relaxed text-slate-600">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
