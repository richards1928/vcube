"use client";

import React from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import type { BrandingPhotoItem } from "@/data/brandingGallery";

interface WallGraphicsMarqueeProps {
  photos: BrandingPhotoItem[];
  isPaused: boolean;
  onSelectPhoto: (photo: BrandingPhotoItem) => void;
}

export function WallGraphicsMarquee({
  photos,
  isPaused,
  onSelectPhoto,
}: WallGraphicsMarqueeProps) {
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
        className="group block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A253] focus-visible:ring-offset-2 focus-visible:ring-offset-white rounded-lg"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#C5A253]/25 bg-[#FAF9F6] transition-colors duration-300 group-hover:border-[#C5A253]/55">
          <Image
            src={photo.src}
            alt={photo.title}
            fill
            loading="eager"
            sizes="(max-width: 639px) 320px, (max-width: 1023px) 420px, 520px"
            className={`object-cover ${photo.imagePosition || "object-center"} transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
          />

          {/* Subtle dark bottom gradient for caption legibility */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 via-35% to-transparent to-60%"
            aria-hidden="true"
          />

          {/* Bottom-left Index & Title */}
          <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-3">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#D6BC83] block">
                {String(idx + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
              </span>
              <h4 className="font-serif text-sm sm:text-base font-normal text-white leading-snug mt-0.5 line-clamp-1">
                {photo.title}
              </h4>
            </div>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white/90 backdrop-blur-sm transition-colors group-hover:border-[#C5A253] group-hover:text-[#D6BC83]">
              <Maximize2 className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </button>
    </article>
  );

  return (
    <div
      className="wall-graphics-marquee-viewport relative w-full overflow-hidden py-1"
      data-paused={isPaused ? "true" : "false"}
    >
      <div className="wall-graphics-marquee-track flex w-max">
        <div className="flex items-stretch gap-5 sm:gap-6 pr-5 sm:pr-6">
          {photos.map((photo, idx) => renderCard(photo, idx, false))}
        </div>
        <div
          className="flex items-stretch gap-5 sm:gap-6 pr-5 sm:pr-6"
          aria-hidden="true"
        >
          {photos.map((photo, idx) => renderCard(photo, idx, true))}
        </div>
      </div>
    </div>
  );
}
