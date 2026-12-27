"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Sun,
  Factory,
  HardHat,
  Users,
  CheckCircle2,
  X,
  ArrowRight,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/siteData";

function ServiceIcon({ icon }: { icon: ServiceItem["icon"] }) {
  const cls = "w-6 h-6 text-white stroke-[1.9]";
  switch (icon) {
    case "solar":
      return <Sun className={cls} />;
    case "power":
      return <Factory className={cls} />;
    case "construction":
      return <HardHat className={cls} />;
    case "manpower":
      return <Users className={cls} />;
  }
}

interface ServicesSectionProps {
  onOpenContact: (preselectedService?: string) => void;
}

export function ServicesSection({ onOpenContact }: ServicesSectionProps) {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(
    null
  );

  return (
    <section
      id="services"
      className="scroll-mt-24 bg-[#f5f6f8] py-16 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="section-eyebrow text-sm sm:text-base font-bold text-[#d91424]">
            Our Services
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-neutral-950 tracking-tight">
            We Offer Cost Efficient Engineering Services
          </h2>
        </div>

        {/* 4 Service Cards */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              onClick={() => setSelectedService(service)}
              className="group bg-white rounded-xl overflow-hidden border border-neutral-200/80 shadow-[0_6px_22px_rgba(15,23,42,0.06)] hover:shadow-[0_14px_34px_rgba(15,23,42,0.12)] hover:-translate-y-1 transition-all duration-300 flex flex-col cursor-pointer"
            >
              {/* Card Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-200">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Card Body with Overlapping Left Red Icon Badge */}
              <div className="relative px-4 pt-3 pb-5 flex-1 flex flex-col">
                <div className="flex items-start gap-3">
                  <div className="-mt-8 relative z-10 shrink-0 w-12 h-12 rounded-md bg-[#d91424] flex items-center justify-center shadow-md shadow-red-900/25 ring-2 ring-white">
                    <ServiceIcon icon={service.icon} />
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-neutral-950 leading-snug pt-0.5 group-hover:text-[#d91424] transition-colors">
                    {service.title}
                  </h3>
                </div>

                <div className="mt-auto pt-4 flex items-center justify-between text-sm sm:text-[15px] font-bold text-[#d91424]">
                  <span>View Scope</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Service Scope Quick Detail Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-neutral-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-48 w-full">
              <Image
                src={selectedService.image}
                alt={selectedService.title}
                fill
                sizes="512px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <button
                type="button"
                aria-label="Close service details"
                onClick={() => setSelectedService(null)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-4 left-5 right-5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-md bg-[#d91424] flex items-center justify-center shrink-0">
                  <ServiceIcon icon={selectedService.icon} />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-white">
                    {selectedService.title}
                  </h3>
                  <p className="text-xs text-neutral-200">
                    {selectedService.summary}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-3">
                Key Execution Capabilities
              </h4>
              <ul className="space-y-2.5">
                {selectedService.scope.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-neutral-700"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#d91424] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="rounded-md px-4 py-2 text-sm font-semibold text-neutral-600 hover:bg-neutral-100 cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedService.title;
                    setSelectedService(null);
                    onOpenContact(title);
                  }}
                  className="inline-flex items-center gap-2 rounded-md bg-[#d91424] hover:bg-[#b50e1c] px-5 py-2 text-sm font-semibold text-white cursor-pointer"
                >
                  <span>Request Proposal</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
