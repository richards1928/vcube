import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowDown } from "lucide-react";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { BrandingPortfolioGallery } from "@/components/branding/BrandingPortfolioGallery";
import { BrandingHeroSpotlight } from "@/components/branding/BrandingHeroSpotlight";
import { BrandingSolutionsSection } from "@/components/branding/BrandingSolutionsSection";

export const metadata: Metadata = {
  title: "Architectural Branding & Signage | Editorial Portfolio & Capabilities",
  description:
    "Authentic environmental branding integrated into architecture: Glass Films, Wall Graphics, Wallpapers, Internal Signages, and External Signages.",
};

export default function BrandingServicePage() {
  return (
    <div className="w-full pt-28 pb-28 bg-[#FAF9F6] text-[#252525] architectural-grid">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <ScrollReveal direction="left" distance={15} duration={0.35} className="mb-8">
          <Link
            href="/#services"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#5F656C] hover:text-[#85651F] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Services</span>
          </Link>
        </ScrollReveal>

        {/* Hero Section — Design Reference Architectural Editorial */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-24">
          <ScrollReveal direction="up" distance={16} duration={0.4} className="lg:col-span-6 space-y-6">
            {/* Reference Eyebrow: — OUR SERVICES */}
            <div className="flex items-center gap-3">
              <span className="w-6 h-[1.5px] bg-[#C5A253]" />
              <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#85651F] font-semibold">
                OUR SERVICES
              </span>
            </div>

            {/* Reference Title: BRANDING in stately serif */}
            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-[#252525] font-normal leading-none">
              BRANDING
            </h1>

            {/* Reference Subtitle: BUILDING BRANDS THAT MAKE LASTING IMPRESSIONS */}
            <h2 className="text-xs sm:text-sm font-mono uppercase tracking-[0.22em] text-[#85651F] font-medium leading-relaxed">
              BUILDING BRANDS THAT MAKE LASTING IMPRESSIONS
            </h2>

            {/* Reference Editorial Description */}
            <p className="text-sm sm:text-base text-[#9DA2A8] leading-relaxed max-w-xl">
              We craft powerful brand identities that tell your story, connect with your audience and set you apart. From architectural concept to physical site execution, we bring your brand to life across commercial facades, 3D dimensional signage, environmental murals, and precision acoustic glass partitions.
            </p>

            {/* Reference CTAs */}
            <div className="pt-3 flex flex-wrap items-center gap-4">
              <a
                href="#editorial-portfolio"
                className="inline-flex items-center gap-2 rounded-lg border border-[#252525]/25 bg-[#FFFFFF] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#252525] hover:border-[#C5A253] hover:bg-[#FFFFFF] transition-all group"
              >
                <span>Explore Our Work</span>
                <ArrowDown className="h-3.5 w-3.5 text-[#85651F] group-hover:translate-y-0.5 transition-transform" />
              </a>

              <WhatsAppButton
                service="branding"
                label="Discuss Scope on WhatsApp"
                variant="primary"
              />
            </div>
          </ScrollReveal>

          {/* Right Column: Hero Architectural Carousel (Reference 01/04) */}
          <ScrollReveal direction="up" distance={16} scale={0.99} duration={0.45} delay={0.05} className="lg:col-span-6">
            <BrandingHeroSpotlight />
          </ScrollReveal>
        </div>

        {/* SECTION 1: Redesigned Architectural Branding Solutions (3 + 2 Editorial Grid) */}
        <BrandingSolutionsSection />

        {/* SECTION 2: Editorial Masonry Portfolio Showcase */}
        <div className="border-t border-[#C5A253]/25 pt-16 mb-24">
          <ScrollReveal direction="up" distance={16} duration={0.4} className="mb-12">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xs font-mono text-[#85651F] uppercase tracking-[0.25em]">
                02 // EDITORIAL PORTFOLIO
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#252525] font-normal tracking-tight">
              Authentic Architectural & Environmental Showcase
            </h2>
            <p className="text-sm text-[#9DA2A8] max-w-3xl mt-3 leading-relaxed">
              An editorial masonry portfolio spanning 29 verified on-site installations: high-rise commercial facades, dimensional 3D signage, custom murals, and precision glass privacy partitions.
            </p>
          </ScrollReveal>

          <BrandingPortfolioGallery />
        </div>

        {/* SECTION 3: Technical & Structural Engineering Specifications */}
        <div className="border-t border-[#C5A253]/25 pt-16 mb-24">
          <div className="rounded-xl border border-[#C5A253]/25 bg-[#FAF9F6]/70 p-8 sm:p-10 backdrop-blur-md">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-[#85651F]">
                  Weather-Proof Modules
                </span>
                <h3 className="text-lg font-medium text-[#252525] font-heading">
                  IP67 Sealed LED Systems
                </h3>
                <p className="text-xs text-[#9DA2A8] leading-relaxed">
                  All external 3D illuminated letters, facade boxes, and pylon lights are engineered with Samsung/Osram IP67 waterproof LED modules with Meanwell drivers for monsoon and thermal endurance.
                </p>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-[#85651F]">
                  Substrate Engineering
                </span>
                <h3 className="text-lg font-medium text-[#252525] font-heading">
                  PVDF Coated 4mm ACP
                </h3>
                <p className="text-xs text-[#9DA2A8] leading-relaxed">
                  External facade cladding utilizes 4mm PVDF-coated aluminum composite panels (0.5mm coil thickness) anchored to anti-corrosive galvanized iron framework grids.
                </p>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-[#85651F]">
                  Solar & Glazing Control
                </span>
                <h3 className="text-lg font-medium text-[#252525] font-heading">
                  99% UV Rejection Films
                </h3>
                <p className="text-xs text-[#9DA2A8] leading-relaxed">
                  Commercial privacy and sun-control architectural films reject up to 78% total solar heat and 99% UV rays, protecting interiors while preserving exterior visibility.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 4: Bottom Consultation Banner */}
        <div className="rounded-xl border border-[#C5A253]/30 bg-gradient-to-r from-[#FAF9F6] via-[#F4EFE6] to-[#FAF9F6] p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#85651F]">
              FACADE & ENVIRONMENTAL ESTIMATION
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif text-[#252525] font-normal leading-tight">
              Ready to transform your commercial facade or workspace?
            </h2>
            <p className="text-sm text-[#9DA2A8] max-w-xl leading-relaxed">
              Connect directly with our architectural branding team on WhatsApp to review CAD elevations, verify material specifications, or schedule an on-site survey.
            </p>
          </div>

          <div className="shrink-0">
            <WhatsAppButton
              service="branding"
              label="Open Branding WhatsApp"
              variant="primary"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
