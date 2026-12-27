"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  MapPin,
  Phone,
  Mail,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { COMPANY_INFO, SERVICES } from "@/data/siteData";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services", hasDropdown: true },
    { label: "Projects", href: "/projects" },
    { label: "Clients", href: "/clients" },
    { label: "Team", href: "/team" },
    { label: "Contact", href: "/contact" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Utility Bar */}
      <div className="bg-[#070709] text-neutral-300 border-b border-white/10 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-col md:flex-row md:items-center md:justify-between gap-1.5">
          <div className="hidden sm:flex items-start sm:items-center gap-1.5 text-neutral-300/95">
            <MapPin className="w-3.5 h-3.5 text-white shrink-0 mt-0.5 sm:mt-0" />
            <span className="leading-snug">{COMPANY_INFO.address}</span>
          </div>
          <div className="flex flex-wrap items-center justify-between sm:justify-end gap-x-4 gap-y-1 shrink-0 w-full md:w-auto">
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-white/90" />
              <span>{COMPANY_INFO.phoneDisplay}</span>
            </a>
            <span className="hidden sm:inline text-white/25">|</span>
            <a
              href={COMPANY_INFO.emailHref}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors truncate"
            >
              <Mail className="w-3.5 h-3.5 text-white/90 shrink-0" />
              <span className="truncate">{COMPANY_INFO.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="bg-[#0d0d11]/95 backdrop-blur-md border-b border-white/10 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          <Link href="/" aria-label="RK Infra Electromech Home">
            <BrandLogo variant="header" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-neutral-200">
            {navLinks.map((item) => {
              const active = isActive(item.href);
              return item.hasDropdown ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <Link
                    href={item.href}
                    className={`relative inline-flex items-center gap-1 py-2 transition-colors hover:text-[#ff3b4b] ${
                      active ? "text-[#ff3b4b]" : "text-neutral-200"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown className="w-3.5 h-3.5 opacity-80" />
                    {active && (
                      <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#d91424] rounded-full" />
                    )}
                  </Link>

                  {servicesOpen && (
                    <div className="absolute left-0 top-full pt-1 w-80">
                      <div className="rounded-xl bg-[#14141a] border border-white/10 shadow-2xl p-2.5 space-y-1">
                        {SERVICES.map((service) => (
                          <Link
                            key={service.id}
                            href={`/services/${service.id}`}
                            onClick={() => setServicesOpen(false)}
                            className="block rounded-lg px-3.5 py-2.5 text-sm text-neutral-100 hover:bg-[#d91424] hover:text-white transition-colors"
                          >
                            <div className="font-bold text-sm sm:text-[15px]">
                              {service.title}
                            </div>
                            <div className="text-xs sm:text-[13px] opacity-80 truncate">
                              {service.summary}
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`relative py-2 transition-colors hover:text-[#ff3b4b] ${
                    active ? "text-[#ff3b4b]" : "text-neutral-200"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#d91424] rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right CTA & Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#d91424] hover:bg-[#b50e1c] active:scale-[0.99] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-red-900/30 transition-all"
            >
              <span>Get in Touch</span>
            </Link>

            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center rounded-md p-2 text-neutral-200 hover:bg-white/10 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#0d0d11] px-4 py-4 space-y-1.5 max-h-[calc(100vh-7rem)] overflow-y-auto">
            {navLinks.map((item) => {
              const active = isActive(item.href);
              if (item.hasDropdown) {
                return (
                  <div key={item.label} className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex-1 rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                          active
                            ? "bg-[#d91424]/15 text-[#ff3b4b]"
                            : "text-neutral-200 hover:bg-white/5"
                        }`}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        aria-label="Toggle service subpages"
                        onClick={() => setMobileServicesOpen((p) => !p)}
                        className="rounded-lg p-2.5 text-neutral-300 hover:bg-white/10 cursor-pointer"
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            mobileServicesOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </div>
                    {mobileServicesOpen && (
                      <div className="pl-4 space-y-1 border-l border-white/15 ml-3">
                        {SERVICES.map((service) => (
                          <Link
                            key={service.id}
                            href={`/services/${service.id}`}
                            onClick={() => setMobileOpen(false)}
                            className="block rounded-lg px-3 py-2 text-sm text-neutral-300 hover:bg-[#d91424]/20 hover:text-white transition-colors"
                          >
                            {service.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                    active
                      ? "bg-[#d91424]/15 text-[#ff3b4b]"
                      : "text-neutral-200 hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-3 w-full inline-flex items-center justify-center rounded-md bg-[#d91424] hover:bg-[#b50e1c] px-4 py-3 text-base font-semibold text-white transition-colors"
            >
              <span>Get in Touch</span>
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
