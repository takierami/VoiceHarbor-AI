import { constructMetadata } from "@/lib/seo";
import { brand } from "@/lib/brand";
export const metadata = {
  ...constructMetadata({
    path: "/privacy",
    title: "Website privacy and cookies — draft",
    description:
      "How inquiries, scheduling, demo playback and campaign tags work on this site.",
  }),
  robots: { index: false },
};
export default function Privacy() {
  return (
    <article className="wrap block-space max-w-3xl">
      <p className="kicker">Draft · pending legal review</p>
      <h1 className="title">Website privacy and cookies</h1>
      <h2 className="mt-9 text-xl font-semibold">Inquiries and scheduling</h2>
      <p className="lead">
        To respond to an inquiry, we ask for your name, company, email and
        industry, plus any phone number or message you choose to share. The form
        uses Web3Forms when configured. In email mode it opens your email app
        instead. Do not submit medical, legal or other sensitive details.
      </p>
      <p className="lead">
        The booking page loads Calendly, which receives browser and network
        information and may use cookies or similar storage. It collects the
        details you enter to schedule a meeting. See{" "}
        <a
          className="textlink"
          href="https://calendly.com/legal/privacy-notice"
        >
          Calendly’s privacy notice
        </a>
        .
      </p>
      <h2 className="mt-9 text-xl font-semibold">
        Calculator, recording and campaign tags
      </h2>
      <p className="lead">
        Calculator inputs stay in the page. The recorded example plays on
        request without microphone access. This site can keep referral campaign
        tags in tab session storage and include them with scheduling and inquiry
        requests. No third-party analytics tracker is installed.
      </p>
      <h2 className="mt-9 text-xl font-semibold">Questions</h2>
      <p className="lead">
        Email{" "}
        <a className="textlink break-all" href={`mailto:${brand.email}`}>
          {brand.email}
        </a>{" "}
        about your information. Operator identity, retention, hosting logs,
        vendor terms, transfers, consent choices and applicable privacy rights
        still need confirmation.
      </p>
    </article>
  );
}
