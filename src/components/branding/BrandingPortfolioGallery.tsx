"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import Image from "next/image";
import {
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import {
  BRANDING_GALLERY,
  BRANDING_CATEGORIES_META,
  type BrandingPhotoItem,
  type BrandingCategoryMeta,
} from "@/data/brandingGallery";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { GlassFilmsMarquee } from "@/components/branding/GlassFilmsMarquee";
import { WallpapersMarquee } from "@/components/branding/WallpapersMarquee";
import { WallGraphicsMarquee } from "@/components/branding/WallGraphicsMarquee";
import { ExternalSignagesMarquee } from "@/components/branding/ExternalSignagesMarquee";
import { InternalSignagesMarquee } from "@/components/branding/InternalSignagesMarquee";

export function BrandingPortfolioGallery() {
  const [activeCategory, setActiveCategory] = useState<BrandingCategoryMeta["id"]>("all");
  const [selectedPhoto, setSelectedPhoto] = useState<BrandingPhotoItem | null>(null);

  // Listen for discipline selection from BrandingSolutionsSection cards
  useEffect(() => {
    const handleExternalFilter = (event: Event) => {
      const customEvent = event as CustomEvent<{ category?: BrandingCategoryMeta["id"] }>;
      if (customEvent.detail?.category) {
        setActiveCategory(customEvent.detail.category);
      }
    };

    window.addEventListener("vcube:branding-filter", handleExternalFilter);
    return () => window.removeEventListener("vcube:branding-filter", handleExternalFilter);
  }, []);

  // Filter photos
  const filteredPhotos = useMemo(() => {
    if (activeCategory === "all") return BRANDING_GALLERY;
    return BRANDING_GALLERY.filter((p) => p.categorySlug === activeCategory);
  }, [activeCategory]);

  const activeMeta = useMemo(() => {
    return (
      BRANDING_CATEGORIES_META.find((m) => m.id === activeCategory) ||
      BRANDING_CATEGORIES_META[0]
    );
  }, [activeCategory]);

  // Lightbox keyboard navigation
  const currentIndex = useMemo(() => {
    if (!selectedPhoto) return -1;
    return filteredPhotos.findIndex((p) => p.id === selectedPhoto.id);
  }, [selectedPhoto, filteredPhotos]);

  const handleNext = useCallback(() => {
    if (currentIndex < 0 || filteredPhotos.length === 0) return;
    const nextIdx = (currentIndex + 1) % filteredPhotos.length;
    setSelectedPhoto(filteredPhotos[nextIdx]);
  }, [currentIndex, filteredPhotos]);

  const handlePrev = useCallback(() => {
    if (currentIndex < 0 || filteredPhotos.length === 0) return;
    const prevIdx = (currentIndex - 1 + filteredPhotos.length) % filteredPhotos.length;
    setSelectedPhoto(filteredPhotos[prevIdx]);
  }, [currentIndex, filteredPhotos]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedPhoto) return;
      if (e.key === "Escape") setSelectedPhoto(null);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedPhoto, handleNext, handlePrev]);

  // Prevent body scroll when lightbox is open
  useEffect(() => {
    if (selectedPhoto) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedPhoto]);

  return (
    <div id="editorial-portfolio" className="relative w-full">
      {/* Editorial Main Section Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Numbered Category Navigation & Editorial Context (Desktop Sidebar) */}
        <aside className="lg:col-span-3 lg:sticky lg:top-28 space-y-8">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.25em] text-[#85651F] mb-4">
              <span className="w-4 h-[1px] bg-[#C5A253]" />
              <span>DISCIPLINE INDEX</span>
            </div>

            {/* Desktop Vertical Category List (Reference Design) */}
            <nav className="space-y-1 hidden lg:block" aria-label="Branding Disciplines">
              {BRANDING_CATEGORIES_META.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`group w-full flex items-center justify-between text-left py-3 px-4 border-l-2 transition-all duration-300 ${
                      isActive
                        ? "border-[#C5A253] bg-[#FFFFFF]/80 text-[#252525] font-medium shadow-sm"
                        : "border-transparent text-[#5F656C] hover:text-[#85651F] hover:bg-[#FFFFFF]/30"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`text-xs font-mono transition-colors ${
                          isActive ? "text-[#85651F]" : "text-[#555C66] group-hover:text-[#85651F]"
                        }`}
                      >
                        {cat.number}
                      </span>
                      <span className="text-xs uppercase tracking-wider">
                        {cat.label}
                      </span>
                    </div>
                    <span
                      className={`text-[11px] font-mono px-2 py-0.5 rounded ${
                        isActive
                          ? "bg-[#C5A253]/20 text-[#85651F]"
                          : "bg-[#FAF9F6] text-[#555C66] group-hover:text-[#5F656C]"
                      }`}
                    >
                      {cat.count}
                    </span>
                  </button>
                );
              })}
            </nav>

            {/* Mobile / Tablet Horizontal Category Scroll */}
            <div className="lg:hidden flex items-center gap-2 overflow-x-auto pb-3 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
              {BRANDING_CATEGORIES_META.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`shrink-0 flex items-center gap-2 px-3.5 py-2 rounded-full border text-xs font-mono tracking-wider uppercase transition-all ${
                      isActive
                        ? "border-[#C5A253] bg-[#C5A253]/15 text-[#85651F]"
                        : "border-[#C5A253]/25 bg-[#FFFFFF] text-[#555555] hover:border-[#C5A253]/50"
                    }`}
                  >
                    <span className="text-[11px] opacity-70">{cat.number}</span>
                    <span>{cat.shortLabel}</span>
                    <span className="text-[11px] opacity-60">({cat.count})</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dynamic Editorial Callout Box (Reference Match) */}
          <div className="border border-[#C5A253]/25 bg-[#FAF9F6]/90 p-6 rounded-lg space-y-3 backdrop-blur-sm">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C5A253]" />
              <span className="text-[11px] font-mono tracking-[0.2em] text-[#85651F] uppercase font-bold">
                {activeMeta.headline}
              </span>
            </div>
            <p className="text-xs text-[#9DA2A8] leading-relaxed">
              {activeMeta.editorial}
            </p>
            <div className="pt-2">
              <WhatsAppButton
                service="branding"
                label="Enquire Discipline"
                variant="compact"
              />
            </div>
          </div>
        </aside>

        {/* Right Column: Editorial Masonry Gallery Grid */}
        <main className="lg:col-span-9 space-y-8">
          {/* Active Filter Header */}
          <div className="flex items-center justify-between border-b border-[#C5A253]/25 pb-4">
            <div className="flex items-center gap-3">
              <h2 className="text-xl sm:text-2xl font-serif text-[#252525] font-semibold tracking-wide">
                {activeMeta.label}
              </h2>
              <span className="text-xs font-mono text-[#85651F] bg-[#C5A253]/10 px-2 py-0.5 rounded border border-[#C5A253]/20">
                {filteredPhotos.length} {filteredPhotos.length === 1 ? "Installation" : "Installations"}
              </span>
            </div>

            <div className="text-[11px] font-mono text-[#5F656C] hidden sm:block">
              CLICK CARD TO INSPECT ARCHITECTURAL SPECS
            </div>
          </div>

          {/* Dedicated Infinite Horizontal Marquees (Glass Films, Wallpapers & External Signages) vs Standard Editorial Masonry Grid */}
          {activeCategory === "glazing" ? (
            <GlassFilmsMarquee
              photos={filteredPhotos}
              isPaused={Boolean(selectedPhoto)}
              onSelectPhoto={setSelectedPhoto}
            />
          ) : activeCategory === "wallpapers" ? (
            <WallpapersMarquee
              photos={filteredPhotos}
              isPaused={Boolean(selectedPhoto)}
              onSelectPhoto={setSelectedPhoto}
            />
          ) : activeCategory === "external-signage" ? (
            <ExternalSignagesMarquee
              photos={filteredPhotos}
              isPaused={Boolean(selectedPhoto)}
              onSelectPhoto={setSelectedPhoto}
            />
          ) : activeCategory === "internal-signage" ? (
            <InternalSignagesMarquee
              photos={filteredPhotos}
              isPaused={Boolean(selectedPhoto)}
              onSelectPhoto={setSelectedPhoto}
            />
          ) : activeCategory === "murals" ? (
            <WallGraphicsMarquee
              photos={filteredPhotos}
              isPaused={Boolean(selectedPhoto)}
              onSelectPhoto={setSelectedPhoto}
            />
          ) : (
            <div className="columns-1 md:columns-2 lg:columns-3 gap-5 space-y-5 [column-fill:_balance]">
              {filteredPhotos.map((photo) => {
                // Determine card aspect ratio class
                let aspectClass = "aspect-[4/3]";
                if (photo.aspectRatio >= 1.7) aspectClass = "aspect-[16/9]";
                else if (photo.aspectRatio >= 1.2) aspectClass = "aspect-[4/3]";
                else if (photo.aspectRatio >= 0.95) aspectClass = "aspect-square";
                else if (photo.aspectRatio >= 0.7) aspectClass = "aspect-[3/4]";
                else aspectClass = "aspect-[9/16]";

                return (
                  <article
                    key={photo.id}
                    onClick={() => setSelectedPhoto(photo)}
                    className="break-inside-avoid mb-5 group relative cursor-pointer overflow-hidden rounded-lg border border-[#C5A253]/25 bg-[#FAF9F6] transition-all duration-300 hover:border-[#C5A253]/60 hover:shadow-xl hover:shadow-[#C5A253]/5"
                  >
                    {/* Image Container */}
                    <div className={`relative w-full ${aspectClass} overflow-hidden bg-[#FAF9F6]`}>
                      <Image
                        src={photo.src}
                        alt={photo.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className={`object-cover ${photo.imagePosition || "object-center"} transition-transform duration-700 ease-out group-hover:scale-105`}
                        loading="lazy"
                      />

                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

                      {/* Top Pill: Category & Verified Tag */}
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                        <span className="inline-flex items-center gap-1 rounded bg-black/60 backdrop-blur-md px-2 py-0.5 text-[11px] font-mono uppercase tracking-wider text-[#C5A253] border border-[#C5A253]/25">
                          {photo.category}
                        </span>
                        {photo.featured && (
                          <span className="inline-flex items-center gap-1 rounded bg-[#C5A253]/20 backdrop-blur-md px-2 py-0.5 text-[11px] font-mono uppercase tracking-wider text-[#D6BC83] border border-[#C5A253]/30">
                            <Sparkles className="h-2.5 w-2.5" />
                            <span>FEATURED</span>
                          </span>
                        )}
                      </div>

                      {/* Hover Expand Icon */}
                      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                        <div className="rounded-full bg-black/80 backdrop-blur-md p-1.5 text-[#C5A253] border border-[#C5A253]/40 shadow-lg">
                          <Maximize2 className="h-3.5 w-3.5" />
                        </div>
                      </div>

                      {/* Bottom Metadata Bar */}
                      <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 space-y-1.5">
                        <p className="text-[11px] font-mono text-white/75 uppercase tracking-wider">
                          {photo.clientContext}
                        </p>
                        <h3 className="font-serif text-base sm:text-lg text-white group-hover:text-[#D6BC83] transition-colors leading-snug">
                          {photo.title}
                        </h3>
                        <div className="pt-2 flex items-center justify-between border-t border-white/20 text-[11px] font-mono text-white/70">
                          <span className="group-hover:text-white transition-colors flex items-center gap-1">
                            Inspect Specs
                            <ArrowUpRight className="h-3 w-3 text-[#D6BC83]" />
                          </span>
                          <span className="text-[11px] uppercase tracking-widest text-[#D6BC83]">
                            VERIFIED
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Bottom Action Bar */}
          <div className="pt-8 border-t border-[#C5A253]/25 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-[#5F656C] font-mono">
              Displaying {filteredPhotos.length} verified physical installations across commercial sites
            </p>
            <div className="flex items-center gap-3">
              <WhatsAppButton
                service="branding"
                label="Initiate Branding Consultation"
                variant="primary"
              />
            </div>
          </div>
        </main>
      </div>

      {/* Full-Screen Architectural Lightbox Modal */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 sm:p-6 lg:p-8 animate-fadeIn"
          onClick={() => setSelectedPhoto(null)}
        >
          {/* Modal Container */}
          <div
            className="relative w-full max-w-5xl max-h-[92vh] flex flex-col lg:flex-row rounded-xl border border-white/15 bg-[#0F1114] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedPhoto(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-20 rounded-full bg-black/80 p-2 text-white/70 hover:text-white border border-white/20 transition-all hover:bg-black"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Navigation Controls */}
            {filteredPhotos.length > 1 && (
              <>
                <button
                  onClick={handlePrev}
                  aria-label="Previous installation"
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-20 rounded-full bg-black/80 p-2.5 text-white/70 hover:text-white border border-white/20 transition-all hover:bg-black"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={handleNext}
                  aria-label="Next installation"
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-20 rounded-full bg-black/80 p-2.5 text-white/70 hover:text-white border border-white/20 transition-all hover:bg-black lg:right-[350px]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            {/* Image Preview Box */}
            <div className="relative flex-1 min-h-[320px] sm:min-h-[440px] lg:min-h-[580px] bg-black flex items-center justify-center p-4">
              <div className="relative w-full h-full max-h-[75vh]">
                <Image
                  src={selectedPhoto.src}
                  alt={selectedPhoto.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 70vw"
                  className="object-contain"
                  priority
                />
              </div>

              {/* Counter Pill */}
              <div className="absolute bottom-4 left-4 bg-black/75 backdrop-blur-md border border-white/15 rounded-md px-3 py-1 text-xs font-mono text-white">
                <span className="text-[#D6BC83]">
                  {String(currentIndex + 1).padStart(2, "0")}
                </span>
                <span className="text-white/40"> / </span>
                <span>{String(filteredPhotos.length).padStart(2, "0")}</span>
              </div>
            </div>

            {/* Architectural Specs Sidebar */}
            <div className="w-full lg:w-[350px] shrink-0 border-t lg:border-t-0 lg:border-l border-[#C5A253]/25 p-6 sm:p-7 flex flex-col justify-between bg-[#FAF9F6] overflow-y-auto max-h-[45vh] lg:max-h-none space-y-6">
              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#85651F] block">
                    {selectedPhoto.tag}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#252525] leading-tight">
                    {selectedPhoto.title}
                  </h3>
                  <p className="text-xs font-mono text-[#5F656C]">
                    {selectedPhoto.clientContext}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#C5A253]/25">
                  <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#85651F] mb-2">
                    Architectural & Physical Specs
                  </h4>
                  <p className="text-xs text-[#555555] leading-relaxed">
                    {selectedPhoto.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#C5A253]/25 text-[11px] font-mono">
                  <div className="p-2.5 rounded bg-[#FAF9F6] border border-[#C5A253]/15">
                    <span className="text-[#5F656C] block text-[11px] uppercase">
                      Category
                    </span>
                    <span className="text-[#252525] font-medium truncate block">
                      {selectedPhoto.category}
                    </span>
                  </div>
                  <div className="p-2.5 rounded bg-[#FAF9F6] border border-[#C5A253]/15">
                    <span className="text-[#5F656C] block text-[11px] uppercase">
                      Orientation
                    </span>
                    <span className="text-[#252525] font-medium capitalize block">
                      {selectedPhoto.orientation}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#C5A253]/25 space-y-3">
                <WhatsAppButton
                  service="branding"
                  label="Enquire This Installation"
                  variant="primary"
                />
                <p className="text-[11px] font-mono text-center text-[#5F656C]">
                  Direct WhatsApp dispatch to VCube fabrication team
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
