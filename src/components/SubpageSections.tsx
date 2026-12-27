import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  HardHat,
  CheckCircle2,
  Zap,
  Building2,
  Users,
  Globe,
  MapPin,
  ArrowRight,
  FileCheck2,
  Wrench,
  Clock,
} from "lucide-react";
import { COMPANY_INFO, SERVICES } from "@/data/siteData";

export function CompanyVerticalsSection() {
  const verticals = [
    {
      title: "Electrical Works",
      subtitle: "Solar Plants & Power Plants",
      icon: Zap,
      points: [
        "Utility-scale solar PV mounting, string cabling & inverter stations",
        "HT/LT switchgear, transformer, MCC/PCC erection & termination",
        "IR testing, relay coordination & pre-commissioning support",
      ],
    },
    {
      title: "Infrastructure & Civil",
      subtitle: "Turnkey Site & Structural Works",
      icon: Building2,
      points: [
        "Industrial equipment foundations, RCC inverter pads & utility rooms",
        "Structural steel fabrication, alignment & heavy plant erection",
        "Complete site grading, cable trenches & MEP coordination",
      ],
    },
    {
      title: "Manpower Supply",
      subtitle: "Skilled & Unskilled (India & Overseas)",
      icon: Users,
      points: [
        "Certified industrial electricians, cable jointers & testing crews",
        "Mechanical fitters, riggers, welders, civil masons & helpers",
        "Site engineers, QA/QC supervisors & HSE safety officers",
      ],
    },
  ];

  return (
    <section className="bg-[#f5f6f8] py-16 sm:py-20 border-y border-neutral-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <div className="section-eyebrow text-sm sm:text-base font-bold text-[#d91424]">
            Core Capabilities
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-neutral-950 tracking-tight">
            End-to-End Execution Across Three Core Pillars
          </h2>
          <p className="mt-3 text-base sm:text-lg text-neutral-600 leading-relaxed">
            {COMPANY_INFO.name} (CIN: {COMPANY_INFO.cin}) delivers integrated EPC
            support, civil infrastructure, and disciplined technical manpower.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {verticals.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white rounded-2xl border border-neutral-200/80 shadow-sm p-6 sm:p-8 flex flex-col"
              >
                <div className="flex items-center gap-4">
                  <div className="w-13 h-13 rounded-xl bg-[#d91424] text-white flex items-center justify-center shrink-0 shadow-md shadow-red-900/20">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-neutral-950">
                      {item.title}
                    </h3>
                    <p className="text-sm font-semibold text-[#d91424]">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                <ul className="mt-6 space-y-3 flex-1">
                  {item.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-base text-neutral-700 leading-relaxed"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#d91424] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function SafetyQualitySection() {
  const standards = [
    {
      title: "Zero-Harm Site Safety Culture",
      desc: "Mandatory PPE compliance, daily toolbox talks, work-permit protocols, and qualified HSE officers stationed on every active site.",
      icon: HardHat,
    },
    {
      title: "Strict QA/QC & Testing Protocols",
      desc: "Stage-wise inspection checklists, torque verification, IR/continuity testing, and clean cable glanding before energizing.",
      icon: FileCheck2,
    },
    {
      title: "Schedule-Driven Mobilization",
      desc: "Rapid deployment of site teams, tools, and supervision to keep EPC milestones and plant shutdown windows on schedule.",
      icon: Clock,
    },
    {
      title: "Certified Tools & Workmanship",
      desc: "Calibrated testing instruments, certified hydraulic crimping & jointing kits, and experienced tradespeople across every discipline.",
      icon: Wrench,
    },
  ];

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-[#d91424]">
              <span className="inline-block w-6 h-[2px] bg-[#d91424]" />
              <span>HSE &amp; Quality Assurance</span>
            </div>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-neutral-950 tracking-tight">
              Built Around Safety, Compliance &amp; Engineering Precision
            </h2>
            <p className="mt-4 text-base sm:text-lg text-neutral-600 leading-relaxed">
              Every project executed by {COMPANY_INFO.shortName} follows strict
              industrial safety guidelines and client quality standards — from
              initial site mobilization through testing, commissioning, and
              handover.
            </p>
            <div className="mt-6 flex items-center gap-3.5 rounded-xl bg-red-50/80 border border-red-100 p-4 sm:p-5">
              <ShieldCheck className="w-9 h-9 text-[#d91424] shrink-0" />
              <div className="text-sm sm:text-base text-neutral-800 leading-relaxed">
                <span className="font-extrabold block text-neutral-950">
                  100% Safety &amp; PPE Compliance
                </span>
                Trained workforce equipped for high-voltage substations, solar
                parks, refineries, and industrial construction sites.
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {standards.map((std) => {
              const Icon = std.icon;
              return (
                <div
                  key={std.title}
                  className="rounded-xl border border-neutral-200/80 bg-[#f8f9fb] p-5 sm:p-6"
                >
                  <div className="w-11 h-11 rounded-lg bg-[#d91424]/10 text-[#d91424] flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-extrabold text-neutral-950">
                    {std.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-neutral-600 leading-relaxed">
                    {std.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function DetailedServicesBreakdown() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="section-eyebrow text-sm sm:text-base font-bold text-[#d91424]">
            Detailed Scope
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-neutral-950">
            Sector-Wise Execution Capabilities
          </h2>
        </div>

        <div className="space-y-10">
          {SERVICES.map((service, index) => {
            const reverse = index % 2 === 1;
            return (
              <div
                key={service.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl border border-neutral-200/80 bg-[#f8f9fb] p-5 sm:p-8"
              >
                <div
                  className={`lg:col-span-5 ${
                    reverse ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden shadow-md">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-7 ${
                    reverse ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <span className="inline-block rounded-full bg-[#d91424]/10 px-3.5 py-1 text-sm font-bold text-[#d91424]">
                    0{index + 1} / Sector Scope
                  </span>
                  <h3 className="mt-2.5 text-2xl sm:text-[26px] font-extrabold text-neutral-950">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 text-base text-neutral-600">
                    {service.summary}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.scope.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-neutral-800 bg-white rounded-lg p-3.5 border border-neutral-200/70 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#d91424] shrink-0 mt-1" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/services/${service.id}`}
                      className="inline-flex items-center gap-2 rounded-md bg-[#d91424] hover:bg-[#b50e1c] px-5 py-2.5 text-sm sm:text-base font-semibold text-white transition-colors"
                    >
                      <span>Explore {service.title}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      href="/contact"
                      className="inline-flex items-center justify-center rounded-md border border-neutral-300 bg-white hover:border-neutral-900 px-5 py-2.5 text-sm sm:text-base font-semibold text-neutral-800 transition-colors"
                    >
                      Request Quote
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function GeographicFootprintSection() {
  const regions = [
    {
      region: "Pan India Operations",
      highlight: "Solar, Thermal, Refinery & Industrial Hubs",
      details:
        "Executing large-scale solar parks, power plants, industrial refineries, and manufacturing facilities across major Indian states with full local mobilization.",
    },
    {
      region: "Middle East (Kuwait & Qatar)",
      highlight: "NBTC – Kuwait | SG Global Qatar WLL – Qatar",
      details:
        "Proven overseas experience supporting electromechanical erection, switchgear works, and certified industrial workforce deployment in Gulf projects.",
    },
    {
      region: "East Africa (Tanzania)",
      highlight:
        "Kay Douvet Engineering Ltd. | Electromech Switchgear LLC-FZ",
      details:
        "Cross-border technical delivery and switchgear engineering execution across East African industrial and power infrastructure sites.",
    },
  ];

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <div className="section-eyebrow text-sm sm:text-base font-bold text-[#d91424]">
            Geographic Presence
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-neutral-950">
            Pan India &amp; International Project Footprint
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {regions.map((item) => (
            <div
              key={item.region}
              className="rounded-2xl border border-neutral-200/80 bg-[#f8f9fb] p-6 sm:p-7 flex flex-col"
            >
              <div className="w-12 h-12 rounded-xl bg-[#16161a] text-white flex items-center justify-center mb-4">
                {item.region.includes("India") ? (
                  <MapPin className="w-5 h-5 text-[#ff3b4b]" />
                ) : (
                  <Globe className="w-5 h-5 text-[#ff3b4b]" />
                )}
              </div>
              <h3 className="text-xl font-extrabold text-neutral-950">
                {item.region}
              </h3>
              <p className="mt-1 text-sm font-bold text-[#d91424]">
                {item.highlight}
              </p>
              <p className="mt-3 text-base text-neutral-600 leading-relaxed">
                {item.details}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LeadershipStructureSection() {
  const tiers = [
    {
      role: "Board of Directors",
      lead: "Reyaz Ahmed & Kausar Sai",
      desc: "Strategic governance, EPC client relations, contract execution oversight, and domestic & overseas project expansion.",
    },
    {
      role: "Business Administration",
      lead: "Zohra Reyaz (Prity Kumari)",
      desc: "Corporate administration, vendor coordination, compliance documentation, HR mobilization, and client billing.",
    },
    {
      role: "Site Engineering & HSE",
      lead: "1000+ Skilled & Technical Workforce",
      desc: "Project engineers, QA/QC leads, safety officers, certified electricians, cable jointers, riggers, and civil crews.",
    },
  ];

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <div className="section-eyebrow text-sm sm:text-base font-bold text-[#d91424]">
            Organization
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-neutral-950">
            How Our Leadership &amp; Field Teams Deliver
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {tiers.map((tier) => (
            <div
              key={tier.role}
              className="rounded-2xl border border-neutral-200 bg-[#f8f9fb] p-6 sm:p-7"
            >
              <span className="inline-block rounded-md bg-[#d91424] px-3.5 py-1.5 text-xs sm:text-sm font-bold text-white">
                {tier.role}
              </span>
              <h3 className="mt-3 text-xl font-extrabold text-neutral-950">
                {tier.lead}
              </h3>
              <p className="mt-2 text-base text-neutral-600 leading-relaxed">
                {tier.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
