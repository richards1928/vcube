"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const INTERIOR_PHOTOS = [
  { id: "int-01", title: "Commercial Entrance & ACP Cladding", src: "/images/interiors/interior-01.jpg" },
  { id: "int-02", title: "Corridor Wood & Laminate Wall Panelling", src: "/images/interiors/interior-02.jpg" },
  { id: "int-03", title: "Fluted Timber Corridor Feature Wall", src: "/images/interiors/interior-03.jpg" },
  { id: "int-04", title: "Full-Height Fluted Acoustic Panelling", src: "/images/interiors/interior-04.jpg" },
  { id: "int-05", title: "Hardwood Flooring & Lacquered Column", src: "/images/interiors/interior-05.jpg" },
  { id: "int-06", title: "Marble-Texture Fluted Wall Cladding", src: "/images/interiors/interior-06.jpg" },
  { id: "int-07", title: "Timber Louver & Gloss Partition Detail", src: "/images/interiors/interior-07.jpg" },
  { id: "int-08", title: "Grid False Ceiling & Roller Blinds", src: "/images/interiors/interior-08.jpg" },
];

export function InteriorsGallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % INTERIOR_PHOTOS.length
    );
  }, []);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + INTERIOR_PHOTOS.length) % INTERIOR_PHOTOS.length
    );
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, handleNext, handlePrev]);

  const activePhoto = selectedIndex !== null ? INTERIOR_PHOTOS[selectedIndex] : null;

  return (
    <section className="mt-20 pt-16 border-t border-[#C5A253]/25">
      <SectionHeading
        badge="INTERIOR GALLERY"
        title="Executed Interior Installations"
        subtitle="On-site photographs from our corporate, commercial, and residential interior fit-outs."
        className="mb-10"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {INTERIOR_PHOTOS.map((photo, idx) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setSelectedIndex(idx)}
            aria-label={`Inspect ${photo.title}`}
            className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#C5A253]/25 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A253]/60 hover:shadow-lg text-left"
          >
            <Image
              src={photo.src}
              alt={photo.title}
              fill
              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
              className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-2">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#D6BC83] block">
                  {String(idx + 1).padStart(2, "0")} / {String(INTERIOR_PHOTOS.length).padStart(2, "0")}
                </span>
                <h3 className="font-serif text-sm font-semibold text-white leading-snug mt-0.5 line-clamp-1">
                  {photo.title}
                </h3>
              </div>
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white/90">
                <Maximize2 className="h-3 w-3" />
              </span>
            </div>
          </button>
        ))}
      </div>

      {activePhoto && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-8 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-5xl rounded-2xl border border-[#C5A253]/30 bg-[#141619] p-4 sm:p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/10">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#D6BC83]">
                  {String(selectedIndex + 1).padStart(2, "0")} / {String(INTERIOR_PHOTOS.length).padStart(2, "0")}
                </span>
                <h2 className="font-serif text-lg sm:text-xl text-white mt-0.5">
                  {activePhoto.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close lightbox"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white hover:border-[#C5A253] hover:text-[#D6BC83] transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative mt-4 aspect-[4/3] w-full overflow-hidden rounded-lg bg-black">
              <Image
                src={activePhoto.src}
                alt={activePhoto.title}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>

            <div className="mt-4 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={handlePrev}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white hover:border-[#C5A253] hover:text-[#D6BC83] transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white hover:border-[#C5A253] hover:text-[#D6BC83] transition-colors"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
