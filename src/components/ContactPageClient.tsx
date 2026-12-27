"use client";

import React, { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Building2,
  Send,
  CheckCircle2,
} from "lucide-react";
import { COMPANY_INFO, SERVICES } from "@/data/siteData";

export function ContactPageClient() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(SERVICES[0].title);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="bg-[#f5f6f8] py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Info Cards */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-2xl border border-neutral-200/80 shadow-sm p-6 sm:p-8">
              <span className="text-sm font-bold uppercase tracking-wider text-[#d91424]">
                Head Office &amp; Corporate Details
              </span>
              <h2 className="mt-2 text-2xl sm:text-[26px] font-extrabold text-neutral-950 leading-snug">
                {COMPANY_INFO.name}
              </h2>
              <p className="mt-1.5 text-base text-neutral-600">
                {COMPANY_INFO.tagline}
              </p>

              <div className="mt-6 space-y-5 text-base text-neutral-700">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center shrink-0">
                    <Building2 className="w-5 h-5 text-[#d91424]" />
                  </div>
                  <div>
                    <div className="text-xs sm:text-sm font-bold uppercase tracking-wide text-neutral-500">
                      CIN
                    </div>
                    <div className="font-bold text-base text-neutral-900">
                      {COMPANY_INFO.cin}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#d91424]" />
                  </div>
                  <div>
                    <div className="text-xs sm:text-sm font-bold uppercase tracking-wide text-neutral-500">
                      Registered Office
                    </div>
                    <div className="leading-relaxed text-base text-neutral-800">
                      {COMPANY_INFO.address}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[#d91424]" />
                  </div>
                  <div>
                    <div className="text-xs sm:text-sm font-bold uppercase tracking-wide text-neutral-500">
                      Phone / WhatsApp
                    </div>
                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="font-bold text-base text-neutral-900 hover:text-[#d91424] transition-colors"
                    >
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[#d91424]" />
                  </div>
                  <div>
                    <div className="text-xs sm:text-sm font-bold uppercase tracking-wide text-neutral-500">
                      Email
                    </div>
                    <a
                      href={COMPANY_INFO.emailHref}
                      className="font-semibold text-base text-neutral-900 hover:text-[#d91424] break-all transition-colors"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-neutral-200 flex flex-col sm:flex-row flex-wrap gap-3">
                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#22c55e] hover:bg-emerald-600 px-5 py-3 text-sm sm:text-base font-bold text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>Chat on WhatsApp</span>
                </a>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#16161a] hover:bg-black px-5 py-3 text-sm sm:text-base font-bold text-white transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>Call Directly</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Inquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-neutral-200/80 shadow-sm p-6 sm:p-8">
            <h2 className="text-2xl sm:text-[26px] font-extrabold text-neutral-950">
              Send Project or Manpower Inquiry
            </h2>
            <p className="mt-1.5 text-base text-neutral-600">
              For project inquiries, tenders, or manpower requirements, submit
              the form below or message us directly on WhatsApp.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-xl bg-emerald-50 border border-emerald-200 p-6 text-center">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-3" />
                <h3 className="text-lg font-extrabold text-neutral-950">
                  Inquiry Submitted Successfully
                </h3>
                <p className="mt-1.5 text-sm text-neutral-700">
                  Thank you, <span className="font-semibold">{name}</span>. Our
                  team will review your requirements for{" "}
                  <span className="font-semibold">{service}</span> and get back
                  to you promptly.
                </p>
                <div className="mt-5 flex justify-center gap-3">
                  <a
                    href={COMPANY_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#22c55e] hover:bg-emerald-600 px-4 py-2 text-sm font-semibold text-white"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Message on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm font-semibold text-neutral-700 hover:bg-neutral-50 cursor-pointer"
                  >
                    Send Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-neutral-800 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-lg border border-neutral-300 px-4 py-3 text-base text-neutral-900 focus:border-[#d91424] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-neutral-800 mb-1.5">
                      Company / Organization
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Company name"
                      className="w-full rounded-lg border border-neutral-300 px-4 py-3 text-base text-neutral-900 focus:border-[#d91424] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-neutral-800 mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full rounded-lg border border-neutral-300 px-4 py-3 text-base text-neutral-900 focus:border-[#d91424] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-neutral-800 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-lg border border-neutral-300 px-4 py-3 text-base text-neutral-900 focus:border-[#d91424] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-neutral-800 mb-1.5">
                    Service Category
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full rounded-lg border border-neutral-300 px-4 py-3 text-base text-neutral-900 bg-white focus:border-[#d91424] focus:outline-none"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-neutral-800 mb-1.5">
                    Project / Manpower Scope *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your site location, project scope, timeline, or manpower requirement..."
                    className="w-full rounded-lg border border-neutral-300 px-4 py-3 text-base text-neutral-900 focus:border-[#d91424] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-[#d91424] hover:bg-[#b50e1c] px-7 py-3.5 text-base font-bold text-white shadow-md transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Additional Engagement & Tender Guide */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl border border-neutral-200/80 p-6 shadow-xs">
            <span className="text-sm font-bold uppercase tracking-wider text-[#d91424]">
              01 / EPC &amp; Subcontracting
            </span>
            <h3 className="mt-1.5 text-xl font-extrabold text-neutral-950">
              Tenders &amp; BOQ Inquiries
            </h3>
            <p className="mt-2 text-base text-neutral-600 leading-relaxed">
              Share your project location, BOQ scope (Solar, Power Plant,
              Switchgear, or Civil), and tentative schedule for prompt
              technical &amp; commercial quotes.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-neutral-200/80 p-6 shadow-xs">
            <span className="text-sm font-bold uppercase tracking-wider text-[#d91424]">
              02 / Workforce Mobilization
            </span>
            <h3 className="mt-1.5 text-xl font-extrabold text-neutral-950">
              India &amp; Overseas Manpower
            </h3>
            <p className="mt-2 text-base text-neutral-600 leading-relaxed">
              Specify trade categories (electricians, cable jointers, fitters,
              welders, riggers, helpers), headcount, and mobilization dates.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-neutral-200/80 p-6 shadow-xs">
            <span className="text-sm font-bold uppercase tracking-wider text-[#d91424]">
              03 / Official Channels
            </span>
            <h3 className="mt-1.5 text-xl font-extrabold text-neutral-950">
              Connect on Social Media
            </h3>
            <ul className="mt-3 space-y-2.5 text-base">
              {COMPANY_INFO.socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-neutral-800 hover:text-[#d91424] hover:underline underline-offset-4 transition-colors"
                  >
                    {social.name}: {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
