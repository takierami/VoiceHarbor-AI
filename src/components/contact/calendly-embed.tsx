"use client";
import { useEffect, useRef, useState } from "react";
import { CalendarCheck, CircleCheck, Clock3 } from "lucide-react";
import { brand } from "@/lib/brand";
import { track, attribution } from "@/lib/events";

const calendlyOrigin = new URL(brand.calendlyUrl).origin;

function BookingConfirmation({ start }: { start: Date | null }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    heading.current?.closest("section")?.scrollIntoView({ block: "nearest" });
  }, []);

  return (
    <section
      id="book-demo"
      aria-labelledby="demo-confirmed"
      className="rounded-2xl border border-blue-100 bg-white p-6 shadow-soft sm:p-9"
    >
      <CircleCheck
        aria-hidden="true"
        className="mb-5 size-11 text-emerald-700"
      />
      <h2
        id="demo-confirmed"
        ref={heading}
        tabIndex={-1}
        className="text-2xl font-semibold"
      >
        Your demo is confirmed
      </h2>
      <div className="my-6 space-y-3 rounded-xl bg-blue-50 p-5">
        <p className="flex items-center gap-3 font-semibold">
          <CalendarCheck
            aria-hidden="true"
            className="size-5 shrink-0 text-electric"
          />
          {brand.name} personalized demo
        </p>
        <p className="flex items-center gap-3 text-slate-700">
          <Clock3
            aria-hidden="true"
            className="size-5 shrink-0 text-electric"
          />
          30 minutes
        </p>
        {start && (
          <time className="block text-slate-700" dateTime={start.toISOString()}>
            {start.toLocaleString("en-US", {
              dateStyle: "full",
              timeStyle: "long",
            })}
          </time>
        )}
      </div>
      <p className="leading-7 text-slate-600">
        Check your email for the calendar invitation with your meeting time and
        joining details. No Calendly account is needed.
      </p>
    </section>
  );
}

export function CalendlyEmbed() {
  const frame = useRef<HTMLIFrameElement>(null);
  const [booking, setBooking] = useState<{ start: Date | null } | null>(null);
  const [url, setUrl] = useState("");
  const [state, setState] = useState<"loading" | "loaded" | "slow" | "error">(
    "loading",
  );
  useEffect(() => {
    const direct = new URL(brand.calendlyUrl);
    direct.search = new URLSearchParams(attribution()).toString();
    const timer = setTimeout(() => setUrl(direct.href), 0);
    return () => clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (booking) return;
    function onScheduled(message: MessageEvent) {
      if (
        message.origin !== calendlyOrigin ||
        !frame.current?.contentWindow ||
        message.source !== frame.current.contentWindow ||
        message.data?.event !== "calendly.event_scheduled"
      )
        return;

      // Calendly can send only resource URIs, without the appointment time.
      const value = message.data.payload?.event?.start_time;
      const start = typeof value === "string" ? new Date(value) : null;
      setBooking({
        start: start && Number.isFinite(start.getTime()) ? start : null,
      });
    }
    window.addEventListener("message", onScheduled);
    return () => window.removeEventListener("message", onScheduled);
  }, [booking]);
  useEffect(() => {
    if (booking || !url || state !== "loading") return;
    const timer = setTimeout(() => setState("slow"), 12000);
    return () => clearTimeout(timer);
  }, [url, state, booking]);
  if (booking) return <BookingConfirmation start={booking.start} />;
  const embed = url ? new URL(url) : null;
  if (embed) {
    embed.searchParams.set("embed_domain", window.location.hostname);
    embed.searchParams.set("embed_type", "Inline");
  }
  return (
    <section id="book-demo" className="min-w-0">
      <h2 className="text-2xl font-semibold">Book a Free Demo</h2>
      <p className="mt-3 mb-5 text-slate-600">
        Choose a time below or{" "}
        <a
          className="textlink"
          href={url || brand.calendlyUrl}
          onClick={() => track("calendar_opened")}
          target="_blank"
          rel="noopener noreferrer"
        >
          open Calendly in a new tab
        </a>
        .
      </p>
      <div className="relative h-[732px] rounded-xl border bg-white">
        {state !== "loaded" && (
          <p
            role="status"
            className="absolute inset-x-0 top-0 bg-white p-3 text-sm"
          >
            {state === "loading"
              ? "Loading Calendly…"
              : "Calendar not visible? Use the direct link above or email us."}
          </p>
        )}
        {embed && (
          <iframe
            ref={frame}
            title="Schedule a VoiceHarbor AI demo on Calendly"
            src={embed.href}
            loading="lazy"
            className="h-[730px] w-full rounded-xl border-0"
            onLoad={() => setState("loaded")}
            onError={() => setState("error")}
          />
        )}
      </div>
    </section>
  );
}
