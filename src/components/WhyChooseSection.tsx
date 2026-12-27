import React from "react";
import { Award, Zap, Settings, Users, ShieldCheck, Globe } from "lucide-react";
import { WHY_CHOOSE_ITEMS } from "@/data/siteData";

function WhyIcon({
  icon,
}: {
  icon: (typeof WHY_CHOOSE_ITEMS)[number]["icon"];
}) {
  const cls = "w-8 h-8 text-[#d91424] stroke-[1.75]";
  switch (icon) {
    case "award":
      return <Award className={cls} />;
    case "zap":
      return <Zap className={cls} />;
    case "cog":
      return <Settings className={cls} />;
    case "users":
      return <Users className={cls} />;
    case "shield":
      return <ShieldCheck className={cls} />;
    case "globe":
      return <Globe className={cls} />;
  }
}

export function WhyChooseSection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="section-eyebrow">
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight text-neutral-950">
              Why Choose{" "}
              <span className="text-[#d91424]">RK Infra Electromech?</span>
            </h2>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 lg:gap-0 lg:divide-x divide-neutral-200">
          {WHY_CHOOSE_ITEMS.map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center text-center px-3 py-4 sm:px-4 lg:py-0 rounded-xl border border-neutral-100 bg-neutral-50/70 lg:rounded-none lg:border-0 lg:bg-transparent"
            >
              <div className="mb-3">
                <WhyIcon icon={item.icon} />
              </div>
              <span className="text-sm font-bold text-neutral-900 leading-snug max-w-[150px]">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
