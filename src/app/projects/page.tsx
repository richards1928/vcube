import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ProjectsSection } from "@/components/home/ProjectsSection";
import { AlertCircle, ArrowUpRight } from "lucide-react";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "Our Projects | Architectural Portfolio & Studies",
  description:
    "Explore the architectural portfolio of Vcube Infra Projects across turnkey civil construction, commercial interiors, and environmental branding.",
};

export default function ProjectsPage() {
  return (
    <div className="w-full pt-28 pb-24 bg-[#FFFFFF] text-[#252525] architectural-grid">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Page Top Header */}
        <ScrollReveal direction="up" distance={30} duration={0.85} className="max-w-3xl mb-8 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C5A253]/30 bg-[#FFFFFF] px-3.5 py-1 text-[11px] font-mono tracking-widest text-[#C5A253]">
            <span>PROJECT REPERTORY & CASE STUDIES</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-[#252525] font-serif">
            Our Architectural Projects
          </h1>

          <p className="text-base sm:text-lg text-[#666666] leading-relaxed">
            A curated portfolio demonstrating our civil construction frameworks, turnkey interior fit-outs, and architectural environmental branding.
          </p>
        </ScrollReveal>

        {/* Development Disclosure Callout */}
        <ScrollReveal direction="up" distance={20} duration={0.7} className="mb-12 rounded-xl border border-[#C5A253]/30 bg-[#FFFFFF]/80 p-5 flex items-start gap-3.5 text-xs text-[#666666]">
          <AlertCircle className="h-5 w-5 text-[#C5A253] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="text-[#252525] font-semibold block">
              Development Phase Demonstration Archive
            </span>
            <span>
              The projects shown below are carefully modeled demonstration studies created during initial website engineering. They illustrate the technical scope across civil construction, interior fit-outs, and branding. Official proprietary client project archives will be populated upon client sign-off.
            </span>
          </div>
        </ScrollReveal>

        {/* Full Portfolio with Working Filters */}
        <div className="border-t border-[#C5A253]/20 pt-6">
          <ProjectsSection theme="dark" showHeading={false} embedded />
        </div>

        {/* Verified Physical Environmental Branding Installations */}
        <div className="border-t border-[#C5A253]/20 pt-16 mt-16">
          <ScrollReveal direction="up" distance={16} duration={0.45} className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C5A253]/30 bg-[#FFFFFF] px-3.5 py-1 text-[11px] font-mono tracking-widest text-[#C5A253]">
                <span>VERIFIED PHYSICAL IMPLEMENTATION</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-light text-[#252525] font-serif">
                Authentic Environmental Branding Works
              </h2>
              <p className="text-xs sm:text-sm text-[#666666] max-w-2xl leading-relaxed">
                Selected on-site installations across custom architectural murals, tensile canopies, 3D dimensional signs, and commercial graphics executed by Vcube.
              </p>
            </div>
            <Link
              href="/services/branding"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#C5A253] hover:text-[#D6BC83] transition-colors shrink-0"
            >
              <span>Explore Complete 15-Work Gallery</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Architectural Office Wall Mural",
                category: "Custom Wall Graphics",
                src: "/images/branding/branding-12-plymouth-dumbo-office-wall-mural.webp",
                aspect: "aspect-[4/3]",
                desc: "Handcrafted urban line-art illustration integrated with timber ceiling pergolas.",
              },
              {
                title: "Tensile Membrane Parking Canopy",
                category: "Exterior Structures",
                src: "/images/branding/branding-05-tensile-membrane-parking-canopy.webp",
                aspect: "aspect-[4/3]",
                desc: "High-tensile waterproof architectural membrane roofing over multi-bay parking.",
              },
              {
                title: "Precision 3D Acrylic Lettering",
                category: "Dimensional Signage",
                src: "/images/branding/branding-01-honeywell-acrylic-3d-signage.webp",
                aspect: "aspect-[3/4]",
                desc: "Laser-cut dual-color acrylic corporate dimensional emblem and entrance plaque.",
              },
              {
                title: "Financial ATM Kiosk Wall Wrap",
                category: "Commercial Graphics",
                src: "/images/branding/branding-09-bank-of-baroda-atm-wall-wrap.webp",
                aspect: "aspect-[4/3]",
                desc: "Interior architectural vinyl wrap with hexagonal geometric brand motifs.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="group relative rounded-2xl border border-[#C5A253]/25 bg-[#FAF9F6] overflow-hidden transition-all duration-300 hover:border-[#C5A253]/50 flex flex-col justify-between"
              >
                <div>
                  <div className={`relative w-full ${item.aspect} overflow-hidden bg-[#FAF9F6]`}>
                    <Image
                      src={item.src}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      loading="lazy"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#FAF9F6] via-transparent to-transparent opacity-80" />
                  </div>
                  <div className="p-5 space-y-2">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#C5A253] block">
                      {item.category}
                    </span>
                    <h3 className="font-serif text-base font-normal text-[#252525] group-hover:text-[#C5A253] transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-[#666666] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
                <div className="p-5 pt-0 border-t border-[#C5A253]/15 mt-4 pt-3 flex items-center justify-between text-[10px] font-mono text-[#666666]">
                  <span>On-Site Execution</span>
                  <Link
                    href="/services/branding"
                    className="text-[#C5A253] hover:underline inline-flex items-center gap-1"
                  >
                    <span>Details</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Banner */}
        <ScrollReveal direction="up" distance={25} duration={0.85} className="mt-20 rounded-2xl border border-[#C5A253]/30 bg-gradient-to-r from-[#FFFFFF] via-[#FFFFFF]/90 to-[#FFFFFF] p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#C5A253]">
              Custom Project Commissioning
            </span>
            <h2 className="text-2xl sm:text-3xl font-light text-[#252525] font-serif">
              Have a residential or commercial project in mind?
            </h2>
            <p className="text-sm text-[#666666] max-w-xl leading-relaxed">
              Contact our engineering and design team directly on WhatsApp to discuss feasibility, floor plans, and material BOQs.
            </p>
          </div>

          <div className="shrink-0">
            <WhatsAppButton
              service="general"
              label="Initiate Project Discussion"
              variant="primary"
            />
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
