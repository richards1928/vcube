"use client";

import React, { useState } from "react";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function BeforeAfterSlider() {
  const [position, setPosition] = useState(50);

  return (
    <section className="relative w-full py-16 lg:py-24 bg-[#FFFFFF] text-[#252525] border-t border-[#C5A253]/20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <SectionHeading
              badge="TRANSFORMATION"
              title="Structure to Finished Space"
              subtitle="Drag the slider to compare raw structural execution with the completed interior environment."
            />
          </div>

          <div className="lg:col-span-7">
            <div className="relative w-full aspect-4-3 rounded-2xl overflow-hidden border border-[#C5A253]/30 shadow-md select-none bg-[#FAF9F6]">
              {/* After Image */}
              <Image
                src="/images/hero-indian-morning.webp"
                alt="Completed architectural space"
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
              />

              {/* Before Image (clipped) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
              >
                <Image
                  src="/images/hero-indian-morning.webp"
                  alt="Structural stage"
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover grayscale contrast-125 brightness-90"
                />
              </div>

              {/* Divider Line */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-[#C5A253] shadow-sm pointer-events-none"
                style={{ left: `${position}%` }}
              >
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-[#C5A253] text-[#1C1C1E] flex items-center justify-center shadow-lg text-xs font-bold">
                  ↔
                </div>
              </div>

              {/* Labels */}
              <span className="absolute bottom-3 left-3 rounded-full bg-black/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                Structure
              </span>
              <span className="absolute bottom-3 right-3 rounded-full bg-black/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#D6BC83]">
                Finished
              </span>

              {/* Accessible Range Input */}
              <input
                type="range"
                min={5}
                max={95}
                value={position}
                onChange={(e) => setPosition(Number(e.target.value))}
                aria-label="Compare structure and finished project"
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
