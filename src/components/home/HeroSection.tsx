"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessageSquare } from "lucide-react";
import gsap from "gsap";
import { generateWhatsAppLink } from "@/config/site";
import { HERO_STATS } from "@/config/trust";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgImageContainerRef = useRef<HTMLDivElement>(null);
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
            bgImageContainerRef.current,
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

      // 1. Cinematic Background Image Parallax
      if (bgImageContainerRef.current) {
        if (!isMobile) {
          gsap.to(bgImageContainerRef.current, {
            yPercent: 8,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom top",
              scrub: 0.4,
            },
          });
        }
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
      style={{ minHeight: "100vh", height: "100vh" }}
      className="relative min-h-screen h-screen w-full flex items-center justify-center overflow-hidden bg-[#FFFFFF]"
    >
      {/* Background Hero Image — Absolute Inset Locked to Viewport Dimensions */}
      <div
        style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, width: "100%", height: "100%" }}
        className="absolute inset-0 z-0 overflow-hidden pointer-events-none"
      >
        <div
          ref={bgImageContainerRef}
          style={{ width: "100%", height: "100%" }}
          className="relative w-full h-full origin-center transform-gpu hero-ken-burns"
        >
          <Image
            src="/images/hero-indian-morning.webp"
            alt="Contemporary Indian architectural development under morning sunlight showcasing civil construction, turnkey interiors, and architectural branding"
            fill
            priority
            sizes="100vw"
            quality={82}
            className="object-cover object-[75%_center] sm:object-center"
          />

          {/* Left-to-right gradient from cream 95% to 0% between 0% and 50% width */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#FAF9F6]/95 via-[#FAF9F6]/85 via-30% to-transparent to-50%" />
          <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#FFFFFF]/55 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#FFFFFF]/75 to-transparent" />
        </div>
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 pt-32 pb-20 flex flex-col justify-center">
        <div className="max-w-2xl space-y-6 sm:space-y-8">
          {/* Eyebrow */}
          <div ref={eyebrowRef} className="inline-flex items-center gap-2.5">
            <span className="eyebrow-line h-px w-8 bg-[#C5A253]" />
            <span className="eyebrow-text text-xs sm:text-sm font-sans font-semibold uppercase tracking-[0.22em] text-[#A48337]">
              Construction · Interiors · Branding
            </span>
          </div>

          {/* Headline in Elegant Serif Display with line-by-line reveal */}
          <h1
            ref={headlineRef}
            className="font-serif text-5xl sm:text-7xl lg:text-8xl font-normal tracking-tight text-[#252525] leading-[1.02]"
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
            className="text-[18px] text-[#3A3A3A] max-w-lg font-normal leading-relaxed"
          >
            We build apartments, independent homes and commercial spaces, with construction, interiors and branding under one roof.
          </p>

          {/* Action Buttons */}
          <div ref={buttonsRef} className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/#projects"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#252525] px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#FFFFFF] transition-all duration-300 hover:bg-[#C5A253] hover:text-[#FFFFFF] active:scale-[0.98] shadow-lg shadow-black/40"
            >
              <span>Explore Our Work</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <button
              onClick={handleDiscussProject}
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#C5A253]/50 bg-[#FFFFFF]/85 px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#252525] backdrop-blur-md transition-all duration-300 hover:border-[#C5A253] hover:text-[#A48337] hover:bg-[#FFFFFF] active:scale-[0.98]"
            >
              <MessageSquare className="h-4 w-4 text-[#25D366]" />
              <span>Discuss Your Project</span>
            </button>
          </div>
          {/* Stat Strip (hidden when HERO_STATS is empty) */}
          {HERO_STATS.length > 0 && (
            <div className="grid grid-cols-3 gap-4 sm:gap-8 rounded-xl border border-[#C5A253]/25 bg-white/95 px-5 py-4 shadow-sm max-w-lg">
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
        </div>

        {/* Animated Scroll Indicator */}
        <div
          ref={scrollIndicatorRef}
          className="hidden lg:flex items-center gap-3 pt-10"
          aria-hidden="true"
        >
          <div className="w-5 h-8 rounded-full border border-[#C5A253]/70 flex items-start justify-center p-1.5 bg-[#FFFFFF]/60 backdrop-blur-sm">
            <span className="w-1 h-1.5 rounded-full bg-[#C5A253] animate-bounce" />
          </div>
          <span className="h-px w-8 bg-gradient-to-r from-[#C5A253] to-transparent" />
        </div>
      </div>
    </section>
  );
}
