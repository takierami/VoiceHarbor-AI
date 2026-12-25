import { constructMetadata } from "@/lib/seo";
import { brand } from "@/lib/brand";
export const metadata = {
  ...constructMetadata({
    path: "/terms",
    title: "Website terms — draft",
    description:
      "Scope of website examples, calculator estimates and service proposals.",
  }),
  robots: { index: false },
};
export default function Terms() {
  return (
    <article className="wrap block-space max-w-3xl">
      <p className="kicker">Draft · pending legal review</p>
      <h1 className="title">Website terms</h1>
      <p className="lead">
        The product preview, recorded example, call scenarios and calculator
        illustrate possible workflows and assumptions. They are not customer
        results, a service agreement or a revenue guarantee.
      </p>
      <p className="lead">
        Booking a demo or requesting a quote is an inquiry. Actual availability,
        charges, third-party connections and support require a separate
        proposal. This website is not a source of emergency assistance, legal
        advice or medical advice.
      </p>
      <p className="lead">
        Operator information, jurisdiction, rights to content and any
        contractual terms remain to be reviewed. Direct questions to{" "}
        <a className="textlink break-all" href={`mailto:${brand.email}`}>
          {brand.email}
        </a>
        .
      </p>
    </article>
  );
}
