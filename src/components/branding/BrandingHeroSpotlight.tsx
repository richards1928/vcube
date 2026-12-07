"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Sparkles, Building2 } from "lucide-react";

interface HeroSpotlightItem {
  id: string;
  number: string;
  title: string;
  category: string;
  clientContext: string;
  src: string;
  alt: string;
}

const HERO_SPOTLIGHT_ITEMS: HeroSpotlightItem[] = [
  {
    id: "spotlight-1",
    number: "01",
    title: "High-Rise Commercial Curtain-Wall Facade Signage",
    category: "Facade & Building Signage",
    clientContext: "Commercial IT Park (Kotak & SpringML)",
    src: "/images/branding/branding-18-kotak-springml-facade-signage.webp",
    alt: "Outdoor commercial glass curtain-wall facade featuring Kotak and SpringML 3D architectural signage",
  },
  {
    id: "spotlight-2",
    number: "02",
    title: "Circular Halo-Lit Stone & Fluted Wood Plaque",
    category: "Dimensional Signage",
    clientContext: "Paradise Stile Studio Experience Centre",
    src: "/images/branding/branding-28-paradise-circular-backlit-plaque.webp",
    alt: "Circular sandstone disc with 3D acrylic letters and perimeter halo lighting on dark fluted timber cladding",
  },
  {
    id: "spotlight-3",
    number: "03",
    title: "Avendus 3D Dimensional Corporate Lettering",
    category: "Corporate Reception Signage",
    clientContext: "Avendus Reception Feature Wall",
    src: "/images/branding/branding-16-avendus-dimensional-lettering.webp",
    alt: "Matte-black 3D dimensional lettering with contrasting red chevron logo on sandstone-effect plaster wall",
  },
  {
    id: "spotlight-4",
    number: "04",
    title: "Corporate Collaborative Office Architectural Mural",
    category: "Custom Architectural Murals",
    clientContext: "Tech Workplace Collaborative Lounge",
    src: "/images/branding/branding-12-plymouth-dumbo-office-wall-mural.webp",
    alt: "Handcrafted architectural line-art cityscape mural on corporate collaborative lounge wall",
  },
];

export function BrandingHeroSpotlight() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto rotate every 6 seconds unless user navigates
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_SPOTLIGHT_ITEMS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_SPOTLIGHT_ITEMS[currentIndex];

  const handlePrev = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + HERO_SPOTLIGHT_ITEMS.length) % HERO_SPOTLIGHT_ITEMS.length
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % HERO_SPOTLIGHT_ITEMS.length);
  };

  return (
    <div className="relative w-full h-[460px] sm:h-[520px] lg:h-[580px] rounded-xl border border-white/10 bg-[#121417] overflow-hidden shadow-2xl group">
      {/* Background Image with Crossfade */}
      {HERO_SPOTLIGHT_ITEMS.map((item, idx) => (
        <div
          key={item.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
          }`}
        >
          <Image
            src={item.src}
            alt={item.alt}
            fill
            priority={idx === 0}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center transition-transform duration-10000 ease-linear scale-100 group-hover:scale-105"
          />
        </div>
      ))}

      {/* Deep Gradient Overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#090B0D] via-[#090B0D]/30 to-black/20" />

      {/* Top Badges */}
      <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/70 backdrop-blur-md px-3.5 py-1 text-xs font-mono text-[#C6A36A]">
          <Sparkles className="h-3 w-3 text-[#C6A36A]" />
          <span>FEATURED ON-SITE INSTALLATION</span>
        </div>

        {/* Reference Counter & Arrow Controls */}
        <div className="flex items-center gap-3 bg-black/75 backdrop-blur-md border border-white/15 rounded-full px-3 py-1">
          <span className="text-xs font-mono text-[#F3F0E8]">
            <span className="text-[#C6A36A] font-bold">{current.number}</span>
            <span className="text-white/40"> / </span>
            <span>04</span>
          </span>

          <div className="flex items-center gap-1 border-l border-white/15 pl-2">
            <button
              onClick={handlePrev}
              aria-label="Previous featured installation"
              className="p-1 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next featured installation"
              className="p-1 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Info Card */}
      <div className="absolute bottom-4 left-4 right-4 z-20 rounded-lg border border-white/10 bg-[#090B0D]/85 backdrop-blur-md p-4 sm:p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C6A36A]" />
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#C6A36A]">
                {current.category}
              </span>
            </div>
            <h4 className="text-base sm:text-lg font-serif font-normal text-[#F3F0E8] leading-snug">
              {current.title}
            </h4>
            <p className="text-xs text-[#8C929A] font-mono">
              {current.clientContext}
            </p>
          </div>

          <div className="shrink-0 text-right">
            <span className="text-[9px] font-mono text-[#C6A36A] uppercase tracking-wider block">
              EXECUTION
            </span>
            <span className="text-xs font-mono text-[#F3F0E8] font-bold">
              VERIFIED
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
