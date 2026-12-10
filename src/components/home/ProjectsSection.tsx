"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, AlertCircle } from "lucide-react";
import gsap from "gsap";
import { SITE_CONFIG } from "@/config/site";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { CapabilityChip } from "@/components/ui/CapabilityChip";

interface ProjectsSectionProps {
  limit?: number;
  theme?: "light" | "dark";
  showHeading?: boolean;
  embedded?: boolean;
}

export function ProjectsSection({
  limit,
  theme = "light",
  showHeading = true,
  embedded = false,
}: ProjectsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const filterBarRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const [activeFilter, setActiveFilter] = useState<"all" | "construction" | "interiors" | "branding">("all");
  const isFirstRender = useRef(true);

  const filterTabs: Array<{ id: "all" | "construction" | "interiors" | "branding"; label: string }> = [
    { id: "all", label: "All Projects" },
    { id: "construction", label: "Construction" },
    { id: "interiors", label: "Interiors" },
    { id: "branding", label: "Branding" },
  ];

  // Map high-performance WebP imagery to residential and commercial projects
  const projectImages: Record<string, string> = {
    "proj-1": "/images/project-apartment-g4.webp",
    "proj-2": "/images/project-independent-house.webp",
    "proj-3": "/images/project-residential-interior.webp",
    "proj-4": "/images/project-construction-site.webp",
    "proj-5": "/images/branding/branding-14-zensar-frosted-glass-privacy-film.webp",
    "proj-6": "/images/project-commercial.webp",
  };

  const filteredProjects = SITE_CONFIG.demoProjects.filter((item) => {
    if (activeFilter === "all") return true;
    return item.category === activeFilter;
  });

  const displayProjects = limit ? filteredProjects.slice(0, limit) : filteredProjects;

  const isDark = theme === "dark";

  // Initial scroll-triggered reveal
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        const targets = [headerRef.current, filterBarRef.current, gridRef.current?.children].filter(Boolean);
        if (targets.length) {
          gsap.set(targets, {
            opacity: 1,
            y: 0,
          });
        }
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

      if (filterBarRef.current) {
        masterTl.fromTo(
          filterBarRef.current,
          { opacity: 0.2 },
          {
            opacity: 1,
            duration: 0.35,
          },
          0.05
        );
      }

      if (gridRef.current) {
        masterTl.fromTo(
          gridRef.current.children,
          { opacity: 0.2, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.42,
            stagger: 0.03,
          },
          0.08
        );
      }
    }, section);

    return () => {
      ctx.revert();
    };
  }, []);

  // Filter change transition
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (gridRef.current) {
      const cards = gridRef.current.children;
      gsap.fromTo(
        cards,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.05, ease: "power2.out" }
      );
    }
  }, [activeFilter]);

  if (embedded) {
    return (
      <div ref={sectionRef as React.RefObject<HTMLDivElement>} id="projects" className="relative w-full text-[#252525]">
        {/* Filter Tabs */}
        <div ref={filterBarRef} className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`rounded-full px-5 py-2 text-xs font-medium tracking-wider uppercase transition-all whitespace-nowrap ${
                  isActive
                    ? "bg-[#C5A253] text-black font-semibold shadow-md"
                    : "bg-[#FFFFFF] text-[#666666] hover:text-[#252525] border border-[#C5A253]/25"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {displayProjects.map((project) => {
            const imageSrc = projectImages[project.id] || "/images/project-construction-site.webp";
            return (
              <div
                key={project.id}
                className="group rounded-2xl overflow-hidden border transition-all duration-300 flex flex-col justify-between bg-[#FFFFFF] border-[#C5A253]/25 hover:border-[#C5A253]/40"
              >
                <div>
                  {/* Visual Image Header */}
                  <div className="relative aspect-16-11 w-full overflow-hidden bg-[#FAF9F6]">
                    <Image
                      src={imageSrc}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />

                    {/* Category Pill */}
                    <div className="absolute top-4 left-4 z-10">
                      <span className="rounded-full bg-black/60 backdrop-blur-md px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-[#252525] border border-white/20">
                        {project.category}
                      </span>
                    </div>

                    {/* Scope Badges */}
                    <div className="absolute bottom-3 left-4 right-4 z-10 flex flex-wrap gap-1.5">
                      {project.scope.slice(0, 2).map((s, idx) => (
                        <span
                          key={idx}
                          className="rounded bg-black/70 backdrop-blur-sm px-2 py-0.5 text-[9px] font-mono text-[#C5A253]"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <span className="text-[11px] font-mono uppercase tracking-widest block mb-1.5 text-[#C5A253]">
                      {project.categoryLabel}
                    </span>

                    <h3 className="text-xl font-medium tracking-tight mb-2.5 transition-colors text-[#252525] group-hover:text-[#C5A253]">
                      {project.title}
                    </h3>

                    <p className="text-xs line-clamp-3 leading-relaxed text-[#666666]">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Bottom WhatsApp Button */}
                <div className="p-6 pt-0 border-t mt-4 pt-4 flex items-center justify-between border-[#C5A253]/25">
                  <span className="text-[11px] font-mono text-[#666666]">
                    Concept Study
                  </span>
                  <WhatsAppButton
                    projectTitle={project.title}
                    label="Inquire Project"
                    variant="compact"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <section
      ref={sectionRef}
      id="projects"
      className={
        isDark
          ? "relative py-4 text-[#252525] overflow-hidden"
          : "relative py-16 bg-[#FAF9F6] text-[#252525] overflow-hidden"
      }
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header (Rendered on homepage, bypassed on standalone page where H1 is provided) */}
        {showHeading && (
          <div ref={headerRef} className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-4 max-w-xl">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-px w-6 bg-[#C5A253]" />
                <span className="text-xs font-sans font-semibold uppercase tracking-[0.25em] text-[#C5A253]">
                  FEATURED RESIDENTIAL & COMMERCIAL WORK
                </span>
              </div>

              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight leading-[1.08] text-[#252525]">
                Real Spaces. Real Impact.
              </h2>

              <p className={`text-base font-light leading-relaxed ${
                isDark ? "text-[#666666]" : "text-[#4A4F55]"
              }`}>
                Explore our architectural portfolio spanning residential apartment developments, multi-level independent houses, residential interiors, and commercial projects.
              </p>
            </div>

            {/* Development Disclosure Notice */}
            <div className={`flex items-center gap-2 rounded-xl border p-3 text-xs max-w-xs shrink-0 shadow-sm ${
              isDark
                ? "border-[#C5A253]/25 bg-[#FFFFFF]/80 text-[#666666]"
                : "border-[#FFFFFF]/10 bg-white/70 text-[#4A4F55]"
            }`}>
              <AlertCircle className="h-4 w-4 text-[#C5A253] shrink-0" />
              <span>Development Demonstration: Demonstrating capabilities pending client case study assets.</span>
            </div>
          </div>
        )}

        {/* Working Filter Tabs */}
        <div ref={filterBarRef} className={`flex flex-wrap items-center gap-2 mb-12 border-b pb-4 ${
          isDark ? "border-[#C5A253]/25" : "border-[#FFFFFF]/10"
        }`}>
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id;
            let tabClasses = "";
            if (isDark) {
              tabClasses = isActive
                ? "bg-[#C5A253] text-[#FFFFFF] font-semibold shadow-md"
                : "bg-transparent text-[#666666] hover:text-[#252525] hover:bg-[#FAF9F6]";
            } else {
              tabClasses = isActive
                ? "bg-[#FFFFFF] text-[#252525] font-semibold shadow-md"
                : "bg-transparent text-[#4A4F55] hover:text-[#252525] hover:bg-black/5";
            }

            return (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`rounded-full px-5 py-2 text-xs font-medium tracking-wide transition-all ${tabClasses}`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Large Editorial Portfolio Cards Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayProjects.map((project) => {
            const imageSrc = projectImages[project.id] || "/images/hero-indian-morning.webp";

            return (
              <div
                key={project.id}
                className="group relative flex flex-col justify-between rounded-2xl border border-[#C5A253]/25 bg-white overflow-hidden shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl hover:border-[#C5A253]/50"
              >
                <div>
                  {/* Top Image Banner (4:3) */}
                  <div style={{ aspectRatio: "4 / 3" }} className="relative aspect-4-3 w-full overflow-hidden bg-[#FAF9F6]">
                    <Image
                      src={imageSrc}
                      alt={project.title}
                      width={600}
                      height={450}
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-105"
                    />
                    {/* Subtle Bottom Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />

                    {/* Category Tag */}
                    <div className="absolute top-3.5 left-3.5 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono tracking-wider text-[#D6BC83] border border-[#C5A253]/30">
                      {project.categoryLabel}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-3">
                    <h3 className="font-serif text-xl sm:text-2xl font-normal leading-snug text-[#252525] transition-colors duration-300 group-hover:text-[#A48337]">
                      {project.title}
                    </h3>

                    <p className="text-sm text-[#555555] leading-relaxed line-clamp-3">
                      {project.description}
                    </p>

                    {/* Scope Tags */}
                    <div className="pt-3 border-t border-[#C5A253]/25 flex flex-wrap gap-1.5">
                      {project.scope.map((tag) => (
                        <CapabilityChip key={tag} label={tag} />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom WhatsApp Button */}
                <div className={`p-6 pt-0 border-t mt-4 pt-4 flex items-center justify-between ${
                  isDark ? "border-[#C5A253]/25" : "border-[#FFFFFF]/10"
                }`}>
                  <span className={`text-[11px] font-mono ${
                    isDark ? "text-[#666666]" : "text-[#5A5D62]"
                  }`}>
                    Concept Study
                  </span>
                  <WhatsAppButton
                    projectTitle={project.title}
                    label="Inquire Project"
                    variant="compact"
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA (Homepage Only) */}
        {limit && (
          <div className="mt-16 text-center">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full bg-[#252525] px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-white shadow-md transition-all duration-300 hover:bg-[#C5A253] hover:text-white active:scale-[0.98]"
            >
              <span>View Full Project Archive</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
