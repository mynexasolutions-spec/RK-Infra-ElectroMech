import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { COMPANY_INFO } from "@/data/siteData";

function SocialBadge({
  platform,
}: {
  platform: "instagram" | "youtube" | "linkedin";
}) {
  if (platform === "instagram") {
    return (
      <span className="w-7 h-7 rounded-md bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af] flex items-center justify-center shrink-0">
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-white" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" className="fill-white stroke-none" />
        </svg>
      </span>
    );
  }
  if (platform === "youtube") {
    return (
      <span className="w-7 h-7 rounded-md bg-[#ff0000] flex items-center justify-center shrink-0">
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white">
          <path d="M9.5 7.5v9l7-4.5-7-4.5z" />
        </svg>
      </span>
    );
  }
  return (
    <span className="w-7 h-7 rounded-md bg-[#0a66c2] flex items-center justify-center shrink-0 text-white font-bold text-xs leading-none">
      in
    </span>
  );
}

export function CtaAndFooter() {
  return (
    <div id="contact" className="scroll-mt-24">
      {/* CTA Banner */}
      <section className="relative bg-white overflow-hidden">
        <div className="relative bg-[#9e0814] text-white overflow-hidden">
          {/* Full-width industrial power plant sunset background */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <Image
              src="/images/cta-silhouette.jpg"
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-[65%_58%]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#8f0712]/85 via-[#a60a17]/40 to-[#7d050f]/55" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Let&apos;s Build Your Next Project Together
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-white/90">
                Get in touch with our team for reliable, timely and quality
                execution.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 shrink-0 w-full md:w-auto">
              <a
                href={COMPANY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-white hover:bg-neutral-100 text-neutral-950 font-bold text-sm sm:text-base px-5 py-3.5 shadow-lg transition-all"
              >
                <Phone className="w-4 h-4 text-neutral-950 fill-neutral-950 shrink-0" />
                <span>Call / WhatsApp {COMPANY_INFO.phoneDisplay}</span>
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl border border-white/60 hover:bg-white/15 px-5 py-3.5 text-sm sm:text-base font-semibold text-white transition-colors"
              >
                Send Inquiry
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Footer */}
      <footer className="bg-[#070709] text-neutral-300 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start md:items-center">
            {/* Brand Logo */}
            <div className="md:col-span-3 md:border-r md:border-white/15 md:pr-6">
              <BrandLogo variant="footer" />
            </div>

            {/* Contact Details */}
            <div className="md:col-span-5 md:border-r md:border-white/15 md:px-6 space-y-2.5 text-xs sm:text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-white shrink-0 mt-0.5" />
                <span className="leading-relaxed text-neutral-300">
                  {COMPANY_INFO.address}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-white shrink-0" />
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-white shrink-0" />
                <a
                  href={COMPANY_INFO.emailHref}
                  className="hover:text-white transition-colors break-all"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="md:col-span-4 md:pl-4 space-y-3 text-xs sm:text-sm">
              {COMPANY_INFO.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-neutral-300 hover:text-white transition-colors group"
                >
                  <SocialBadge platform={social.platform} />
                  <span className="group-hover:underline underline-offset-4">
                    {social.label}
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-neutral-400">
            <p>
              &copy; 2026 {COMPANY_INFO.name}. All rights reserved.
            </p>
            <p>
              CIN: {COMPANY_INFO.cin} &nbsp;|&nbsp; Solar &bull; Power Plant &bull;
              Construction &bull; Manpower Supply
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
