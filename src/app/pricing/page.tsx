import Link from "next/link";
import { Check } from "lucide-react";
import { constructMetadata } from "@/lib/seo";
import { pricing } from "@/lib/pricing";
import { brand } from "@/lib/brand";
import { PrimaryCTA } from "@/components/ui/cta-buttons";
import { FAQ } from "@/components/sections/faq";
export const metadata = constructMetadata({
  title: "AI receptionist pricing and custom quotes",
  description:
    "See how monthly calls, locations, appointment rules, software and support influence a custom VoiceHarbor AI proposal.",
  path: "/pricing",
});
export default function Pricing() {
  return (
    <>
      <section className="wash block-space">
        <div className="wrap">
          <p className="kicker">Pricing</p>
          <h1 className="title">{pricing.title}</h1>
          <p className="lead">
            Tell us how your team handles calls today. Compare the proposed
            setup, ongoing service and usage costs before deciding.
          </p>
          <div className="mt-7 flex flex-wrap gap-4">
            <PrimaryCTA />
            <Link href={brand.quote} className="secondary inline-flex">
              Request a quote
            </Link>
          </div>
        </div>
      </section>
      <div className="wrap block-space grid gap-10 border-b lg:grid-cols-2">
        {[pricing.factors, pricing.scope].map((items, i) => (
          <section key={i}>
            <h2 className="mb-6 text-2xl font-semibold">
              {i ? "What a proposal may include" : "What shapes your quote"}
            </h2>
            <ul className="space-y-5">
              {items.map((item) => (
                <li className="flex gap-3 text-slate-600" key={item}>
                  <Check size={20} className="shrink-0 text-electric" />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <FAQ title="Pricing questions" questions={pricing.questions} />
    </>
  );
}
