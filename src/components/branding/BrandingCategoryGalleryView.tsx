"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ChevronLeft, ChevronRight, X } from "lucide-react";
import type { BrandingPhotoItem } from "@/data/brandingGallery";
import { GlassFilmsMarquee } from "@/components/branding/GlassFilmsMarquee";
import { WallGraphicsMarquee } from "@/components/branding/WallGraphicsMarquee";
import { WallpapersMarquee } from "@/components/branding/WallpapersMarquee";
import { InternalSignagesMarquee } from "@/components/branding/InternalSignagesMarquee";
import { ExternalSignagesMarquee } from "@/components/branding/ExternalSignagesMarquee";

interface BrandingCategoryGalleryViewProps {
  slug: string;
  eyebrow: string;
  title: string;
  description: string;
  photos: BrandingPhotoItem[];
}

export function BrandingCategoryGalleryView({
  slug,
  eyebrow,
  title,
  description,
  photos,
}: BrandingCategoryGalleryViewProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<BrandingPhotoItem | null>(null);

  const selectedIndex = selectedPhoto
    ? photos.findIndex((p) => p.id === selectedPhoto.id)
    : -1;

  const handleNext = useCallback(() => {
    if (selectedIndex < 0 || photos.length === 0) return;
    setSelectedPhoto(photos[(selectedIndex + 1) % photos.length]);
  }, [selectedIndex, photos]);

  const handlePrev = useCallback(() => {
    if (selectedIndex < 0 || photos.length === 0) return;
    setSelectedPhoto(photos[(selectedIndex - 1 + photos.length) % photos.length]);
  }, [selectedIndex, photos]);

  useEffect(() => {
    if (!selectedPhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedPhoto(null);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedPhoto, handleNext, handlePrev]);

  return (
    <div className="w-full pt-28 pb-24 bg-[#FAF9F6] text-[#252525] min-h-screen overflow-x-clip">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* Back to Branding */}
        <div className="mb-8">
          <Link
            href="/services/branding"
            className="inline-flex items-center gap-2 rounded-full border border-[#C5A253]/35 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#252525] hover:border-[#C5A253] hover:text-[#A48337] transition-colors shadow-sm"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Branding</span>
          </Link>
        </div>

        {/* Category Heading */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-3 mb-3">
            <span className="h-px w-6 bg-[#C5A253]" />
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A48337]">
              {eyebrow}
            </span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-[#252525] leading-[1.1]">
            {title}
          </h1>
          <p className="mt-4 text-base text-[#555555] leading-relaxed max-w-2xl">
            {description}
          </p>
        </div>

        {/* Dedicated Category Marquee */}
        {slug === "glass-films" && (
          <GlassFilmsMarquee
            photos={photos}
            isPaused={Boolean(selectedPhoto)}
            onSelectPhoto={setSelectedPhoto}
          />
        )}
        {slug === "wall-graphics" && (
          <WallGraphicsMarquee
            photos={photos}
            isPaused={Boolean(selectedPhoto)}
            onSelectPhoto={setSelectedPhoto}
          />
        )}
        {slug === "wallpapers" && (
          <WallpapersMarquee
            photos={photos}
            isPaused={Boolean(selectedPhoto)}
            onSelectPhoto={setSelectedPhoto}
          />
        )}
        {slug === "internal-signages" && (
          <InternalSignagesMarquee
            photos={photos}
            isPaused={Boolean(selectedPhoto)}
            onSelectPhoto={setSelectedPhoto}
          />
        )}
        {slug === "external-signages" && (
          <ExternalSignagesMarquee
            photos={photos}
            isPaused={Boolean(selectedPhoto)}
            onSelectPhoto={setSelectedPhoto}
          />
        )}
      </div>

      {/* Full-Screen Lightbox */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-8 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative w-full max-w-5xl rounded-2xl border border-[#C5A253]/30 bg-[#141619] p-4 sm:p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/10">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#D6BC83]">
                  {String(selectedIndex + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
                </span>
                <h2 className="font-serif text-lg sm:text-xl text-white mt-0.5">
                  {selectedPhoto.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close lightbox"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white hover:border-[#C5A253] hover:text-[#D6BC83] transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative mt-4 aspect-[4/3] w-full overflow-hidden rounded-lg bg-black">
              <Image
                src={selectedPhoto.src}
                alt={selectedPhoto.title}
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
    </div>
  );
}
