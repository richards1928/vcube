import React from "react";
import type { Metadata } from "next";
import { ContactSection } from "@/components/home/ContactSection";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact Us in Hyderabad | Office & Project Inquiries",
  description:
    "Contact Vcube Infra Projects in Hyderabad, Telangana for civil construction estimations, interior fit-outs, and environmental branding.",
};

export default function ContactPage() {
  return (
    <div className="w-full pt-28 pb-24 bg-[#FFFFFF] text-[#252525] architectural-grid">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* Page Top Header */}
        <ScrollReveal direction="up" distance={30} duration={0.85} className="max-w-3xl mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C5A253]/30 bg-[#FFFFFF] px-3.5 py-1 text-[11px] font-mono tracking-widest text-[#85651F]">
            <span>COMMUNICATION & HEADQUARTERS</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#252525] font-serif">
            Contact Vcube Infra Projects
          </h1>

          <p className="text-base sm:text-lg text-[#666666] leading-relaxed">
            Reach out to our engineering and design desk for turnkey project consultations, drawings review, and site inspections.
          </p>
        </ScrollReveal>

        {/* Contact Section Component */}
        <div className="border-t border-[#C5A253]/20 pt-8">
          <ContactSection showHeading={false} embedded />
        </div>
      </div>
    </div>
  );
}
