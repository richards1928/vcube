import React from "react";
import type { Metadata } from "next";
import { ClientsSection } from "@/components/home/ClientsSection";
import { ShieldCheck, Lock, FileCheck } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export const metadata: Metadata = {
  title: "Clients & Enterprise Partners",
  description:
    "Enterprise collaborations and corporate client partnerships of Vcube Infra Projects across residential, commercial, and retail infrastructure.",
};

export default function ClientsPage() {
  return (
    <div className="w-full pt-28 pb-24 bg-[#FFFFFF] text-[#252525] architectural-grid">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal direction="up" distance={30} duration={0.85} className="max-w-3xl mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C5A253]/30 bg-[#FFFFFF] px-3.5 py-1 text-[11px] font-mono tracking-widest text-[#85651F]">
            <span>PARTNERSHIPS & COLLABORATIONS</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-[#252525] font-serif">
            Enterprise Client Network
          </h1>

          <p className="text-base sm:text-lg text-[#666666] leading-relaxed">
            Vcube Infra Projects collaborates with institutional developers, commercial landlords, corporate headquarters, and high-net-worth residential clients.
          </p>
        </ScrollReveal>

        {/* NDA & Governance Notice */}
        <ScrollReveal direction="up" distance={25} duration={0.8} className="mb-14 rounded-2xl border border-[#C5A253]/25 bg-[#FFFFFF]/70 p-6 sm:p-8 backdrop-blur-md grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#85651F]">
              <Lock className="h-4 w-4" />
              <span>Strict NDA Compliance</span>
            </div>
            <p className="text-xs text-[#666666] leading-relaxed">
              We respect client confidentiality agreements for high-security commercial and private residential complexes.
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#85651F]">
              <FileCheck className="h-4 w-4" />
              <span>Direct Vendor Registration</span>
            </div>
            <p className="text-xs text-[#666666] leading-relaxed">
              Fully compliant for corporate vendor empanelment, institutional bidding, and municipal compliance.
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#85651F]">
              <ShieldCheck className="h-4 w-4" />
              <span>Verified Testimonials</span>
            </div>
            <p className="text-xs text-[#666666] leading-relaxed">
              Client testimonials and corporate references are shared directly with verified tender evaluation committees.
            </p>
          </div>
        </ScrollReveal>

        {/* Clients Section Display */}
        <ClientsSection showHeading={false} embedded />

        {/* Partnership Call to Action */}
        <ScrollReveal className="rounded-2xl border border-[#C5A253]/30 bg-[#FAF9F6] p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#85651F]">
              Work With Us
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#252525] leading-tight">
              Planning a residential or commercial project?
            </h2>
            <p className="text-base text-[#555555] leading-relaxed">
              Talk directly with our team about scope, timelines and vendor registration. Client references are shared on request.
            </p>
          </div>
          <WhatsAppButton label="Discuss a Partnership" className="shrink-0" />
        </ScrollReveal>
      </div>
    </div>
  );
}
