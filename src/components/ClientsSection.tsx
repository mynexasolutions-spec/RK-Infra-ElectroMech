import React from "react";
import { Sun, Factory, HardHat, Globe } from "lucide-react";
import { CLIENT_CATEGORIES, type ClientCategory } from "@/data/siteData";

function CategoryIcon({ icon }: { icon: ClientCategory["icon"] }) {
  const cls = "w-5 h-5 text-white shrink-0 stroke-[1.8]";
  switch (icon) {
    case "solar":
      return <Sun className={cls} />;
    case "power":
      return <Factory className={cls} />;
    case "construction":
      return <HardHat className={cls} />;
    case "globe":
      return <Globe className={cls} />;
  }
}

export function ClientsSection() {
  return (
    <section
      id="clients"
      className="scroll-mt-24 bg-[#f5f6f8] py-16 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="section-eyebrow">
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight text-neutral-950">
              Our Clients &amp;{" "}
              <span className="text-[#d91424]">Project Experience</span>
            </h2>
          </div>
          <p className="mt-3 text-base sm:text-lg text-neutral-600 leading-relaxed">
            RK Infra Electromech Pvt. Ltd. has successfully executed works for
            leading companies across India and overseas in the Solar, Power
            Plant, Construction, and Manpower Supply sectors.
          </p>
        </div>

        {/* 2x2 Client Sector Cards */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {CLIENT_CATEGORIES.map((category) => (
            <div
              key={category.title}
              className="bg-white rounded-xl overflow-hidden border border-neutral-200/80 shadow-[0_6px_22px_rgba(15,23,42,0.06)] flex flex-col"
            >
              {/* Dark Header with Red Diagonal Corner */}
              <div className="relative bg-[#16161a] text-white px-5 py-3.5 flex items-center gap-3 overflow-hidden">
                <CategoryIcon icon={category.icon} />
                <h3 className="text-base sm:text-lg font-bold tracking-tight relative z-10 pr-10">
                  {category.title}
                </h3>
                <span
                  aria-hidden="true"
                  className="absolute top-0 right-0 w-14 h-full bg-[#d91424]"
                  style={{ clipPath: "polygon(45% 0, 100% 0, 100% 100%)" }}
                />
              </div>

              {/* Bullet List */}
              <div className="p-5 sm:p-6 flex-1 bg-white">
                <ul
                  className={`grid gap-x-6 gap-y-2.5 ${
                    category.twoColumns
                      ? "grid-cols-1 sm:grid-cols-2"
                      : "grid-cols-1"
                  }`}
                >
                  {category.clients.map((client) => (
                    <li
                      key={client}
                      className="flex items-center gap-2.5 text-[15px] sm:text-base font-medium text-neutral-800"
                    >
                      <span
                        aria-hidden="true"
                        className="w-2 h-2 rounded-full bg-[#d91424] shrink-0"
                      />
                      <span>{client}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
