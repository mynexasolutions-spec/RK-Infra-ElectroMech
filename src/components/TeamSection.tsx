import React from "react";
import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { COMPANY_INFO, TEAM_MEMBERS } from "@/data/siteData";

export function TeamSection() {
  return (
    <section
      id="team"
      className="scroll-mt-24 bg-[#f5f6f8] py-16 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="section-eyebrow">
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight text-neutral-950">
              Our Leadership &amp; Team
            </h2>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEAM_MEMBERS.map((member) => (
            <article
              key={member.name}
              className="bg-white rounded-xl border border-neutral-200/80 shadow-[0_6px_22px_rgba(15,23,42,0.06)] hover:shadow-[0_12px_30px_rgba(15,23,42,0.1)] transition-shadow p-4 sm:p-5 flex items-center gap-4 sm:gap-5"
            >
              {/* Portrait with Red Corner Accent */}
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-lg overflow-hidden bg-neutral-100 shrink-0 border border-neutral-200/60">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="112px"
                  className="object-cover object-top"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 right-0 w-7 h-7 bg-[#d91424]"
                  style={{ clipPath: "polygon(100% 0, 100% 100%, 0 100%)" }}
                />
              </div>

              {/* Name & Role */}
              <div className="min-w-0 flex-1">
                <h3 className="text-base sm:text-lg font-extrabold text-neutral-950 leading-snug">
                  {member.name}
                </h3>

                <span className="mt-2 inline-block rounded-md bg-[#d91424] px-3.5 py-1 text-xs sm:text-sm font-semibold text-white shadow-xs">
                  {member.role}
                </span>

                {member.phone && (
                  <div className="mt-2.5">
                    <a
                      href={COMPANY_INFO.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm sm:text-[15px] font-bold text-neutral-800 hover:text-emerald-700 transition-colors"
                    >
                      <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#22c55e] text-white shrink-0">
                        <MessageCircle className="w-3 h-3 fill-current" />
                      </span>
                      <span>{member.phone}</span>
                    </a>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
