import { DemoVideo } from "@/components/demo/demo-video";
import { sectors, type Industry } from "@/lib/industries";
import Link from "next/link";
export function DemoSection({
  recording = sectors.find((s) => s.slug === "dental")?.recording,
}: {
  recording?: Industry["recording"];
}) {
  if (!recording) return null;
  return (
    <section id="demo" className="block-space wash">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <div>
          <p className="kicker">Recorded example</p>
          <h2 className="title">{recording.title}</h2>
          <p className="lead">
            Hear how the receptionist handles a change of plans mid-call. This
            is a demonstration, not a client result.
          </p>
          <details className="my-5">
            <summary className="py-2 font-semibold">
              Read the call summary
            </summary>
            <p className="leading-7 text-slate-600">{recording.summary}</p>
          </details>
          <Link href="/industries" className="textlink">
            Read more industry scenarios
          </Link>
        </div>
        <DemoVideo recording={recording} />
      </div>
    </section>
  );
}
