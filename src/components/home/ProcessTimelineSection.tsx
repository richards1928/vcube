"use client";

import React, { useEffect, useRef, useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const STEPS = [
  { step: "01", title: "Consult", desc: "Site visit, feasibility & scope alignment." },
  { step: "02", title: "Design & BOQ", desc: "Working drawings & transparent costing." },
  { step: "03", title: "Build", desc: "RCC structure, masonry & MEP execution." },
  { step: "04", title: "Interiors", desc: "Ceilings, joinery, finishes & branding." },
  { step: "05", title: "Handover", desc: "Quality audit & on-schedule delivery." },
];

export function ProcessTimelineSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const handleScroll = () => {
      if (prefersReducedMotion) {
        setProgress(100);
        return;
      }
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw = (vh * 0.75 - rect.top) / (rect.height + vh * 0.25);
      setProgress(Math.max(0, Math.min(100, raw * 100)));
    };

    handleScroll();
    if (prefersReducedMotion) return;
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative w-full py-16 lg:py-24 bg-[#FAF9F6] text-[#252525] border-t border-[#C5A253]/20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12">
        <SectionHeading
          badge="HOW WE WORK"
          title="From First Sketch to Final Handover"
          subtitle="A structured five-stage process that keeps every build on schedule and on budget."
          className="mb-12"
        />

        <div className="relative">
          {/* Desktop Horizontal Track */}
          <div className="hidden lg:block absolute top-6 left-0 right-0 h-0.5 bg-[#C5A253]/20">
            <div
              className="h-full bg-[#C5A253] transition-[width] duration-150 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {STEPS.map((item, idx) => {
              const active = progress >= (idx / (STEPS.length - 1)) * 85;
              return (
                <div key={item.step} className="relative pt-0 lg:pt-12">
                  <div
                    className={`hidden lg:flex absolute top-3.5 left-0 h-5 w-5 rounded-full border-2 items-center justify-center transition-colors duration-300 ${
                      active
                        ? "border-[#C5A253] bg-[#C5A253]"
                        : "border-[#C5A253]/40 bg-white"
                    }`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  </div>
                  <div className="rounded-xl border border-[#C5A253]/25 bg-white p-5 shadow-sm h-full">
                    <span className="text-[11px] font-mono font-semibold text-[#85651F]">
                      {item.step}
                    </span>
                    <h3 className="font-serif text-lg text-[#252525] mt-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#555555] mt-1.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
