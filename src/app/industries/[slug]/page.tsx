import Link from "next/link";
import { notFound } from "next/navigation";
import { sectors } from "@/lib/industries";
import { constructMetadata } from "@/lib/seo";
import { PrimaryCTA } from "@/components/ui/cta-buttons";
import { DemoSection } from "@/components/sections/demo-section";
import { FAQ } from "@/components/sections/faq";
export function generateStaticParams() {
  return sectors.map(({ slug }) => ({ slug }));
}
export const dynamicParams = false;
type Props = { params: Promise<{ slug: string }> };
async function industry({ params }: Props) {
  const { slug } = await params;
  return sectors.find((s) => s.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const s = await industry(props);
  return constructMetadata({
    title: s.title,
    description: s.problem,
    path: `/industries/${s.slug}`,
  });
}
export default async function IndustryPage(props: Props) {
  const s = await industry(props);
  return (
    <>
      <section className="wash block-space">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Link href="/industries" className="textlink">
              All industries
            </Link>
            <h1 className="title mt-5">{s.title}</h1>
            <p className="lead mb-7">{s.problem}</p>
            <PrimaryCTA>Book a Free Demo</PrimaryCTA>
            <p className="mt-4 text-sm text-slate-600">
              Bring a sample {s.name.toLowerCase()} call to your demo.
            </p>
          </div>
          <div className="rounded-2xl border bg-white p-6 shadow-soft sm:p-9">
            <h2 className="kicker">Example call</h2>
            <p className="text-xl font-semibold tracking-tight">{s.scenario}</p>
            <ol className="mt-6 space-y-5">
              {[s.response, s.capture, s.outcome].map((step, i) => (
                <li
                  key={step}
                  className="flex items-start gap-3 leading-7 text-slate-600"
                >
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-blue-50 text-sm font-semibold text-blue-700">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      {s.recording && <DemoSection recording={s.recording} />}
      <FAQ title={`${s.name} questions`} questions={s.faq} />
    </>
  );
}
