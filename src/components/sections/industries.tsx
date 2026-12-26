import {
  Fan,
  BriefcaseBusiness,
  HeartPulse,
  House,
  Utensils,
  CarFront,
  Wrench,
  Building2,
  ArrowUpRight,
  Smile,
} from "lucide-react";
import Link from "next/link";
import { sectors } from "@/lib/industries";
const icons: Record<string, typeof House> = {
  hvac: Fan,
  dental: Smile,
  healthcare: HeartPulse,
  legal: BriefcaseBusiness,
  "real-estate": House,
  restaurants: Utensils,
  automotive: CarFront,
  "home-services": Wrench,
  "property-management": Building2,
};
export function Industries({ directory = false }: { directory?: boolean }) {
  return (
    <section
      id="industries"
      className={
        directory ? "wrap block-space" : "border-b border-slate-200 py-10"
      }
    >
      {directory ? (
        <>
          <h1 className="title">AI receptionists by industry</h1>
          <p className="lead">
            Explore a sample call and the decisions your team controls.
          </p>
        </>
      ) : (
        <h2 className="mb-7 text-center text-xs font-semibold uppercase tracking-[.16em] text-slate-500">
          Built for service businesses
        </h2>
      )}
      <div
        className={
          directory
            ? "mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
            : "wrap grid grid-cols-2 gap-y-6 sm:grid-cols-3 lg:flex lg:flex-wrap lg:justify-between"
        }
      >
        {sectors
          .filter(
            (item) =>
              directory ||
              [
                "hvac",
                "dental",
                "legal",
                "real-estate",
                "restaurants",
                "home-services",
              ].includes(item.slug),
          )
          .map((item) => {
            const Icon = icons[item.slug] || BriefcaseBusiness;
            return (
              <Link
                key={item.slug}
                href={`/industries/${item.slug}`}
                className={
                  directory
                    ? "rounded-2xl border p-6 hover:border-electric hover:shadow-soft"
                    : "flex flex-col items-center justify-center gap-2 text-sm font-semibold tracking-tight text-slate-600 hover:text-electric sm:flex-row sm:text-base xl:gap-3 xl:text-lg"
                }
              >
                {directory ? (
                  <>
                    <h2 className="flex items-center gap-3 text-xl font-semibold">
                      <Icon className="text-electric" />
                      {item.name}
                      <ArrowUpRight className="ml-auto" size={18} />
                    </h2>
                    <p className="mt-4 leading-7 text-slate-600">
                      {item.scenario}
                    </p>
                  </>
                ) : (
                  <>
                    <Icon size={29} strokeWidth={1.75} />
                    {item.name}
                  </>
                )}
              </Link>
            );
          })}
      </div>
    </section>
  );
}
