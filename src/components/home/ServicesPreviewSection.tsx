"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { SITE_CONFIG } from "@/config/site";
import { CapabilityChip } from "@/components/ui/CapabilityChip";

export function ServicesPreviewSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);

  const { construction, interiors, branding } = SITE_CONFIG.services;

  const serviceCards = [
    {
      data: construction,
      href: "/services/construction",
      image: "/images/service-construction.webp",
      number: "01",
      tagline: "CIVIL & STRUCTURAL ENGINEERING",
      description:
        "Comprehensive civil structural works for residential apartment buildings, multi-level houses, and commercial structures from foundation and RCC columns to turnkey execution.",
    },
    {
      data: interiors,
      href: "/services/interiors",
      image: "/images/service-interiors.webp",
      number: "02",
      tagline: "SPATIAL ARCHITECTURE & FIT-OUTS",
      description:
        "Bespoke turnkey interior environments encompassing false ceilings, custom furniture, Italian marble, flutter boards, painting, and ACP cladding.",
    },
    {
      data: branding,
      href: "/services/branding",
      image: "/images/branding/branding-01-honeywell-acrylic-3d-signage.webp",
      number: "03",
      tagline: "ENVIRONMENTAL & FACADE SIGNAGE",
      description:
        "Physical brand identity seamlessly integrated into built architecture: 3D illuminated letters, architectural signage, and sun control films.",
    },
  ];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set([headerRef.current, cardsContainerRef.current?.children], {
          opacity: 1,
          y: 0,
        });
        return;
      }

      // Unified Section Entrance Timeline
      const masterTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 85%",
          toggleActions: "play none none none",
          fastScrollEnd: true,
        },
        defaults: { ease: "power2.out" },
      });

      // 1. Header Reveal
      if (headerRef.current) {
        const eyebrow = headerRef.current.querySelector(".services-eyebrow");
        const title = headerRef.current.querySelector(".services-title");
        const desc = headerRef.current.querySelector(".services-desc");

        if (eyebrow) masterTl.fromTo(eyebrow, { opacity: 0.2, x: -10 }, { opacity: 1, x: 0, duration: 0.35 }, 0);
        if (title) masterTl.fromTo(title, { opacity: 0.2, y: 14 }, { opacity: 1, y: 0, duration: 0.4 }, 0.02);
        if (desc) masterTl.fromTo(desc, { opacity: 0.2, y: 10 }, { opacity: 1, y: 0, duration: 0.35 }, 0.05);
      }

      // 2. Responsive Service Cards Reveal
      if (cardsContainerRef.current) {
        const cards = cardsContainerRef.current.children;
        const cardImages = cardsContainerRef.current.querySelectorAll(".service-card-img");

        masterTl.fromTo(
          cards,
          { opacity: 0.2, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.42,
            stagger: 0.04,
          },
          0.08
        );

        if (cardImages.length) {
          masterTl.fromTo(
            cardImages,
            { scale: 1.03 },
            {
              scale: 1.0,
              duration: 0.45,
              stagger: 0.04,
            },
            0.08
          );
        }
      }
    }, section);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative py-16 bg-[#FFFFFF] text-[#252525] overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div ref={headerRef} className="max-w-2xl mb-16 space-y-4">
          <div className="services-eyebrow inline-flex items-center gap-2.5">
            <span className="h-px w-6 bg-[#C5A253]" />
            <span className="text-xs font-sans font-semibold uppercase tracking-[0.25em] text-[#C5A253]">
              OUR SERVICES
            </span>
          </div>

          <h2 className="services-title font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#252525] leading-[1.08]">
            Everything Your Space Needs
          </h2>

          <p className="services-desc text-base text-[#666666] font-light leading-relaxed">
            Follow the verified scopes of work conceived in the original project specifications: Structural Civil Construction, Architectural Interiors, and Environmental Branding.
          </p>
        </div>

        {/* 3 Substantial Image-Led Service Cards */}
        <div ref={cardsContainerRef} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {serviceCards.map((card) => {
            const { data } = card;
            return (
              <div
                key={data.id}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
                  e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
                }}
                className="group relative flex flex-col justify-between rounded-2xl border border-[#C5A253]/25 bg-[#FAF9F6] overflow-hidden transition-all duration-300 hover:border-[#C5A253]/50 hover:shadow-xl"
              >
                {/* Subtle cursor-follow gold glow */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background:
                      "radial-gradient(420px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(197, 162, 83, 0.12), transparent 60%)",
                  }}
                />
                <div>
                  {/* Top Image Banner */}
                  <div style={{ aspectRatio: "16 / 11" }} className="relative aspect-16-11 w-full overflow-hidden bg-[#FAF9F6]">
                    <Image
                      src={card.image}
                      alt={`${data.title} services and architectural execution`}
                      width={600}
                      height={412}
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="service-card-img w-full h-auto aspect-[16/11] object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    {/* Dark gradient over image */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#FAF9F6] via-[#FAF9F6]/30 to-transparent" />

                    {/* Discipline Badge */}
                    <div className="absolute top-4 left-4 bg-[#FFFFFF]/85 backdrop-blur-md border border-[#C5A253]/25 px-3 py-1 rounded-full text-[10px] font-mono tracking-widest text-[#C5A253]">
                      DIVISION {card.number}
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-7 space-y-4">
                    <div>
                      <span className="text-[10px] font-sans font-medium uppercase tracking-[0.2em] text-[#C5A253] block mb-1">
                        {card.tagline}
                      </span>
                      <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#252525] group-hover:text-[#C5A253] transition-colors">
                        {data.title}
                      </h3>
                    </div>

                    <p className="text-xs text-[#666666] leading-relaxed line-clamp-2">
                      {card.description}
                    </p>

                    {/* Complete Exact Services Scope from Handwritten Notes */}
                    <div className="pt-4 border-t border-[#C5A253]/25 space-y-2">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#555555] block mb-2">
                        Included Capabilities:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {data.items.map((item) => (
                          <CapabilityChip key={item.id} label={item.name} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="p-7 pt-5 flex items-center justify-between border-t border-[#C5A253]/25 mt-6">
                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#252525] group-hover:text-[#A48337] transition-colors"
                  >
                    <span>Explore {data.title} →</span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
