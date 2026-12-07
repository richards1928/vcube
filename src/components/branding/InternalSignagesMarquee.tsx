"use client";

import React from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import type { BrandingPhotoItem } from "@/data/brandingGallery";

interface InternalSignagesMarqueeProps {
  photos: BrandingPhotoItem[];
  isPaused: boolean;
  onSelectPhoto: (photo: BrandingPhotoItem) => void;
}

export function InternalSignagesMarquee({
  photos,
  isPaused,
  onSelectPhoto,
}: InternalSignagesMarqueeProps) {
  const renderCard = (photo: BrandingPhotoItem, idx: number, isClone: boolean) => (
    <article
      key={isClone ? `${photo.id}-clone` : photo.id}
      className="w-[280px] sm:w-[340px] lg:w-[400px] shrink-0"
    >
      <button
        type="button"
        tabIndex={isClone ? -1 : 0}
        onClick={(e) => {
          e.currentTarget.blur();
          onSelectPhoto(photo);
        }}
        aria-label={`Inspect ${photo.title}`}
        className="group block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A36A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080A0C] rounded-lg"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-white/10 bg-[#121417] transition-colors duration-300 group-hover:border-[#C6A36A]/55">
          <Image
            src={photo.src}
            alt={photo.title}
            fill
            loading={!isClone && idx < 5 ? "eager" : "lazy"}
            sizes="(max-width: 639px) 320px, (max-width: 1023px) 420px, 520px"
            className={`object-cover ${photo.imagePosition || "object-center"} transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
          />

          {/* Subtle dark bottom gradient for caption legibility */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#080A0C]/85 via-[#080A0C]/20 to-transparent"
            aria-hidden="true"
          />

          {/* Subtle expand affordance on hover */}
          <div
            className="absolute top-3 right-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
            aria-hidden="true"
          >
            <div className="rounded-md border border-[#C6A36A]/40 bg-[#080A0C]/80 p-1.5 text-[#C6A36A] backdrop-blur-sm">
              <Maximize2 className="h-3.5 w-3.5" />
            </div>
          </div>

          {/* Minimal architectural caption anchored near bottom */}
          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
            <span className="block text-[10px] font-mono uppercase tracking-[0.22em] text-[#C6A36A] mb-1">
              {String(idx + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
            </span>
            <h3 className="font-serif text-base sm:text-lg font-normal text-[#F3F0E8] leading-snug line-clamp-1 transition-colors duration-300 group-hover:text-[#DFC293]">
              {photo.title}
            </h3>
          </div>
        </div>
      </button>
    </article>
  );

  return (
    <section
      id="internal-signages-gallery"
      aria-labelledby="internal-signages-gallery-heading"
      className="space-y-8"
    >
      {/* Editorial Section Heading */}
      <div className="max-w-2xl space-y-3">
        <div className="inline-flex items-center gap-2.5">
          <span className="h-px w-6 bg-[#C6A36A]" aria-hidden="true" />
          <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.26em] text-[#C6A36A]">
            INTERNAL SIGNAGE SOLUTIONS
          </span>
        </div>

        <h3
          id="internal-signages-gallery-heading"
          className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal tracking-tight text-[#F3F0E8] leading-[1.15]"
        >
          Guiding Spaces with Purpose.
        </h3>

        <p className="text-sm sm:text-base text-[#A0A4A8] font-light leading-relaxed">
          From elegant reception branding to intuitive wayfinding systems, our internal signage solutions bring clarity, identity and sophistication to every interior.
        </p>
      </div>

      {/* Seamless Infinite Horizontal Marquee */}
      <div
        className="internal-signages-marquee-viewport relative w-full overflow-hidden py-1"
        role="region"
        aria-label="Internal Signages project showcase marquee"
      >
        {/* Subtle edge fades matching obsidian background */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 sm:w-12 bg-gradient-to-r from-[#080A0C] to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 sm:w-12 bg-gradient-to-l from-[#080A0C] to-transparent"
          aria-hidden="true"
        />

        <div
          className="internal-signages-marquee-track flex w-max"
          style={isPaused ? { animationPlayState: "paused" } : undefined}
        >
          {/* Primary Sequence */}
          <div className="flex shrink-0 items-stretch gap-5 sm:gap-6 pr-5 sm:pr-6">
            {photos.map((photo, idx) => renderCard(photo, idx, false))}
          </div>

          {/* Seamless Duplicate Sequence (hidden from assistive tech & reduced-motion users) */}
          <div
            className="flex shrink-0 items-stretch gap-5 sm:gap-6 pr-5 sm:pr-6 motion-reduce:hidden"
            aria-hidden="true"
          >
            {photos.map((photo, idx) => renderCard(photo, idx, true))}
          </div>
        </div>
      </div>

      {/* Subtle Interaction Hint */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#7E848C]">
        <span>HOVER TO PAUSE · CLICK ANY INSTALLATION TO EXPAND</span>
        <span className="text-[#C6A36A]">{photos.length} CLIENT INSTALLATIONS</span>
      </div>
    </section>
  );
}
