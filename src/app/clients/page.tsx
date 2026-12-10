import React from "react";
import type { Metadata } from "next";
import { ClientsSection } from "@/components/home/ClientsSection";
import { ShieldCheck, Lock, FileCheck } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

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
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C5A253]/30 bg-[#FFFFFF] px-3.5 py-1 text-[11px] font-mono tracking-widest text-[#C5A253]">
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
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#C5A253]">
              <Lock className="h-4 w-4" />
              <span>Strict NDA Compliance</span>
            </div>
            <p className="text-xs text-[#666666] leading-relaxed">
              We respect client confidentiality agreements for high-security commercial and private residential complexes.
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#C5A253]">
              <FileCheck className="h-4 w-4" />
              <span>Direct Vendor Registration</span>
            </div>
            <p className="text-xs text-[#666666] leading-relaxed">
              Fully compliant for corporate vendor empanelment, institutional bidding, and municipal compliance.
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#C5A253]">
              <ShieldCheck className="h-4 w-4" />
              <span>Verified Testimonials</span>
            </div>
            <p className="text-xs text-[#666666] leading-relaxed">
              Client testimonials and corporate references are shared directly with verified tender evaluation committees.
            </p>
          </div>
        </ScrollReveal>

        {/* Clients Section Display */}
        <ClientsSection theme="dark" showHeading={false} embedded />
      </div>
    </div>
  );
}
