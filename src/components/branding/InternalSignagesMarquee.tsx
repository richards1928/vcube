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
        className="group block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A253] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080A0C] rounded-lg"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#C5A253]/25 bg-[#FAF9F6] transition-colors duration-300 group-hover:border-[#C5A253]/55">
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
            className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 via-35% to-transparent to-60%"
            aria-hidden="true"
          />

          {/* Subtle expand affordance on hover */}
          <div
            className="absolute top-3 right-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
            aria-hidden="true"
          >
            <div className="rounded-md border border-[#C5A253]/40 bg-[#080A0C]/80 p-1.5 text-[#D6BC83] backdrop-blur-sm">
              <Maximize2 className="h-3.5 w-3.5" />
            </div>
          </div>

          {/* Minimal architectural caption anchored near bottom */}
          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
            <span className="block text-[11px] font-mono uppercase tracking-[0.22em] text-[#D6BC83] mb-1">
              {String(idx + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
            </span>
            <h3 className="font-serif text-base sm:text-lg font-semibold text-white leading-snug line-clamp-2 transition-colors duration-300 group-hover:text-[#D6BC83]">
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
          <span className="h-px w-6 bg-[#C5A253]" aria-hidden="true" />
          <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.26em] text-[#85651F]">
            INTERNAL SIGNAGE SOLUTIONS
          </span>
        </div>

        <h3
          id="internal-signages-gallery-heading"
          className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#252525] leading-[1.15]"
        >
          Guiding Spaces with Purpose.
        </h3>

        <p className="text-sm sm:text-base text-[#666666] font-light leading-relaxed">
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
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 sm:w-12 bg-gradient-to-r from-[#FAF9F6] to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 sm:w-12 bg-gradient-to-l from-[#FAF9F6] to-transparent"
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
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#5F656C]">
        <span>HOVER TO PAUSE · CLICK ANY INSTALLATION TO EXPAND</span>
        <span className="text-[#85651F]">{photos.length} CLIENT INSTALLATIONS</span>
      </div>
    </section>
  );
}
