import React from "react";
import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#0a0a0d] text-white min-h-[460px] sm:min-h-[540px] lg:min-h-[600px] xl:min-h-[640px] flex items-center"
    >
      {/* Full-bleed Hero Background Image at full brightness & clarity */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-engineer.jpg"
          alt="Electrical engineer inspecting industrial switchgear panel"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[72%_top] md:object-top"
        />
        {/* Readability scrim only on small screens where text overlaps the subject */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0a0a0d]/90 via-[#0a0a0d]/65 to-[#0a0a0d]/25 md:hidden"
        />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="max-w-lg lg:max-w-xl">
          <div className="flex items-center gap-2.5 text-sm sm:text-base font-semibold text-neutral-100 mb-3">
            <span className="inline-block w-6 h-[2px] bg-[#d91424]" />
            <span>RK Infra Electromech Pvt. Ltd.</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.08] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
            We Build Reliable Infrastructure Solutions.
          </h1>

          <p className="mt-5 text-sm sm:text-base font-medium text-neutral-100 tracking-wide drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)]">
            Solar <span className="mx-1.5 text-neutral-400">|</span> Power
            Plant <span className="mx-1.5 text-neutral-400">|</span>{" "}
            Construction <span className="mx-1.5 text-neutral-400">|</span>{" "}
            Manpower Supply
          </p>

          <div className="mt-8 flex flex-col min-[420px]:flex-row flex-wrap items-stretch min-[420px]:items-center gap-3.5">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center rounded-md bg-[#d91424] hover:bg-[#b50e1c] px-6 py-3 text-sm sm:text-base font-semibold text-white shadow-lg shadow-red-950/50 transition-all"
            >
              <span>Our Projects</span>
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md border border-white/70 hover:border-white bg-black/35 hover:bg-white/10 px-6 py-3 text-sm sm:text-base font-semibold text-white transition-all"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
