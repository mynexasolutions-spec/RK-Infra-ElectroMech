import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageBannerProps {
  eyebrow: string;
  title: string;
  description: string;
  parentHref?: string;
  parentLabel?: string;
}

export function PageBanner({
  eyebrow,
  title,
  description,
  parentHref,
  parentLabel,
}: PageBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#0b0b0e] text-white py-12 sm:py-16 border-b border-white/10">
      {/* Left Diagonal Red Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-24 sm:w-36 h-full bg-gradient-to-b from-[#d91424] to-[#8a0712] opacity-90"
        style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }}
      />
      {/* Right Diagonal Red Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute bottom-0 right-0 w-48 h-full bg-[#d91424]/25"
        style={{ clipPath: "polygon(70% 0, 100% 0, 100% 100%, 25% 100%)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs font-medium text-neutral-400 mb-3"
        >
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          {parentHref && parentLabel && (
            <>
              <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
              <Link
                href={parentHref}
                className="hover:text-white transition-colors"
              >
                {parentLabel}
              </Link>
            </>
          )}
          <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
          <span className="text-[#ff3b4b]">{title}</span>
        </nav>

        <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#ff3b4b]">
          <span className="inline-block w-5 h-[2px] bg-[#d91424]" />
          <span>{eyebrow}</span>
        </div>

        <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
          {title}
        </h1>
        <p className="mt-3 text-sm sm:text-base text-neutral-300 max-w-2xl leading-relaxed">
          {description}
        </p>
      </div>
    </section>
  );
}
