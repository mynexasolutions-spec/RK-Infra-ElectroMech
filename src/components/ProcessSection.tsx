import React from "react";
import {
  ClipboardList,
  Search,
  Wrench,
  BadgeCheck,
  Users,
  ArrowRight,
} from "lucide-react";
import { WORKING_PROCESS } from "@/data/siteData";

function ProcessIcon({
  icon,
}: {
  icon: (typeof WORKING_PROCESS)[number]["icon"];
}) {
  const cls = "w-6 h-6 text-white stroke-[1.9]";
  switch (icon) {
    case "clipboard":
      return <ClipboardList className={cls} />;
    case "search":
      return <Search className={cls} />;
    case "wrench":
      return <Wrench className={cls} />;
    case "check":
      return <BadgeCheck className={cls} />;
    case "handshake":
      return <Users className={cls} />;
  }
}

export function ProcessSection() {
  return (
    <section className="bg-white pb-16 sm:pb-20 pt-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="section-eyebrow">
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight text-neutral-950">
              Our Working Process
            </h2>
          </div>
        </div>

        <div className="mt-9 rounded-2xl lg:rounded-full bg-[#f4f5f7] border border-neutral-200/70 px-5 py-6 sm:px-10 shadow-xs">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-5 lg:gap-2">
            {WORKING_PROCESS.map((step, index) => (
              <React.Fragment key={step.label}>
                <div className="flex flex-col items-center text-center max-w-[200px] lg:max-w-[165px]">
                  <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#d91424] flex items-center justify-center shadow-md shadow-red-900/20">
                    <ProcessIcon icon={step.icon} />
                  </div>
                  <span className="mt-3 text-sm font-bold text-neutral-900 leading-snug">
                    {step.label}
                  </span>
                </div>

                {index < WORKING_PROCESS.length - 1 && (
                  <ArrowRight
                    aria-hidden="true"
                    className="w-5 h-5 text-[#d91424] shrink-0 rotate-90 lg:rotate-0 opacity-85"
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
