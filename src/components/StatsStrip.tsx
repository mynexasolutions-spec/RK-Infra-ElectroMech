import React from "react";
import { CalendarCheck, Layers, Users, Globe } from "lucide-react";
import { STATS, type StatItem } from "@/data/siteData";

function StatIcon({ icon }: { icon: StatItem["icon"] }) {
  const cls = "w-9 h-9 text-[#d91424] stroke-[1.75]";
  switch (icon) {
    case "calendar":
      return <CalendarCheck className={cls} />;
    case "layers":
      return <Layers className={cls} />;
    case "users":
      return <Users className={cls} />;
    case "globe":
      return <Globe className={cls} />;
  }
}

export function StatsStrip() {
  return (
    <section
      aria-label="Company Highlights"
      className="relative z-20 bg-white border-b border-neutral-200/80 shadow-[0_6px_24px_rgba(15,23,42,0.06)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-neutral-200">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex items-center justify-start lg:justify-center gap-4 py-3.5 sm:py-3 lg:py-1 px-4"
            >
              <div className="shrink-0">
                <StatIcon icon={stat.icon} />
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-extrabold text-neutral-950 leading-tight">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm font-medium text-neutral-600">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
