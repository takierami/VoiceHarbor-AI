import { CTAButtons } from "@/components/ui/cta-buttons";
import { FadeIn } from "@/components/motion/fade-in";
import { FloatingElement } from "@/components/motion/floating-element";
import { Badge } from "@/components/ui/badge";
import {
  Clock,
  MessageCircle,
  Calendar,
  Phone,
  PhoneIncoming,
  TrendingUp,
  Users,
} from "lucide-react";
import { brand } from "@/lib/brand";

const trustBadges = [
  { icon: Clock, label: "Every Call Answered" },
  { icon: MessageCircle, label: "Every Caller Treated Well" },
  { icon: Calendar, label: "Appointments Booked Automatically" },
  { icon: Phone, label: "Urgent Calls Routed" },
];

export function Hero() {
  return (
    <section className="gradient-hero relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-40" />

      <div className="container relative mx-auto px-4 py-20 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeIn>
            <Badge className="mb-6 border-white/20 bg-white/10 text-blue-100 hover:bg-white/10">
              {brand.positioning}
            </Badge>
            <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {brand.tagline}
            </h1>
            <p className="mt-4 max-w-xl text-lg font-medium leading-relaxed text-blue-100/90">
              {brand.heroSubhead}
            </p>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-blue-100/80">
              {brand.heroBody}
            </p>
            <p className="mt-4 text-base font-semibold text-white">
              {brand.primaryMessage}
            </p>
            <div className="mt-8">
              <CTAButtons />
            </div>
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {trustBadges.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/5 p-3 text-center backdrop-blur-sm"
                >
                  <Icon className="size-5 text-electric" />
                  <span className="text-xs font-medium text-blue-100/90">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.15} className="relative">
            <div className="relative mx-auto max-w-lg">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-1 shadow-glow backdrop-blur-xl">
                <div className="rounded-xl bg-navy/90 p-5">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="size-2.5 rounded-full bg-green-400" />
                      <span className="text-sm font-medium text-white">
                        Live Dashboard
                      </span>
                    </div>
                    <Badge className="bg-electric/20 text-blue-200 hover:bg-electric/20">
                      Front Desk Active
                    </Badge>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 p-3">
                      <div className="flex size-10 items-center justify-center rounded-full bg-green-500/20">
                        <Phone className="size-4 text-green-400" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-white">
                          Incoming Call — HVAC Emergency
                        </p>
                        <p className="text-xs text-blue-100/60">
                          VoiceHarbor answering • 0:42
                        </p>
                      </div>
                      <div className="size-2 animate-pulse rounded-full bg-green-400" />
                    </div>

                    <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 p-3 opacity-70">
                      <div className="flex size-10 items-center justify-center rounded-full bg-blue-500/20">
                        <PhoneIncoming className="size-4 text-blue-400" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-white">
                          Appointment Request
                        </p>
                        <p className="text-xs text-blue-100/60">Queued</p>
                      </div>
                    </div>

                    <div className="rounded-lg border border-white/10 bg-white/5 p-3">
                      <div className="mb-2 flex items-center justify-between text-xs text-blue-100/60">
                        <span>Calls Today</span>
                        <span className="text-green-400">+24%</span>
                      </div>
                      <div className="flex h-16 items-end gap-1">
                        {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map(
                          (h, i) => (
                            <div
                              key={i}
                              className="flex-1 rounded-sm bg-electric/60"
                              style={{ height: `${h}%` }}
                            />
                          )
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <FloatingElement
                className="absolute left-2 top-8 sm:-left-8"
                delay={0}
              >
                <div className="rounded-xl border border-white/20 bg-white p-4 shadow-soft">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-green-100">
                      <Phone className="size-5 text-green-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-navy">147</p>
                      <p className="text-xs text-muted-foreground">
                        Calls Answered
                      </p>
                    </div>
                  </div>
                </div>
              </FloatingElement>

              <FloatingElement
                className="absolute right-2 bottom-16 sm:-right-8"
                delay={1.5}
                duration={5}
              >
                <div className="rounded-xl border border-white/20 bg-white p-4 shadow-soft">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-blue-100">
                      <TrendingUp className="size-5 text-electric" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-navy">+40%</p>
                      <p className="text-xs text-muted-foreground">
                        Opportunities Captured
                      </p>
                    </div>
                  </div>
                </div>
              </FloatingElement>

              <FloatingElement
                className="absolute -bottom-4 left-1/2 -translate-x-1/2"
                delay={0.8}
                duration={4.5}
              >
                <div className="whitespace-nowrap rounded-xl border border-white/20 bg-white px-4 py-3 shadow-soft">
                  <div className="flex items-center gap-2">
                    <Users className="size-4 text-electric" />
                    <span className="text-sm font-medium text-navy">
                      12 appointments booked today
                    </span>
                  </div>
                </div>
              </FloatingElement>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
