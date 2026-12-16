"use client";

import React from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const STEPS = [
  {
    step: "01",
    title: "Consultation",
    desc: "Site review, requirement alignment, and feasibility discussion.",
  },
  {
    step: "02",
    title: "Planning",
    desc: "Working drawings, material selection, and transparent costing.",
  },
  {
    step: "03",
    title: "Execution",
    desc: "Coordinated civil, interior, and branding execution on schedule.",
  },
  {
    step: "04",
    title: "Handover",
    desc: "Quality inspection and timely project delivery.",
  },
];

export function ProcessTimelineSection() {
  return (
    <section
      id="process"
      className="relative w-full py-16 lg:py-24 bg-[#FAF9F6] text-[#252525] border-t border-[#C5A253]/20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12">
        <SectionHeading
          badge="OUR PROCESS"
          title="FROM FIRST DISCUSSION TO FINAL HANDOVER."
          className="mb-14"
        />

        <div className="relative">
          {/* Desktop horizontal gold connecting line */}
          <div
            className="hidden lg:block absolute top-5 left-0 right-0 h-px bg-[#C5A253]/40"
            aria-hidden="true"
          />
          {/* Mobile vertical gold connecting line */}
          <div
            className="lg:hidden absolute top-0 bottom-0 left-5 w-px bg-[#C5A253]/40"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {STEPS.map((item) => (
              <div key={item.step} className="relative pl-14 lg:pl-0 lg:pt-12">
                <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-[#C5A253] bg-white text-xs font-mono font-semibold text-[#A48337] shadow-sm">
                  {item.step}
                </div>
                <h3 className="font-serif text-lg font-semibold text-[#252525]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-[#555555] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
