"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MapPin, X, ZoomIn, ChevronLeft, ChevronRight } from "lucide-react";
import { PROJECT_HIGHLIGHTS, FIELD_WORK_GALLERY } from "@/data/siteData";

type HighlightPreview = {
  kind: "highlight";
  title: string;
  subtitle: string;
  image: string;
  detail: string;
};

type GalleryPreview = {
  kind: "gallery";
  index: number;
};

type ModalPreview = HighlightPreview | GalleryPreview | null;

interface HighlightsSectionProps {
  initialLimit?: number;
}

export function HighlightsSection({ initialLimit }: HighlightsSectionProps) {
  const [preview, setPreview] = useState<ModalPreview>(null);
  const [expanded, setExpanded] = useState(false);

  const hasMore =
    typeof initialLimit === "number" &&
    FIELD_WORK_GALLERY.length > initialLimit;
  const visiblePhotos =
    hasMore && !expanded
      ? FIELD_WORK_GALLERY.slice(0, initialLimit)
      : FIELD_WORK_GALLERY;

  const activePhoto =
    preview?.kind === "gallery" ? FIELD_WORK_GALLERY[preview.index] : null;

  const showPrev = () => {
    if (preview?.kind !== "gallery") return;
    setPreview({
      kind: "gallery",
      index:
        (preview.index - 1 + FIELD_WORK_GALLERY.length) %
        FIELD_WORK_GALLERY.length,
    });
  };

  const showNext = () => {
    if (preview?.kind !== "gallery") return;
    setPreview({
      kind: "gallery",
      index: (preview.index + 1) % FIELD_WORK_GALLERY.length,
    });
  };

  return (
    <section id="projects" className="scroll-mt-24 bg-white py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="section-eyebrow">
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight text-neutral-950">
              Our Project Highlights
            </h2>
          </div>
        </div>

        {/* 4 Main Highlight Categories */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROJECT_HIGHLIGHTS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() =>
                setPreview({
                  kind: "highlight",
                  title: item.title,
                  subtitle: item.location,
                  image: item.image,
                  detail: item.detail,
                })
              }
              className="group relative rounded-xl overflow-hidden shadow-[0_8px_24px_rgba(15,23,42,0.1)] hover:shadow-[0_14px_32px_rgba(15,23,42,0.16)] transition-all duration-300 aspect-[16/10] w-full text-left cursor-pointer"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
              />
              <div className="absolute bottom-0 inset-x-4 sm:inset-x-5 bg-[#d91424] group-hover:bg-[#b50e1c] text-white text-center font-bold text-sm sm:text-[15px] py-2 px-3 rounded-t-md shadow-md transition-colors">
                {item.title}
              </div>
            </button>
          ))}
        </div>

        {/* Authentic Site Execution Photo Gallery */}
        <div className="mt-14 pt-12 border-t border-neutral-200/80">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-6">
            <div>
              <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#d91424]">
                On-Site Work Showcase
              </span>
              <h3 className="mt-1 text-2xl sm:text-3xl font-extrabold text-neutral-950">
                Recent Field Execution &amp; Commissioning Works
              </h3>
            </div>
            <p className="text-sm sm:text-base text-neutral-600">
              Click any site photo to inspect full view ({FIELD_WORK_GALLERY.length}{" "}
              photos)
            </p>
          </div>

          <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-4 gap-4">
            {visiblePhotos.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setPreview({ kind: "gallery", index })}
                className="group relative rounded-xl overflow-hidden bg-neutral-900 border border-neutral-200 shadow-sm hover:shadow-xl transition-all duration-300 aspect-[4/3] w-full text-left cursor-pointer"
              >
                <Image
                  src={photo.image}
                  alt={photo.title}
                  fill
                  sizes="(max-width: 480px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"
                />
                <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-black/55 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-3.5 h-3.5" />
                </span>
                <div className="absolute bottom-3 left-3.5 right-3.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-red-400">
                    {photo.category}
                  </div>
                  <div className="text-sm sm:text-base font-extrabold text-white leading-snug line-clamp-1">
                    {photo.title}
                  </div>
                </div>
              </button>
            ))}
          </div>

          {hasMore && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="inline-flex items-center justify-center rounded-md bg-[#d91424] hover:bg-[#b50e1c] px-7 py-3 text-sm sm:text-base font-bold text-white shadow-md transition-colors cursor-pointer"
              >
                {expanded ? "Show Less" : "Show More"}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Preview Modal */}
      {preview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-4"
          onClick={() => setPreview(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-[52vh] min-h-[280px] max-h-[540px] w-full bg-neutral-950">
              <Image
                src={
                  preview.kind === "highlight"
                    ? preview.image
                    : activePhoto!.image
                }
                alt={
                  preview.kind === "highlight"
                    ? preview.title
                    : activePhoto!.title
                }
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-contain"
              />

              <button
                type="button"
                aria-label="Close project preview"
                onClick={() => setPreview(null)}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/75 hover:bg-black text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {preview.kind === "gallery" && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={showPrev}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-[#d91424] text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={showNext}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-[#d91424] text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-6">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#d91424]">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>
                    {preview.kind === "highlight"
                      ? preview.subtitle
                      : activePhoto!.category}
                  </span>
                </div>
                {preview.kind === "gallery" && (
                  <span className="text-xs font-semibold text-neutral-500">
                    {preview.index + 1} / {FIELD_WORK_GALLERY.length}
                  </span>
                )}
              </div>
              <h3 className="text-xl font-extrabold text-neutral-950">
                {preview.kind === "highlight"
                  ? preview.title
                  : activePhoto!.title}
              </h3>
              <p className="mt-2 text-sm sm:text-base text-neutral-600 leading-relaxed">
                {preview.kind === "highlight"
                  ? preview.detail
                  : activePhoto!.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
