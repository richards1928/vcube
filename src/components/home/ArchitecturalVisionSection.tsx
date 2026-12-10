"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Building2, Compass, Layers, ShieldCheck, Sparkles } from "lucide-react";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface ArchitecturalVisionSectionProps {
  mainImage?: string;
  detailImage?: string;
}

export function ArchitecturalVisionSection({
  mainImage = "/images/hero-indian-morning.webp",
  detailImage = "/images/vision-detail.webp",
}: ArchitecturalVisionSectionProps) {
  const pillars = [
    {
      num: "01",
      title: "Structural Engineering & RCC",
      desc: "Turnkey civil execution spanning reinforced concrete columns, raft foundations, and multi-tier post-tensioned slabs with certified on-site engineering.",
      icon: Building2,
    },
    {
      num: "02",
      title: "Architectural Fit-outs & Interiors",
      desc: "Precision interior finishing from multi-tiered gypsum false ceilings and Italian marble flooring to custom joinery, flutter boards, and concealed MEP.",
      icon: Layers,
    },
    {
      num: "03",
      title: "Environmental Branding & Facade",
      desc: "Physical identity integrated directly into architecture: 3D illuminated dimensional entrance signs, wayfinding totems, and high-performance ACP cladding.",
      icon: Sparkles,
    },
  ];

  return (
    <section id="vision" className="relative w-full py-16 sm:py-16 bg-[#FFFFFF] text-[#252525] overflow-hidden architectural-grid">
      {/* Background Accent Gradients */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-[#C5A253]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-[#1651B3]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-16 sm:mb-24">
          <ScrollReveal direction="up" distance={12} duration={0.4}>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C5A253]/30 bg-[#FFFFFF] px-3.5 py-1 text-[11px] font-mono tracking-widest text-[#85651F]">
              <span>INTEGRATED ARCHITECTURAL DELIVERY</span>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" distance={14} duration={0.45} delay={0.03}>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#252525] font-serif leading-[1.1]">
              BUILT WITH VISION. <br />
              <span className="text-[#85651F] font-normal">EXECUTED WITH PRECISION.</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal direction="up" distance={12} duration={0.42} delay={0.06}>
            <p className="text-base sm:text-xl text-[#666666] font-light leading-relaxed max-w-2xl">
              From planning and structural execution to interiors and architectural branding, Vcube brings different aspects of building development together into one seamless standard.
            </p>
          </ScrollReveal>
        </div>

        {/* Editorial Asymmetric Dual-Image Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-20">
          {/* Main Primary Building Photography (7 Columns) */}
          <ScrollReveal direction="up" distance={16} scale={0.99} duration={0.48} className="lg:col-span-7">
            <div className="group relative w-full h-[380px] sm:h-[480px] lg:h-[580px] rounded-2xl overflow-hidden border border-[#C5A253]/25 bg-[#FFFFFF] shadow-2xl">
              <Image
                src={mainImage}
                alt="Contemporary commercial and residential architecture showcasing integrated structural execution and modern facade design"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 via-35% to-transparent to-60%" />
              
              {/* Overlay Badge */}
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#D6BC83] block mb-1">
                    COMMERCIAL & RESIDENTIAL EXCELLENCE
                  </span>
                  <h3 className="text-lg sm:text-xl font-medium text-white font-heading">
                    Contemporary Facade & Structural Core
                  </h3>
                </div>
                <div className="shrink-0 flex items-center gap-1.5 rounded-lg border border-[#C5A253]/25 bg-[#FFFFFF]/80 backdrop-blur-md px-3 py-1.5 text-xs font-mono text-[#666666]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#85651F]" />
                  <span>Turnkey Standard</span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Secondary Close-Up Detail & Editorial Narrative (5 Columns) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Secondary Detail Image Card */}
            <ScrollReveal direction="up" distance={14} scale={0.99} duration={0.45} delay={0.04}>
              <div className="group relative w-full h-[240px] sm:h-[280px] rounded-2xl overflow-hidden border border-[#C5A253]/20 bg-[#FFFFFF] shadow-xl">
                <Image
                  src={detailImage}
                  alt="Architectural material junctions showcasing engineered concrete finishes, natural teak louvers, and structural joinery"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 via-35% to-transparent to-60%" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#D6BC83] block">
                    MATERIAL INTEGRITY
                  </span>
                  <p className="text-xs text-white/90 font-light mt-0.5">
                    Engineered concrete finishes, precision joinery, and durable architectural cladding.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Narrative Box */}
            <ScrollReveal direction="up" distance={14} duration={0.45} delay={0.06}>
              <div className="rounded-2xl border border-[#C5A253]/25 bg-[#FFFFFF]/80 p-6 sm:p-7 backdrop-blur-md space-y-4">
                <div className="flex items-center gap-3 text-[#85651F]">
                  <Compass className="h-5 w-5" />
                  <span className="text-xs font-mono uppercase tracking-widest">
                    The Complete Construction Life Cycle
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#666666] leading-relaxed">
                  Rather than managing disjointed contractors for structural work, interior carpentry, and external signage, Vcube delivers a unified architectural ecosystem. Our site engineers supervise structural concrete casting with the same rigorous care applied to bespoke false ceilings and illuminated 3D exterior branding.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <WhatsAppButton
                    label="Discuss Architectural Scope"
                    variant="primary"
                  />
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#252525]/25 bg-[#FFFFFF] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#252525] hover:border-[#C5A253] transition-colors"
                  >
                    <span>View Projects</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* 3 Unified Pillar Grid */}
        <div className="border-t border-[#C5A253]/20 pt-16">
          <ScrollReveal direction="up" distance={14} stagger={0.05} duration={0.45} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.num}
                  className="group relative rounded-2xl border border-[#C5A253]/25 bg-[#FFFFFF]/60 p-7 backdrop-blur-md transition-all duration-300 hover:border-[#C5A253]/50 hover:bg-[#FFFFFF]/90 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#C5A253]/30 bg-[#FFFFFF] text-[#85651F] group-hover:border-[#C5A253] transition-colors">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-xs font-mono font-bold text-[#85651F]">
                        {pillar.num}
                      </span>
                    </div>

                    <h3 className="text-lg font-medium text-[#252525] font-heading group-hover:text-[#85651F] transition-colors">
                      {pillar.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#666666] leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#C5A253]/15 flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#666666] group-hover:text-[#252525] transition-colors">
                    <span>Verified Scope</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#85651F] transform transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              );
            })}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

