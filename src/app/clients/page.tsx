import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Home,
  Store,
  GraduationCap,
  Hotel,
  Factory,
} from "lucide-react";

export const metadata: Metadata = {
  alternates: { canonical: "/clients" },
  title: "Enterprise Client Network | Vcube Infra Projects",
  description:
    "Building lasting partnerships through trust, precision and consistently delivered infrastructure solutions across Hyderabad and Telangana.",
};

const INDUSTRIES = [
  {
    title: "Corporate Offices",
    description:
      "Turnkey workspaces, executive suites, and acoustic interior environments engineered for modern teams.",
    icon: Building2,
  },
  {
    title: "Residential Developments",
    description:
      "Multi-story apartment buildings and custom independent homes built with structural integrity.",
    icon: Home,
  },
  {
    title: "Commercial Spaces",
    description:
      "High-visibility commercial complexes, showrooms, and mixed-use developments built for longevity.",
    icon: Store,
  },
  {
    title: "Educational Institutions",
    description:
      "Durable campuses, classrooms, and wayfinding systems designed for daily institutional use.",
    icon: GraduationCap,
  },
  {
    title: "Retail & Hospitality",
    description:
      "Bespoke retail fit-outs, reception environments, and environmental branding that elevate guest experience.",
    icon: Hotel,
  },
  {
    title: "Industrial Infrastructure",
    description:
      "Robust civil works, utility facilities, and functional industrial interiors delivered on schedule.",
    icon: Factory,
  },
];

const PILLARS = [
  {
    number: "01",
    title: "TRUST & TRANSPARENCY",
    description:
      "Clear BOQs, honest material specifications, and direct communication at every milestone.",
  },
  {
    number: "02",
    title: "QUALITY & PRECISION",
    description:
      "Disciplined civil engineering, verified workmanship, and rigorous site supervision from foundation to finish.",
  },
  {
    number: "03",
    title: "LONG-TERM PARTNERSHIPS",
    description:
      "Single-point accountability that turns first-time builds into enduring multi-project relationships.",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Initial Consultation",
    description: "Site review, requirement alignment, and feasibility discussion.",
  },
  {
    step: "02",
    title: "Planning & Design",
    description: "Working drawings, material selection, and transparent costing.",
  },
  {
    step: "03",
    title: "Execution & Delivery",
    description: "Coordinated civil, interior, and branding execution on schedule.",
  },
  {
    step: "04",
    title: "Continued Partnership",
    description: "Post-handover support and readiness for future expansions.",
  },
];

export default function ClientsPage() {
  return (
    <div className="w-full bg-[#FFFFFF] text-[#252525]">
      {/* 1. HERO SECTION */}
      <section className="relative pt-32 pb-20 lg:pt-36 lg:pb-24 bg-[#FAF9F6] border-b border-[#C5A253]/20 architectural-grid">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-[#C5A253]" />
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A48337]">
                CLIENT RELATIONSHIPS
              </span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#252525] leading-[1.08]">
              ENTERPRISE CLIENT NETWORK
            </h1>
            <p className="mt-5 text-base sm:text-lg font-medium text-[#555555] leading-relaxed max-w-2xl">
              Building lasting partnerships through trust, precision and consistently delivered infrastructure solutions.
            </p>
          </div>
        </div>
      </section>

      {/* 2. INDUSTRIES WE SERVE */}
      <section className="py-16 lg:py-24 bg-[#FFFFFF]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-px w-6 bg-[#C5A253]" />
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A48337]">
                SECTORS
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#252525]">
              Industries We Serve
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {INDUSTRIES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group rounded-xl border border-[#C5A253]/25 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A253]/60 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#C5A253]/30 bg-[#FAF9F6] text-[#C5A253] mb-5 transition-colors group-hover:bg-[#C5A253] group-hover:text-white">
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#252525] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm font-medium text-[#555555] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. OUR PARTNERSHIP PILLARS */}
      <section className="py-16 lg:py-24 bg-[#FAF9F6] border-y border-[#C5A253]/20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-px w-6 bg-[#C5A253]" />
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A48337]">
                OUR PRINCIPLES
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#252525]">
              Our Partnership Pillars
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="border-t-2 border-[#C5A253] pt-6 space-y-3"
              >
                <span className="text-xs font-mono tracking-[0.2em] text-[#A48337] block">
                  {pillar.number}
                </span>
                <h3 className="font-serif text-lg sm:text-xl font-semibold tracking-wide text-[#252525]">
                  {pillar.title}
                </h3>
                <p className="text-sm font-medium text-[#555555] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PARTNERSHIP PROCESS */}
      <section className="py-16 lg:py-24 bg-[#FFFFFF]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="max-w-2xl mb-14">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-px w-6 bg-[#C5A253]" />
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A48337]">
                ENGAGEMENT MODEL
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#252525]">
              Partnership Process
            </h2>
          </div>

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
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="relative pl-14 lg:pl-0 lg:pt-12"
                >
                  <div className="absolute left-0 top-0 lg:left-0 lg:top-0 flex h-10 w-10 items-center justify-center rounded-full border border-[#C5A253] bg-white text-xs font-mono font-semibold text-[#A48337] shadow-sm">
                    {item.step}
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#252525]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-[#555555] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. FINAL CTA */}
      <section className="py-20 lg:py-28 bg-[#FAF9F6] border-t border-[#C5A253]/20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#252525]">
              LET&apos;S BUILD SOMETHING MEANINGFUL.
            </h2>
            <p className="text-base font-medium text-[#555555] leading-relaxed">
              Whether you&apos;re planning a residential development, commercial space or institutional project, our team is ready to discuss your requirements.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#C5A253] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-md transition-all duration-300 hover:bg-[#A48337] hover:shadow-lg"
              >
                <span>DISCUSS YOUR PROJECT</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
