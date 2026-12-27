"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { useOpenContact } from "./PageShell";
import { ServicesSection } from "./ServicesSection";
import { COMPANY_INFO } from "@/data/siteData";

export function ServicesGridClient() {
  const openContact = useOpenContact();
  return <ServicesSection onOpenContact={openContact} />;
}

export function ServiceDetailActions({ serviceTitle }: { serviceTitle: string }) {
  const openContact = useOpenContact();

  return (
    <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5">
      <button
        type="button"
        onClick={() => openContact(serviceTitle)}
        className="inline-flex items-center justify-center gap-2 rounded-md bg-[#d91424] hover:bg-[#b50e1c] px-6 py-3 text-sm sm:text-base font-semibold text-white shadow-md transition-colors cursor-pointer"
      >
        <span>Request Proposal for {serviceTitle}</span>
        <ArrowRight className="w-4 h-4 shrink-0" />
      </button>

      <a
        href={COMPANY_INFO.phoneHref}
        className="inline-flex items-center justify-center gap-2 rounded-md border border-neutral-300 hover:border-neutral-900 px-5 py-3 text-sm sm:text-base font-semibold text-neutral-900 transition-colors"
      >
        <Phone className="w-4 h-4 text-[#d91424] shrink-0" />
        <span>{COMPANY_INFO.phoneDisplay}</span>
      </a>

      <Link
        href="/services"
        className="text-center sm:text-left text-sm font-semibold text-neutral-600 hover:text-[#d91424] px-2 py-2 transition-colors"
      >
        &larr; All Services
      </Link>
    </div>
  );
}
