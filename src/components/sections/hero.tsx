import {
  AudioLines,
  PhoneIncoming,
  UserRoundCheck,
  CalendarCheck2,
  PhoneForwarded,
  Check,
  CircleCheck,
} from "lucide-react";
import { CTAButtons } from "@/components/ui/cta-buttons";
import { brand } from "@/lib/brand";

function Waveform() {
  return (
    <svg aria-hidden="true" viewBox="0 0 456 86" className="my-4 w-full">
      <defs>
        <linearGradient id="sound">
          <stop stopColor="#4080ff" />
          <stop offset=".43" stopColor="#57deff" />
          <stop offset=".7" stopColor="#5386ff" />
          <stop offset="1" stopColor="#9a87ff" />
        </linearGradient>
      </defs>
      <path
        stroke="url(#sound)"
        strokeLinecap="round"
        strokeWidth="2.6"
        d={Array.from({ length: 114 }, (_, i) => {
          const amp = (x: number, w: number) => Math.exp(-(((i - x) / w) ** 2));
          const h =
            2 +
            (amp(14, 6) * 16 +
              amp(32, 7) * 36 +
              amp(47, 4) * 19 +
              amp(66, 7) * 39 +
              amp(84, 4) * 17 +
              amp(97, 6) * 25) *
              (0.3 + 0.7 * Math.abs(Math.sin(i * 1.87)));
          return `M${i * 4 + 2} ${(43 - h).toFixed(1)}V${(43 + h).toFixed(1)}`;
        }).join("")}
      />
    </svg>
  );
}
const activity = [
  {
    icon: UserRoundCheck,
    title: "Lead captured",
    info: "AC repair · New customer",
  },
  {
    icon: CalendarCheck2,
    title: "Appointment booked",
    info: "Tomorrow at 10:00 AM",
  },
  {
    icon: PhoneForwarded,
    title: "Human handoff",
    info: "On-call technician if urgent",
  },
];
function CallPreview() {
  return (
    <aside
      aria-label="Simulated call activity"
      className="preview mx-auto w-[96%] max-w-[490px] rounded-[23px] px-4 py-5 text-white min-[420px]:p-6 sm:p-8 lg:mr-3 xl:mr-7"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="grid size-10 place-items-center rounded-full bg-emerald-400/15 text-emerald-300 sm:size-12">
            <PhoneIncoming size={21} />
          </div>
          <div>
            <h2 className="text-[15px] font-semibold sm:text-lg">
              Incoming call
            </h2>
            <p className="text-xs text-blue-100/80 sm:text-sm">HVAC service</p>
          </div>
        </div>
        <span className="shrink-0 capitalize rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-blue-100 sm:text-xs">
          <span className="hidden min-[380px]:inline">Product </span>preview
        </span>
      </div>
      <Waveform />
      <div className="flex items-center justify-between border-b border-white/15 pb-5 text-xs text-blue-100 sm:text-sm">
        <span className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-emerald-300" />
          AI receptionist speaking
        </span>
        <span className="tabular-nums">00:42</span>
      </div>
      <ul className="mt-5 space-y-4">
        {activity.map(({ icon: Icon, title, info }, i) => (
          <li key={title} className="flex items-center gap-3 sm:gap-4">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-blue-300/10 bg-blue-400/10 text-blue-300 sm:size-11">
              <Icon size={21} />
            </span>
            <div>
              <h3 className="text-[15px] font-semibold">{title}</h3>
              <p className="mt-0.5 text-[13px] text-[#b0c3e3] sm:text-sm">
                {info}
              </p>
            </div>
            {i < 2 ? (
              <CircleCheck
                className="ml-auto shrink-0 text-emerald-300"
                size={19}
              />
            ) : (
              <span className="ml-auto hidden text-xs text-blue-200 min-[440px]:block">
                If needed
              </span>
            )}
          </li>
        ))}
      </ul>
    </aside>
  );
}
export function Hero() {
  return (
    <section className="hero-sea relative isolate overflow-hidden">
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 640"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 -z-10 h-[58%] w-full lg:h-full"
      >
        <defs>
          <linearGradient id="tide">
            <stop stopColor="#629bff" stopOpacity=".08" />
            <stop offset=".42" stopColor="#3885ff" stopOpacity=".23" />
            <stop offset="1" stopColor="#377cff" stopOpacity=".5" />
          </linearGradient>
        </defs>
        {Array.from({ length: 39 }, (_, i) => (
          <path
            key={i}
            fill="none"
            stroke="url(#tide)"
            strokeWidth="1"
            d={`M-10 ${540 + i * 4} C350 ${680 - i * 3},540 ${690 - i * 1.2},790 ${380 + i * 5} S1200 ${620 + i * 4},1460 ${128 + i * 7}`}
          />
        ))}
      </svg>
      <div className="wrap grid items-center gap-14 py-14 sm:py-20 lg:grid-cols-[1.06fr_1fr] lg:gap-8 lg:py-[clamp(80px,7vw,116px)]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-[#eaf2ff] px-3.5 py-1.5 text-[13px] font-semibold text-blue-700 sm:text-sm">
            <AudioLines size={18} />
            24/7 AI Voice Receptionist
          </p>
          <h1 className="mt-6 text-[clamp(2.55rem,8vw,4.7rem)] leading-[1.04] font-[720] tracking-[-.06em] text-[#0a1733] lg:text-[clamp(3.7rem,5.6vw,4.95rem)]">
            Every Call Finds
            <br />
            <span className="text-electric">a Harbor.</span>
          </h1>
          <p className="mt-6 max-w-[525px] text-[17px] leading-[1.58] tracking-[-.012em] text-slate-600 sm:text-[20px]">
            {brand.heroBody}
          </p>
          <div className="mt-8">
            <CTAButtons />
          </div>
          <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[13px] font-medium text-slate-600 sm:text-sm">
            {["Personalized demo", "Free of charge"].map((text) => (
              <span key={text} className="flex items-center gap-1.5">
                <Check size={16} strokeWidth={2.5} className="text-electric" />
                {text}
              </span>
            ))}
          </p>
        </div>
        <CallPreview />
      </div>
    </section>
  );
}
