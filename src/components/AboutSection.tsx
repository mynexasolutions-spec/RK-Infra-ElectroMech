import React from "react";
import Image from "next/image";
import { ShieldCheck, HardHat, Handshake, Building2 } from "lucide-react";
import { COMPANY_INFO } from "@/data/siteData";

const ABOUT_PILLARS = [
  {
    label: "Quality Execution",
    icon: ShieldCheck,
  },
  {
    label: "Safety First",
    icon: HardHat,
  },
  {
    label: "Reliable Partnerships",
    icon: Handshake,
  },
];

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 bg-white py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Photo (includes angled red bar & trapezoid frame on white) */}
          <div className="lg:col-span-5">
            <div className="relative w-full aspect-[16/10] bg-white">
              <Image
                src="/images/about-engineer-v2.jpg"
                alt="RK Infra Electromech engineer executing electrical panel work"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-contain"
              />
            </div>
          </div>

          {/* Right Content */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 text-sm sm:text-base font-bold text-[#d91424]">
              <span className="inline-block w-6 h-[2px] bg-[#d91424]" />
              <span>About Us</span>
            </div>

            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-neutral-950 tracking-tight leading-tight">
              Providing High Quality Project Execution
            </h2>

            <p className="mt-4 text-base sm:text-lg text-neutral-600 leading-relaxed max-w-2xl">
              {COMPANY_INFO.name} delivers{" "}
              <span className="font-semibold text-neutral-800">
                {COMPANY_INFO.tagline}
              </span>
              . We provide end-to-end execution across Electrical Works (Solar
              &amp; Power Plants), Turnkey Civil &amp; Structural Infrastructure,
              and Skilled &amp; Unskilled Manpower Supply across India and
              overseas.
            </p>

            {/* Official CIN Badge */}
            <div className="mt-4 inline-flex items-center gap-2 rounded-md border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-xs font-semibold text-neutral-700">
              <Building2 className="w-3.5 h-3.5 text-[#d91424]" />
              <span>CIN: {COMPANY_INFO.cin}</span>
            </div>

            {/* 3 Execution Badges */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2">
              {ABOUT_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.label}
                    className="flex items-center gap-3 rounded-lg border border-neutral-100 bg-neutral-50/70 px-3.5 py-3 sm:bg-transparent sm:border-0 sm:p-0"
                  >
                    <div className="w-11 h-11 rounded-full bg-red-50 flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6 text-[#d91424] stroke-[1.8]" />
                    </div>
                    <span className="text-sm font-bold text-neutral-900 leading-snug">
                      {pillar.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
