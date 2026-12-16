"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";

type ProjectCategory = "All Projects" | "Construction" | "Interiors" | "Branding";

interface ProjectRecord {
  id: string;
  category: Exclude<ProjectCategory, "All Projects">;
  subCategory: string;
  title: string;
  description: string;
  /** All photographs of the same building/installation. First item is the cover. */
  images: string[];
  scope: string[];
}

const C = "/images/construction";
const I = "/images/interiors";
const B = "/images/branding";

// Featured Project: gold-tree-emblem residence. Photos 06 and 08 were visually
// verified as the same building (completed view and under-construction view).
const FEATURED_PROJECT: ProjectRecord = {
  id: "featured-residence",
  category: "Construction",
  subCategory: "Residential Construction",
  title: "Residential Construction Project",
  description:
    "A contemporary multi-level residential building featuring modern architectural detailing, spacious balconies, a pergola terrace and carefully coordinated exterior finishes.",
  images: [
    "/images/projects/featured-residence.jpg",
    `${C}/construction-06.jpg`,
    `${C}/construction-08.jpg`,
  ],
  scope: ["RCC Structural Frame", "Exterior Finishes", "Terrace Pergola"],
};

// One record per actual building. Groupings below were checked by eye.
const PORTFOLIO: ProjectRecord[] = [
  // ---------------- CONSTRUCTION ----------------
  {
    id: "con-building-b",
    category: "Construction",
    subCategory: "Residential Buildings",
    title: "Residential Construction Project",
    description:
      "Multi-story residential building with glass-railing balconies, cantilevered floor bands, a timber-finish gate and a ground-floor shutter entrance.",
    images: ["/images/hero-residential-building.jpg", `${C}/construction-10.jpg`],
    scope: ["Civil Structure", "Glass Balconies", "Exterior Elevation"],
  },
  {
    id: "con-building-c",
    category: "Construction",
    subCategory: "Residential Buildings",
    title: "Residential Construction Project",
    description:
      "Multi-story residential building with yellow accent bands, grey stone-effect cladding and a gated, landscaped entrance.",
    images: [`${C}/construction-07.jpg`, `${C}/construction-02.jpg`],
    scope: ["Civil Structure", "Stone Cladding", "Exterior Elevation"],
  },
  {
    id: "con-03",
    category: "Construction",
    subCategory: "Residential Buildings",
    title: "Residential Construction Project",
    description:
      "Multi-story residential building with textured plaster facade, a stone-clad band and stilt-level parking, photographed during final finishing.",
    images: [`${C}/construction-03.jpg`],
    scope: ["Civil Structure", "Textured Finish", "Stilt Parking"],
  },
  {
    id: "con-13",
    category: "Construction",
    subCategory: "Residential Buildings",
    title: "Residential Construction Project",
    description:
      "Multi-story residential building with yellow-edged balcony frames, photographed during exterior finishing.",
    images: [`${C}/construction-13.jpg`],
    scope: ["Civil Structure", "Balcony Framing", "Exterior Finishing"],
  },
  {
    id: "con-09",
    category: "Construction",
    subCategory: "Residential Buildings",
    title: "Residential Construction Project",
    description:
      "Multi-story white residential apartment building with fluted vertical pilasters and recessed balconies.",
    images: [`${C}/construction-09.jpg`],
    scope: ["Civil Structure", "Pilaster Detailing", "Exterior Elevation"],
  },
  {
    id: "con-05",
    category: "Construction",
    subCategory: "Residential Buildings",
    title: "Residential Construction Project",
    description:
      "Two adjacent multi-story buildings with timber-finish panels, grey banding and a yellow feature band.",
    images: [`${C}/construction-05.jpg`],
    scope: ["Civil Structure", "Panel Cladding", "Exterior Elevation"],
  },
  {
    id: "con-11",
    category: "Construction",
    subCategory: "Residential Buildings",
    title: "Residential Construction Project",
    description:
      "Corner residential building with a grey textured facade and dark-blue accent bands.",
    images: [`${C}/construction-11.jpg`],
    scope: ["Civil Structure", "Textured Paint", "Exterior Elevation"],
  },
  {
    id: "con-01",
    category: "Construction",
    subCategory: "Independent Houses",
    title: "Independent House",
    description:
      "Two-level independent residence with a wood-panelled column, glass-railed balcony and a rooftop flag.",
    images: [`${C}/construction-01.jpg`],
    scope: ["Civil Structure", "Balcony Railings", "Exterior Finishes"],
  },
  {
    id: "con-04",
    category: "Construction",
    subCategory: "Independent Houses",
    title: "Independent House",
    description:
      "Multi-level residence with glass-railing balconies, timber-finish soffits and vertical fin detailing.",
    images: [`${C}/construction-04.jpg`],
    scope: ["Civil Structure", "Glass Railings", "Facade Fins"],
  },
  {
    id: "con-12",
    category: "Construction",
    subCategory: "Independent Houses",
    title: "Independent House",
    description:
      "Three-level residence with grey textured finish, vertical timber-finish cladding and metal entrance gates.",
    images: [`${C}/construction-12.jpg`],
    scope: ["Civil Structure", "Cladding", "Entrance Gates"],
  },

  // ---------------- INTERIORS ----------------
  {
    id: "int-01",
    category: "Interiors",
    subCategory: "Commercial Interiors",
    title: "Commercial Entrance & ACP Cladding",
    description:
      "Commercial entrance with aluminium composite panel cladding, glass frontage and recessed ceiling lighting.",
    images: [`${I}/interior-01.jpg`],
    scope: ["ACP Cladding", "Glass Frontage", "Ceiling Lighting"],
  },
  {
    id: "int-02",
    category: "Interiors",
    subCategory: "Interior Fit-Outs",
    title: "Corridor Wall Panelling",
    description:
      "Full-height alternating wood-grain and matte laminate wall panelling along a corridor.",
    images: [`${I}/interior-02.jpg`],
    scope: ["Wall Panelling", "Laminate Finishes"],
  },
  {
    id: "int-03",
    category: "Interiors",
    subCategory: "Commercial Interiors",
    title: "Fluted Timber Feature Wall",
    description:
      "Fluted timber feature wall in a corridor with ceiling lighting and suspended wayfinding signs.",
    images: [`${I}/interior-03.jpg`],
    scope: ["Fluted Panelling", "Ceiling Lighting"],
  },
  {
    id: "int-04",
    category: "Interiors",
    subCategory: "Interior Fit-Outs",
    title: "Full-Height Fluted Wall Panelling",
    description:
      "Floor-to-ceiling fluted wall panelling with a dark skirting detail.",
    images: [`${I}/interior-04.jpg`],
    scope: ["Fluted Panelling", "Skirting & Trim"],
  },
  {
    id: "int-05",
    category: "Interiors",
    subCategory: "Commercial Interiors",
    title: "Hardwood Flooring & Lacquered Column",
    description:
      "Hardwood-finish flooring with a stone border, beside glossy lacquered column cladding.",
    images: [`${I}/interior-05.jpg`],
    scope: ["Flooring", "Column Cladding"],
  },
  {
    id: "int-06",
    category: "Interiors",
    subCategory: "Interior Fit-Outs",
    title: "Fluted Wall Cladding Detail",
    description:
      "Close detail of fluted wall cladding meeting a warm timber panel.",
    images: [`${I}/interior-06.jpg`],
    scope: ["Fluted Cladding", "Timber Joinery"],
  },
  {
    id: "int-07",
    category: "Interiors",
    subCategory: "Interior Fit-Outs",
    title: "Timber Louver & Gloss Panel Detail",
    description:
      "Vertical timber louver corner beside glossy orange panels.",
    images: [`${I}/interior-07.jpg`],
    scope: ["Timber Louvers", "Gloss Panels"],
  },
  {
    id: "int-08",
    category: "Interiors",
    subCategory: "Commercial Interiors",
    title: "Grid False Ceiling & Roller Blinds",
    description:
      "Grid false ceiling with a recessed LED panel and full-height window roller blinds.",
    images: [`${I}/interior-08.jpg`],
    scope: ["False Ceiling", "Window Blinds"],
  },

  // ---------------- BRANDING (installation photographs) ----------------
  {
    id: "brand-glass",
    category: "Branding",
    subCategory: "Glass Films",
    title: "Glass Film Installation",
    description: "Patterned frosted film applied across glass meeting-room partitions.",
    images: [`${B}/glass-film-01-chevron-meeting-room.webp`],
    scope: ["Glass Films"],
  },
  {
    id: "brand-wall-graphics",
    category: "Branding",
    subCategory: "Wall Graphics",
    title: "Wall Graphics Installation",
    description: "Large-format printed vinyl wall graphic installed on a full-height wall.",
    images: [`${B}/wall-graphics/wall-graphic-01.jpg`],
    scope: ["Wall Graphics"],
  },
  {
    id: "brand-wallpapers",
    category: "Branding",
    subCategory: "Wallpapers",
    title: "Wallpaper Installation",
    description: "Patterned wallcovering installed in a conference suite.",
    images: [`${B}/wallpaper-01-kolam-conference-suite.webp`],
    scope: ["Wallpapers"],
  },
  {
    id: "brand-internal",
    category: "Branding",
    subCategory: "Internal Signages",
    title: "Internal Signage Installation",
    description: "Dimensional logo signage installed on an interior reception wall.",
    images: [`${B}/int-signage-01-icici-bank-reception-wall.webp`],
    scope: ["Internal Signages"],
  },
  {
    id: "brand-external",
    category: "Branding",
    subCategory: "External Signages",
    title: "External Signage Installation",
    description: "Exterior building signage installed on a commercial tower facade.",
    images: [`${B}/ext-signage-01-oppo-kotak-egen-tower.webp`],
    scope: ["External Signages"],
  },
];

