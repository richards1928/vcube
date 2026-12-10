"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import type { BrandingCategoryMeta } from "@/data/brandingGallery";

interface BrandingSolutionCard {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  imagePosition?: string;
  portfolioCategory: BrandingCategoryMeta["id"];
}

const BRANDING_SOLUTIONS: BrandingSolutionCard[] = [
  {
    id: "glass-films",
    number: "01",
    title: "Glass Films",
    description:
      "Architectural frosted partitions, graduated privacy bands, and decorative glazing films engineered for natural daylight and acoustic discretion.",
    image: "/images/branding/branding-23-graduated-corridor-privacy-film.webp",
    alt: "Modern corporate office corridor with frosted glass partitions and graduated decorative privacy glass films",
    imagePosition: "object-center",
    portfolioCategory: "glazing",
  },
  {
    id: "wall-graphics",
    number: "02",
    title: "Wall Graphics",
    description:
      "Large-scale corporate narrative murals, bespoke line-art installations, and UV-cured environmental graphics tailored to workplace architecture.",
    image: "/images/branding/branding-12-plymouth-dumbo-office-wall-mural.webp",
    alt: "Contemporary office interior featuring a large-scale bespoke corporate architectural wall mural beneath a timber coffered ceiling",
    imagePosition: "object-center",
    portfolioCategory: "murals",
  },
  {
    id: "wallpapers",
    number: "03",
    title: "Wallpapers",
    description:
      "Refined textured vinyl, woven grasscloth, and commercial-grade architectural wallcoverings finished with seamless precision joinery.",
    image: "/images/branding/branding-service-wallpapers.webp",
    alt: "Premium contemporary interior showcasing warm textured architectural woven wallpaper with natural daylight",
    imagePosition: "object-center",
    portfolioCategory: "wallpapers",
  },
  {
    id: "internal-signages",
    number: "04",
    title: "Internal Signages",
    description:
      "Dimensional reception emblems, directional wayfinding systems, and architectural room identification plaques crafted in metal and acrylic.",
    image: "/images/branding/branding-service-internal-signages.webp",
    alt: "Modern corporate office interior featuring architectural directional wayfinding and room-identification signage mounted on honed stone wall",
    imagePosition: "object-center",
    portfolioCategory: "internal-signage",
  },
  {
    id: "external-signages",
    number: "05",
    title: "External Signages",
    description:
      "Weather-engineered building facade signage, illuminated 3D channel letters, and structural curtain-wall brand installations built to endure.",
    image: "/images/branding/branding-18-kotak-springml-facade-signage.webp",
    alt: "Contemporary commercial glass building facade featuring professionally installed exterior dimensional building signage",
    imagePosition: "object-center",
    portfolioCategory: "external-signage",
  },
];

export function BrandingSolutionsSection() {
  const handleExploreService = (category: BrandingCategoryMeta["id"]) => {
    window.dispatchEvent(
      new CustomEvent("vcube:branding-filter", {
        detail: { category },
      })
    );
  };

  return (
    <section
      id="branding-solutions"
      aria-labelledby="branding-solutions-heading"
      className="border-t border-[#C5A253]/25 py-20 sm:py-24"
    >
      {/* Editorial Section Heading */}
      <ScrollReveal
        direction="up"
        distance={14}
        duration={0.45}
        className="mx-auto max-w-3xl text-center space-y-4 mb-14 sm:mb-16"
      >
        <div className="inline-flex items-center justify-center gap-3">
          <span className="h-px w-6 bg-[#C5A253]" aria-hidden="true" />
          <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.28em] text-[#C5A253]">
            OUR BRANDING SOLUTIONS
          </span>
          <span className="h-px w-6 bg-[#C5A253]" aria-hidden="true" />
        </div>

        <h2
          id="branding-solutions-heading"
          className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#252525] leading-[1.12]"
        >
          Transforming Spaces Through Branding.
        </h2>

        <p className="mx-auto max-w-2xl text-sm sm:text-base text-[#666666] font-light leading-relaxed">
          From elegant interior finishes to impactful exterior signage, we deliver branding solutions that bring spaces and businesses to life.
        </p>
      </ScrollReveal>

      {/* Responsive 3 + 2 Editorial Grid:
          - Mobile: 1 card per row
          - Tablet (md): 2 cards per row (5th card balanced & centered)
          - Desktop (lg): 6-column track system -> Row 1 = 3 cards (col-span-2 each),
            Row 2 = 2 cards centered horizontally (col-start-2 & col-start-4, col-span-2 each)
            guaranteeing identical card dimensions and spacing. */}
      <ScrollReveal
        direction="up"
        distance={16}
        duration={0.45}
        stagger={0.06}
        className="grid grid-cols-1 md:grid-cols-2 md:auto-rows-fr lg:grid-cols-6 gap-6 lg:gap-7"
      >
        {BRANDING_SOLUTIONS.map((item, idx) => {
          let placementClasses = "lg:col-span-2";
          if (idx === 3) {
            placementClasses = "lg:col-span-2 lg:col-start-2";
          } else if (idx === 4) {
            placementClasses =
              "md:col-span-2 md:w-[calc(50%-0.75rem)] md:mx-auto lg:w-auto lg:mx-0 lg:col-span-2 lg:col-start-4";
          }

          return (
            <article
              key={item.id}
              id={item.id}
              className={`${placementClasses} group flex flex-col rounded-lg border border-[#C5A253]/25 bg-[#FAF9F6] overflow-hidden transition-colors duration-300 hover:border-[#C5A253]/45`}
            >
              <a
                href="#editorial-portfolio"
                onClick={() => handleExploreService(item.portfolioCategory)}
                className="flex flex-1 flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A253] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF]"
                aria-label={`Explore ${item.title} branding service`}
              >
                {/* Rectangular Image Container with Consistent 4:3 Aspect Ratio */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FAF9F6]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 580px, 640px"
                    className={`object-cover ${item.imagePosition || "object-center"} transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
                  />

                  {/* Subtle Dark Gradient Overlay for Crisp Title Legibility */}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#FFFFFF]/90 via-[#FFFFFF]/25 to-transparent transition-opacity duration-300 group-hover:from-[#FFFFFF]/85"
                    aria-hidden="true"
                  />

                  {/* Category Title Positioned Near Bottom of the Image */}
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <span className="block text-[10px] font-mono tracking-[0.22em] text-[#C5A253] mb-1">
                      {item.number}
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-normal tracking-wide text-[#252525] leading-snug transition-colors duration-300 group-hover:text-[#D6BC83]">
                      {item.title}
                    </h3>
                  </div>
                </div>

                {/* Architectural Supporting Content */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 space-y-5 bg-[#FAF9F6]">
                  <p className="text-sm text-[#666666] font-light leading-relaxed">
                    {item.description}
                  </p>

                  <div className="pt-4 border-t border-[#C5A253]/25 flex items-center justify-between">
                    <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#C5A253] group-hover:text-[#252525] transition-colors duration-300">
                      Explore Service
                    </span>
                    <ArrowRight
                      className="h-4 w-4 text-[#C5A253] transition-transform duration-300 ease-out group-hover:translate-x-1.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </a>
            </article>
          );
        })}
      </ScrollReveal>
    </section>
  );
}
