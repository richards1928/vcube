"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessageSquare } from "lucide-react";
import gsap from "gsap";
import { SITE_CONFIG, generateWhatsAppLink } from "@/config/site";
import { HERO_STATS } from "@/config/trust";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imagePanelRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  const handleDiscussProject = () => {
    const url = generateWhatsAppLink({
      enquiryType: "New Project Discussion",
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth <= 768 || window.matchMedia("(pointer: coarse)").matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(
          [
            imagePanelRef.current,
            eyebrowRef.current,
            textRef.current,
            buttonsRef.current,
            scrollIndicatorRef.current,
          ],
          { opacity: 1, scale: 1, y: 0 }
        );
        return;
      }

      // Master entrance timeline: snappy initial response without delaying content
      const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

      // 1. Image panel gentle reveal
      if (imagePanelRef.current) {
        tl.fromTo(imagePanelRef.current, { opacity: 0.2, y: 16 }, { opacity: 1, y: 0, duration: 0.6 }, 0.05);
      }

      // 2. Eyebrow animation
      if (eyebrowRef.current) {
        const line = eyebrowRef.current.querySelector(".eyebrow-line");
        const text = eyebrowRef.current.querySelector(".eyebrow-text");
        if (line) {
          tl.fromTo(line, { scaleX: 0, transformOrigin: "left center" }, { scaleX: 1, duration: 0.35 }, 0);
        }
        if (text) {
          tl.fromTo(text, { opacity: 0.2, x: -6 }, { opacity: 1, x: 0, duration: 0.35 }, 0.02);
        }
      }

      // 3. Headline line-by-line reveal
      if (headlineRef.current) {
        const lines = headlineRef.current.querySelectorAll(".headline-line");
        tl.fromTo(
          lines,
          { y: 14, opacity: 0.2 },
          { y: 0, opacity: 1, duration: 0.45, stagger: 0.04, ease: "power2.out" },
          0.04
        );
      }

      // 4. Supporting text fade-in
      if (textRef.current) {
        tl.fromTo(
          textRef.current,
          { y: 10, opacity: 0.3 },
          { y: 0, opacity: 1, duration: 0.4 },
          0.1
        );
      }

      // 5. Action buttons subtle stagger
      if (buttonsRef.current) {
        const btns = buttonsRef.current.children;
        tl.fromTo(
          btns,
          { y: 10, opacity: 0.3 },
          { y: 0, opacity: 1, duration: 0.35, stagger: 0.04 },
          0.15
        );
      }

      // 6. Scroll indicator gentle entrance (desktop only)
      if (scrollIndicatorRef.current && !isMobile) {
        tl.fromTo(
          scrollIndicatorRef.current,
          { opacity: 0, y: -6 },
          { opacity: 1, y: 0, duration: 0.4 },
          0.3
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
      className="relative w-full overflow-hidden bg-[#FAF9F6] lg:min-h-screen flex items-center"
    >
      <div className="relative mx-auto max-w-[1440px] w-full px-4 sm:px-6 lg:px-10 xl:px-12 pt-28 pb-16 sm:pt-32 lg:pt-28 lg:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center">
          {/* Left: Text Column */}
          <div className="lg:col-span-5 space-y-6 sm:space-y-8">
            {/* Eyebrow */}
            <div ref={eyebrowRef} className="inline-flex items-center gap-2.5">
              <span className="eyebrow-line h-px w-8 bg-[#C5A253]" />
              <span className="eyebrow-text text-xs sm:text-sm font-sans font-semibold uppercase tracking-[0.22em] text-[#85651F]">
                Construction · Interiors · Branding
              </span>
            </div>

            {/* Headline in Elegant Serif Display with line-by-line reveal */}
            <h1
              ref={headlineRef}
              className="font-serif text-5xl sm:text-7xl lg:text-7xl xl:text-8xl font-semibold tracking-tight text-[#252525] leading-[1.02]"
            >
              <span className="block overflow-hidden">
                <span className="headline-line block">SPACES</span>
              </span>
              <span className="block overflow-hidden">
                <span className="headline-line block">THAT</span>
              </span>
              <span className="block overflow-hidden">
                <span className="headline-line block">INSPIRE</span>
              </span>
            </h1>

            {/* Supporting Text */}
            <p
              ref={textRef}
              className="text-[17px] sm:text-[18px] text-[#3A3A3A] max-w-md font-normal leading-relaxed"
            >
              We build apartments, independent homes and commercial spaces, with construction, interiors and branding under one roof.
            </p>

            {/* Action Buttons */}
            <div ref={buttonsRef} className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/#projects"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#252525] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#FFFFFF] transition-all duration-300 hover:bg-[#C5A253] hover:text-[#1C1C1E] active:scale-[0.98] shadow-lg shadow-black/20"
              >
                <span>Explore Our Work</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>

              <button
                onClick={handleDiscussProject}
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#252525]/20 bg-[#FFFFFF] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#252525] transition-all duration-300 hover:border-[#C5A253] hover:text-[#85651F] active:scale-[0.98]"
              >
                <MessageSquare className="h-4 w-4 text-[#12773B]" />
                <span>Discuss Your Project</span>
              </button>
            </div>

            {/* Stat Strip (hidden when HERO_STATS is empty) */}
            {HERO_STATS.length > 0 && (
              <div className="grid grid-cols-3 gap-4 sm:gap-8 rounded-xl border border-[#C5A253]/25 bg-white px-5 py-4 shadow-sm max-w-lg">
                {HERO_STATS.map((stat) => (
                  <div key={stat.label}>
                    <div className="font-serif text-xl sm:text-2xl font-normal text-[#252525]">
                      {stat.value}
                    </div>
                    <div className="text-[11px] sm:text-xs font-medium text-[#555555] uppercase tracking-wider mt-0.5">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Animated Scroll Indicator */}
            <div
              ref={scrollIndicatorRef}
              className="hidden lg:flex items-center gap-3 pt-4"
              aria-hidden="true"
            >
              <div className="w-5 h-8 rounded-full border border-[#C5A253]/70 flex items-start justify-center p-1.5 bg-[#FFFFFF]">
                <span className="w-1 h-1.5 rounded-full bg-[#C5A253] animate-bounce" />
              </div>
              <span className="h-px w-8 bg-gradient-to-r from-[#C5A253] to-transparent" />
            </div>
          </div>

          {/* Right: Framed Photo Panel (full clarity, no wash) */}
          <div ref={imagePanelRef} className="lg:col-span-7 relative">
            {/* Decorative gold offset frame */}
            <div
              className="hidden lg:block absolute -bottom-4 -left-4 top-6 right-6 rounded-2xl border border-[#C5A253]/40"
              aria-hidden="true"
            />
            <div className="relative h-[52vh] min-h-[320px] sm:h-[60vh] lg:h-[calc(100vh-11rem)] lg:min-h-[480px] lg:max-h-[760px] rounded-2xl overflow-hidden shadow-xl shadow-black/10 bg-[#EAE6DD]">
              <div className="absolute inset-0 origin-center transform-gpu hero-ken-burns">
                <Image
                  src="/images/hero-residential-building.jpg"
                  alt="Contemporary Indian architectural development under morning sunlight showcasing civil construction, turnkey interiors, and architectural branding"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  quality={85}
                  className="object-cover object-[60%_center]"
                />
              </div>

              {/* Location Chip */}
              <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-xs font-medium text-[#252525] shadow-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C5A253]" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.address.region}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