const CATEGORIES: ProjectCategory[] = ["All Projects", "Construction", "Interiors", "Branding"];

export function ProjectsPortfolioView() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All Projects");
  const [selected, setSelected] = useState<ProjectRecord | null>(null);
  const [imageIndex, setImageIndex] = useState(0);

  const open = (project: ProjectRecord) => {
    setSelected(project);
    setImageIndex(0);
  };

  const close = useCallback(() => setSelected(null), []);

  const next = useCallback(() => {
    setImageIndex((i) => (selected ? (i + 1) % selected.images.length : 0));
  }, [selected]);

  const prev = useCallback(() => {
    setImageIndex((i) =>
      selected ? (i - 1 + selected.images.length) % selected.images.length : 0
    );
  }, [selected]);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected, close, next, prev]);

  const filtered =
    activeCategory === "All Projects"
      ? PORTFOLIO
      : PORTFOLIO.filter((p) => p.category === activeCategory);

  return (
    <div className="w-full bg-[#FFFFFF] text-[#252525]">
      {/* 1. HERO (text only) */}
      <section className="pt-28 pb-16 lg:pt-36 lg:pb-20 bg-[#FAF9F6] border-b border-[#C5A253]/20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="max-w-3xl space-y-5">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#C5A253]" />
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A48337]">
                EXECUTED PORTFOLIO
              </span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#252525] leading-[1.08]">
              OUR PROJECTS
            </h1>
            <p className="text-base sm:text-lg font-medium text-[#555555] leading-relaxed max-w-2xl">
              Every structure tells a story of planning, precision and craftsmanship. Explore the projects brought to life by Vcube Infra Projects.
            </p>
          </div>
        </div>
      </section>

      {/* 2. FEATURED PROJECT */}
      <section className="py-16 lg:py-24 bg-[#FFFFFF] border-b border-[#C5A253]/20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-[#C5A253]/25 bg-[#FAF9F6] shadow-md">
                <Image
                  src={FEATURED_PROJECT.images[0]}
                  alt="Featured residential construction by Vcube Infra Projects"
                  fill
                  priority
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-3">
                <span className="h-px w-6 bg-[#C5A253]" />
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A48337]">
                  FEATURED PROJECT
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#252525]">
                Residential Construction
              </h2>
              <p className="text-base font-medium text-[#555555] leading-relaxed">
                {FEATURED_PROJECT.description}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => open(FEATURED_PROJECT)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#C5A253] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-sm transition-colors hover:bg-[#A48337]"
                >
                  <span>View Project Details</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PROJECT GALLERY */}
      <section className="py-16 lg:py-24 bg-[#FAF9F6]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-6 bg-[#C5A253]" />
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A48337]">
                  PROJECT GALLERY
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#252525]">
                Executed Work Across Disciplines
              </h2>
            </div>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Project categories">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors border ${
                    activeCategory === cat
                      ? "bg-[#C5A253] text-white border-[#C5A253]"
                      : "bg-white text-[#252525] border-[#C5A253]/30 hover:border-[#C5A253]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((project) => (
              <div
                key={project.id}
                className="group flex flex-col justify-between rounded-xl border border-[#C5A253]/25 bg-white overflow-hidden shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A253]/60 hover:shadow-lg"
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FAF9F6]">
                    <Image
                      src={project.images[0]}
                      alt={`${project.subCategory}: ${project.title}`}
                      fill
                      sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    {project.images.length > 1 && (
                      <span className="absolute right-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#252525] border border-[#C5A253]/40">
                        {project.images.length} photos
                      </span>
                    )}
                  </div>
                  <div className="p-6 space-y-2.5">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A48337] block">
                      {project.category} · {project.subCategory}
                    </span>
                    <h3 className="font-serif text-xl font-semibold text-[#252525] leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-sm font-medium text-[#555555] leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-3 border-t border-[#C5A253]/15">
                  <button
                    type="button"
                    onClick={() => open(project)}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#A48337] hover:text-[#252525] transition-colors"
                  >
                    <span>View Project</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PROJECT DETAIL VIEWER */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-8 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={close}
        >
          <div
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#C5A253]/30 bg-white p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#C5A253]/20">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A48337] block">
                  {selected.category} · {selected.subCategory}
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#252525] mt-1">
                  {selected.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close project details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C5A253]/30 text-[#252525] hover:bg-[#FAF9F6]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative mt-6 aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#FAF9F6]">
              <Image
                key={selected.images[imageIndex]}
                src={selected.images[imageIndex]}
                alt={`${selected.title} photograph ${imageIndex + 1}`}
                fill
                sizes="90vw"
                className="object-contain"
              />
              {selected.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous photograph"
                    className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 border border-[#C5A253]/40 text-[#252525] hover:bg-white"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next photograph"
                    className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 border border-[#C5A253]/40 text-[#252525] hover:bg-white"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
              <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#252525] border border-[#C5A253]/40">
                {String(imageIndex + 1).padStart(2, "0")} / {String(selected.images.length).padStart(2, "0")}
              </span>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <h3 className="font-serif text-lg font-semibold text-[#252525] mb-2">
                  Project Overview
                </h3>
                <p className="text-sm font-medium text-[#555555] leading-relaxed">
                  {selected.description}
                </p>
              </div>
              <div className="pt-4 border-t border-[#C5A253]/20">
                <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A48337] mb-3">
                  Scope of Work
                </h4>
                <ul className="space-y-2 text-sm font-medium text-[#555555]">
                  {selected.scope.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C5A253]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
