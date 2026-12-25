"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { brand } from "@/lib/brand";
import { sectors } from "@/lib/industries";
import { track, attribution } from "@/lib/events";
import { Button } from "@/components/ui/button";
const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
export function ContactForm() {
  const quote = useSearchParams().get("intent") === "quote";
  // Cross-route navigation can resolve the fragment before Suspense reveals the form.
  useEffect(() => {
    const id = location.hash.slice(1);
    if (id !== "inquiry" && id !== "book-demo") return;
    const frame = requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ block: "start" });
    });
    return () => cancelAnimationFrame(frame);
  }, [quote]);
  const [status, setStatus] = useState<"idle" | "pending" | "sent" | "error">(
    "idle",
  );
  const pending = status === "pending";
  const subject = quote
    ? "VoiceHarbor quote request"
    : "VoiceHarbor business inquiry";
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const data = new FormData(event.currentTarget);
    if (data.has("botcheck")) return;
    const fields = Object.fromEntries(
      [...data.entries()].map(([key, v]) => [key, String(v).trim()]),
    );
    if (!accessKey) {
      const body = Object.entries({ ...fields, ...attribution() })
        .map(([key, val]) => `${key}: ${val}`)
        .join("\n");
      window.location.href = `mailto:${brand.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return;
    }
    setStatus("pending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        signal: AbortSignal.timeout(20000),
        body: JSON.stringify({
          ...fields,
          ...attribution(),
          subject,
          access_key: accessKey,
          botcheck: "",
        }),
      });
      if (!response.ok || (await response.json()).success !== true)
        throw new Error("Submission failed");
      setStatus("sent");
      track("inquiry_sent");
    } catch {
      setStatus("error");
    }
  }
  return (
    <section id="inquiry" className="min-w-0">
      <h2 className="text-2xl font-semibold">
        {quote ? "Request a quote" : "Send an inquiry"}
      </h2>
      <p className="mt-3 mb-5 text-slate-600">
        Email us at{" "}
        <a className="textlink break-all" href={`mailto:${brand.email}`}>
          {brand.email}
        </a>
        .
      </p>
      {status === "sent" ? (
        <p role="status" className="rounded-xl bg-blue-50 p-6">
          Thank you. Your inquiry was submitted.
        </p>
      ) : (
        <form
          onSubmit={submit}
          method="post"
          className="rounded-xl border p-4 sm:p-7"
        >
          <input
            type="checkbox"
            hidden
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
          />
          <fieldset
            disabled={pending}
            className="grid min-w-0 gap-5 text-sm font-medium sm:grid-cols-2"
          >
            {(["name", "company", "email", "phone"] as const).map((field) => (
              <label key={field} className="min-w-0">
                {
                  {
                    name: "Name",
                    company: "Company",
                    email: "Business email",
                    phone: "Phone (optional)",
                  }[field]
                }
                <input
                  name={field}
                  className="field mt-2"
                  type={
                    field === "email"
                      ? "email"
                      : field === "phone"
                        ? "tel"
                        : "text"
                  }
                  autoComplete={
                    {
                      name: "name",
                      company: "organization",
                      email: "email",
                      phone: "tel",
                    }[field]
                  }
                  required={field !== "phone"}
                  maxLength={field === "phone" ? 32 : 125}
                  pattern={
                    field === "phone"
                      ? "(?=.*[0-9])[0-9 +.\\(\\)\\-]{7,32}"
                      : field === "email"
                        ? undefined
                        : ".*\\S.*"
                  }
                  title={
                    field === "phone"
                      ? "Use 7 to 32 characters, including your area code"
                      : undefined
                  }
                />
              </label>
            ))}
            <label className="sm:col-span-2">
              Industry
              <select
                name="industry"
                className="field mt-2"
                defaultValue=""
                required
              >
                <option value="" disabled>
                  Choose your industry
                </option>
                {sectors.map((s) => (
                  <option key={s.slug}>{s.name}</option>
                ))}
                <option>Other</option>
              </select>
            </label>
            <label className="sm:col-span-2">
              Message (optional)
              <textarea
                name="message"
                maxLength={800}
                className="field mt-2"
                rows={4}
                placeholder="What calls do you miss? Include monthly volume if known."
              />
            </label>
          </fieldset>
          <p className="my-4 text-sm leading-relaxed text-slate-600">
            {accessKey
              ? "Submissions go through Web3Forms."
              : "This opens your email app. Send the draft there to finish."}{" "}
            Please omit sensitive information.{" "}
            <Link className="textlink" href="/privacy">
              Privacy
            </Link>
          </p>
          {status === "error" && (
            <p className="mb-4 text-red-800" role="alert">
              Submission not confirmed. Your details are still here. Retry or
              email us directly.
            </p>
          )}
          <Button
            disabled={pending}
            type="submit"
            className="min-h-12 w-full hover:bg-blue-700"
            aria-live="polite"
          >
            {pending
              ? "Sending…"
              : !accessKey
                ? "Open email draft"
                : quote
                  ? "Send quote request"
                  : "Send inquiry"}
          </Button>
        </form>
      )}
    </section>
  );
}
