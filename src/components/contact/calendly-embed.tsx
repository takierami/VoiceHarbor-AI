"use client";
import { useEffect, useState } from "react";
import { brand } from "@/lib/brand";
import { track, attribution } from "@/lib/events";
export function CalendlyEmbed() {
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
    if (!url || state !== "loading") return;
    const timer = setTimeout(() => setState("slow"), 12000);
    return () => clearTimeout(timer);
  }, [url, state]);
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
          <p role="status" className="absolute inset-x-0 top-0 bg-white p-3 text-sm">
            {state === "loading"
              ? "Loading Calendly…"
              : "Calendar not visible? Use the direct link above or email us."}
          </p>
        )}
        {embed && (
          <iframe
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
