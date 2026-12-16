import React from "react";
import type { Metadata } from "next";
import { ProjectQueriesSection } from "@/components/home/ProjectQueriesSection";
import { MessageSquare, Phone, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  alternates: { canonical: "/queries" },
  title: "Project Queries & Instant WhatsApp Consultation",
  description:
    "Submit your construction, interior fit-out, or architectural branding inquiry directly to Vcube Infra Projects with automatic pre-filled WhatsApp messaging.",
};

export default function QueriesPage() {
  return (
    <div className="w-full pt-28 pb-24 bg-[#FFFFFF] text-[#252525] architectural-grid">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* Header */}
        <ScrollReveal direction="up" distance={30} duration={0.85} className="max-w-3xl mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C5A253]/30 bg-[#FFFFFF] px-3.5 py-1 text-[11px] font-mono tracking-widest text-[#85651F]">
            <span>PROJECT COMMISSIONING & CONSULTATION</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#252525] font-serif">
            Project Queries & Estimates
          </h1>

          <p className="text-base sm:text-lg text-[#666666] leading-relaxed">
            Select your architectural division, specify your scope items, and initiate an immediate dialogue with our engineering and design desk.
          </p>
        </ScrollReveal>

        {/* Interactive Query Tool */}
        <div className="border-t border-[#C5A253]/20 pt-8">
          <ProjectQueriesSection showHeading={false} embedded />
        </div>

        {/* Direct Telephone and Working Hours Info */}
        <ScrollReveal direction="up" distance={25} stagger={0.1} duration={0.8} className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-[#C5A253]/25 pt-12">
          <div className="rounded-xl border border-[#C5A253]/25 bg-[#FFFFFF]/60 p-6 flex items-start gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#C5A253]/10 text-[#85651F] shrink-0">
              <Phone className="h-5 w-5" />
            </div>
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#666666]">
                Direct Hotline
              </span>
              <p className="text-sm font-semibold text-[#252525] mt-0.5">
                {SITE_CONFIG.whatsapp.displayNumber}
              </p>
              <p className="text-xs text-[#666666] mt-1">
                Mon - Sat, 09:00 - 19:00 IST
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-[#25D366]/30 bg-[#FFFFFF]/60 p-6 flex items-start gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#25D366]/20 text-[#25D366] shrink-0">
              <MessageSquare className="h-5 w-5" />
            </div>
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#25D366]">
                Fastest Response
              </span>
              <p className="text-sm font-semibold text-[#252525] mt-0.5">
                Official WhatsApp Channel
              </p>
              <p className="text-xs text-[#666666] mt-1">
                Share plans, CAD files, and photos instantly.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-[#C5A253]/25 bg-[#FFFFFF]/60 p-6 flex items-start gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#C5A253]/10 text-[#85651F] shrink-0">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#666666]">
                Confidentiality
              </span>
              <p className="text-sm font-semibold text-[#252525] mt-0.5">
                Privacy Guaranteed
              </p>
              <p className="text-xs text-[#666666] mt-1">
                All drawings and specifications remain secure.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
