"use client";

import React from "react";
import Image from "next/image";
import { ShieldCheck, Quote } from "lucide-react";
import { CLIENT_LOGOS, CLIENT_TESTIMONIALS } from "@/config/trust";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface ClientsSectionProps {
  showHeading?: boolean;
  theme?: "light" | "dark";
  embedded?: boolean;
}

export function ClientsSection({ showHeading = true }: ClientsSectionProps) {
  if (CLIENT_LOGOS.length === 0 && CLIENT_TESTIMONIALS.length === 0) {
    return null;
  }

  return (
    <section
      id="clients"
      className="relative w-full py-16 lg:py-24 bg-[#FAF9F6] text-[#252525] overflow-hidden border-t border-[#C5A253]/20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* Header + NDA Badge */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          {showHeading && (
            <SectionHeading
              badge="OUR CLIENTS"
              title="Trusted by Leading Enterprises & Homeowners"
              subtitle="We work with developers, landlords and homeowners across Hyderabad, with full confidentiality."
              className="max-w-2xl"
            />
          )}

          <div className="inline-flex items-center gap-2 self-start lg:self-end rounded-full border border-[#C5A253]/35 bg-white px-4 py-2 text-xs font-medium text-[#252525] shadow-sm shrink-0">
            <ShieldCheck className="h-4 w-4 text-[#85651F]" />
            <span>Confidentiality &amp; NDA compliant</span>
          </div>
        </div>

        {/* Client Logo Marquee */}
        {CLIENT_LOGOS.length > 0 && (
          <div className="clients-marquee-viewport relative w-full overflow-hidden py-4 mb-14 border-y border-[#C5A253]/20 bg-white/70 rounded-xl">
            <div className="clients-marquee-track flex w-max items-center gap-6 px-4">
              {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((client, idx) => (
                <div
                  key={`${client.name}-${idx}`}
                  aria-hidden={idx >= CLIENT_LOGOS.length}
                  className="group flex h-20 w-52 shrink-0 items-center justify-center rounded-xl border border-[#C5A253]/20 bg-white px-5 transition-all duration-300 hover:border-[#C5A253]/60 hover:shadow-md grayscale hover:grayscale-0"
                >
                  {client.logo ? (
                    <Image
                      src={client.logo}
                      alt={client.name}
                      width={140}
                      height={48}
                      className="max-h-10 w-auto object-contain opacity-80 group-hover:opacity-100 transition-opacity"
                    />
                  ) : (
                    <div className="text-center">
                      <span className="font-serif text-sm font-semibold tracking-wide text-[#333333] group-hover:text-[#85651F] transition-colors block">
                        {client.name}
                      </span>
                      <span className="text-[11px] font-medium uppercase tracking-wider text-[#5F656C] block mt-0.5">
                        {client.sector}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Client Testimonials */}
        {CLIENT_TESTIMONIALS.length > 0 && (
          <ScrollReveal
            stagger={0.08}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
          >
            {CLIENT_TESTIMONIALS.map((item) => (
              <div
                key={item.name}
                className="flex flex-col justify-between rounded-2xl border border-[#C5A253]/25 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[#C5A253]/50"
              >
                <div className="space-y-4">
                  <Quote className="h-6 w-6 text-[#85651F]" />
                  <p className="text-sm text-[#555555] leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#C5A253]/15">
                  <div className="font-serif text-base font-normal text-[#252525]">
                    {item.name}
                  </div>
                  <div className="text-xs font-medium text-[#85651F] mt-0.5">
                    {item.role}
                  </div>
                  <div className="text-[11px] text-[#666666] mt-0.5">
                    {item.project}
                  </div>
                </div>
              </div>
            ))}
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}
