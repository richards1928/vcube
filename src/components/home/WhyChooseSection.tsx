"use client";

import React, { useEffect, useRef } from "react";
import { CheckCircle2, ShieldCheck, Layers, Users, Sparkles } from "lucide-react";
import gsap from "gsap";

export function WhyChooseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const valueProps = [
    {
      title: "End-to-End Solutions",
      desc: "Complete civil construction, architectural interiors, and environmental branding managed under one coordinated practice, eliminating subcontractor silos.",
      icon: Layers,
      number: "01",
    },
    {
      title: "Customized Designs",
      desc: "Bespoke structural plans, modular false ceilings, custom joinery, and specialized flutter boards tailored to each residential or commercial brief.",
      icon: Sparkles,
      number: "02",
    },
    {
      title: "Quality Workmanship",
      desc: "Strict on-site engineering supervision, verified concrete testing, structural tolerance standards, and high-performance architectural materials.",
      icon: ShieldCheck,
      number: "03",
    },
    {
      title: "Client-Focused Approach",
      desc: "Direct communication with engineering leadership, transparent itemized quantity estimations, milestone accountability, and responsive WhatsApp support.",
      icon: Users,
      number: "04",
    },
  ];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set([headerRef.current, cardsRef.current?.children], {
          opacity: 1,
          y: 0,
        });
        return;
      }

      const masterTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 85%",
          toggleActions: "play none none none",
          fastScrollEnd: true,
        },
        defaults: { ease: "power2.out" },
      });

      if (headerRef.current) {
        masterTl.fromTo(
          headerRef.current,
          { opacity: 0.2, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
          },
          0
        );
      }

      if (cardsRef.current) {
        masterTl.fromTo(
          cardsRef.current.children,
          { opacity: 0.2, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.42,
            stagger: 0.04,
          },
          0.08
        );
      }
    }, section);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-16 bg-[#FFFFFF] text-[#252525] overflow-hidden border-t border-[#C5A253]/15"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* Section Header */}
        <div ref={headerRef} className="max-w-2xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2.5">
            <span className="h-px w-6 bg-[#C5A253]" />
            <span className="text-xs font-sans font-semibold uppercase tracking-[0.25em] text-[#85651F]">
              OUR FOUNDATION
            </span>
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#252525] leading-[1.08]">
            Driven by Design. Built on Trust.
          </h2>

          <p className="text-base text-[#666666] font-light leading-relaxed">
            Our multidisciplinary practice is guided by four fundamental architectural and engineering principles.
          </p>
        </div>

        {/* 4 Restrained Value Propositions Grid */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {valueProps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group relative flex flex-col justify-between rounded-2xl border border-[#C5A253]/25 bg-white p-7 shadow-sm transition-all duration-300 hover:border-[#C5A253]/50 hover:bg-[#FAF9F6] hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FAF9F6] border border-[#C5A253]/25 text-[#85651F] group-hover:border-[#C5A253]/40 transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-mono text-[#666666]">
                      [{item.number}]
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-semibold text-[#252525] group-hover:text-[#85651F] transition-colors">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-xs text-[#666666] leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#C5A253]/15 flex items-center gap-2 text-[11px] text-[#85651F]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Verified Standard</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
