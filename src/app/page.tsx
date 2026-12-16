import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};
import { ArrowRight } from "lucide-react";
import { HeroSection } from "@/components/home/HeroSection";
import { ServicesPreviewSection } from "@/components/home/ServicesPreviewSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { ProjectsSection } from "@/components/home/ProjectsSection";
import { ProcessTimelineSection } from "@/components/home/ProcessTimelineSection";

export default function HomePage() {
  return (
    <div className="w-full flex flex-col">
      {/* SECTION 01 — HERO (1 photograph) */}
      <HeroSection />

      {/* SECTION 02 — ABOUT VCUBE (typography only, no photographs) */}
      <section
        id="about"
        className="w-full py-16 lg:py-24 bg-[#FAF9F6] text-[#252525] border-t border-[#C5A253]/20"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="max-w-3xl space-y-5">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#C5A253]" />
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A48337]">
                ABOUT VCUBE
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#252525] leading-[1.12]">
              BUILDING SPACES. CREATING VALUE.
            </h2>
            <p className="text-base sm:text-lg font-medium text-[#555555] leading-relaxed max-w-2xl">
              Vcube Infra Projects brings civil construction, bespoke interiors, and architectural branding together under one roof—delivering residential and commercial spaces with single-point accountability from foundation to handover.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 03 — OUR SERVICES (3 division photographs) */}
      <ServicesPreviewSection />

      {/* SECTION 04 — WHY VCUBE (minimal line icons, no photographs) */}
      <WhyChooseSection />

      {/* SECTION 05 — FEATURED PROJECTS (3 verified project photographs) */}
      <ProjectsSection limit={3} />

      {/* SECTION 06 — OUR PROCESS (4-step timeline, no photographs) */}
      <ProcessTimelineSection />

      {/* SECTION 07 — FINAL CTA */}
      <section className="w-full py-20 lg:py-28 bg-[#FFFFFF] text-[#252525] border-t border-[#C5A253]/20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#252525]">
              LET&apos;S BUILD SOMETHING MEANINGFUL.
            </h2>
            <p className="text-base font-medium text-[#555555] leading-relaxed">
              Have a residential, commercial or interior project in mind? Let&apos;s discuss how Vcube can bring your vision to life.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#C5A253] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-md transition-all duration-300 hover:bg-[#A48337] hover:shadow-lg"
              >
                <span>DISCUSS YOUR PROJECT</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
