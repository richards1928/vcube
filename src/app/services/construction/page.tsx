import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Building, ShieldCheck, Ruler, FileText, Hammer, HardHat } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ConstructionGallerySection } from "@/components/construction/ConstructionGallerySection";

export const metadata: Metadata = {
  alternates: { canonical: "/services/construction" },
  title: "Construction Services in Hyderabad | Turnkey Civil & Structural Engineering",
  description:
    "Turnkey civil and structural construction in Hyderabad by Vcube Infra Projects: estimations, plans, RCC framing, and residential or commercial execution.",
};

export default function ConstructionServicePage() {
  const service = SITE_CONFIG.services.construction;
  const jsonLd = { "@context": "https://schema.org", "@graph": [{ "@type": "Service", name: "Civil & Structural Construction", serviceType: "Turnkey Civil Construction", description: "End-to-end structural construction: estimations, plans, RCC structural framing, and turnkey residential and commercial execution.", provider: { "@type": "GeneralContractor", name: "Vcube Infra Projects", url: "https://www.vcubeinfraprojects.com" }, areaServed: "Hyderabad, Telangana, India", url: "https://www.vcubeinfraprojects.com/services/construction" }, { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.vcubeinfraprojects.com/" }, { "@type": "ListItem", position: 2, name: "Construction", item: "https://www.vcubeinfraprojects.com/services/construction" }] }] };

  const itemIcons: Record<string, React.ElementType> = {
    estimations: FileText,
    "construction-development": Building,
    plans: Ruler,
    "structural-work": Hammer,
    execution: ShieldCheck,
  };

  return (
    <div className="w-full pt-28 pb-24 bg-[#FFFFFF] text-[#252525] architectural-grid"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* Breadcrumb / Back link */}
        <ScrollReveal direction="left" distance={15} duration={0.6} className="mb-8">
          <Link
            href="/#services"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#666666] hover:text-[#85651F] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Services</span>
          </Link>
        </ScrollReveal>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <ScrollReveal direction="up" distance={30} duration={0.85} className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C5A253]/30 bg-[#FFFFFF] px-3.5 py-1 text-[11px] font-mono tracking-widest text-[#85651F]">
              <span>CIVIL & STRUCTURAL DIVISION</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#252525] font-serif leading-tight">
              Civil Construction & Structural Engineering
            </h1>

            <p className="text-base sm:text-lg text-[#666666] leading-relaxed">
              {service.heroHeadline}. Specializing in turnkey civil construction of residential apartment complexes, multi-level independent houses, and commercial developments with certified on-site engineering.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <WhatsAppButton
                service="construction"
                label="Discuss Construction Project"
                variant="primary"
              />
              <Link
                href="/queries"
                className="inline-flex items-center gap-2 rounded-lg border border-[#252525]/25 bg-[#FFFFFF] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#252525] hover:border-[#C5A253] transition-colors"
              >
                <span>Request BOQ Estimate</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </ScrollReveal>

          {/* Premium Construction Photography Showcase */}
          <ScrollReveal direction="up" distance={25} scale={0.98} duration={0.95} delay={0.15} className="lg:col-span-6 relative">
            <div className="relative w-full h-[460px] sm:h-[500px] rounded-2xl border border-[#C5A253]/30 bg-[#FFFFFF] overflow-hidden shadow-2xl group">
              <Image
                src="/images/service-construction.webp"
                alt="Active RCC structural construction site in India with reinforced concrete columns, floor slabs, and precision rebar framing"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Top Status Pill */}
              <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full border border-[#C5A253]/25 bg-[#FFFFFF]/80 backdrop-blur-md px-3.5 py-1 text-xs font-mono text-[#85651F]">
                <HardHat className="h-3.5 w-3.5 text-[#85651F]" />
                <span>ON-SITE STRUCTURAL EXECUTION</span>
              </div>

              {/* Bottom Details Panel */}
              <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-[#C5A253]/25 bg-[#FFFFFF]/85 backdrop-blur-md p-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h4 className="text-sm font-medium text-[#252525] font-heading">
                      Reinforced Cement Concrete (RCC) Structural Grid
                    </h4>
                    <p className="text-[11px] text-[#666666] mt-0.5">
                      Fe550D TMT Rebar · M25/M30 Design Mix · Precision Shuttering Formwork
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <span className="text-[11px] font-mono text-[#85651F] uppercase tracking-wider block">
                      Execution Protocol
                    </span>
                    <span className="text-xs font-mono text-[#252525] font-bold">
                      Engineered RCC Framework
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Core Services Breakdown (Exact handwritten notes) */}
        <div className="border-t border-[#C5A253]/20 pt-16">
          <ScrollReveal direction="up" distance={25} duration={0.8} className="mb-12">
            <SectionHeading
              badge="01 // DETAILED CAPABILITIES"
              title="Core Construction Services"
              subtitle="The five foundational civil pillars established in Vcube's core engineering mandate."
            />
          </ScrollReveal>

          <ScrollReveal direction="up" distance={30} stagger={0.1} duration={0.8} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.items.map((item, idx) => {
              const Icon = itemIcons[item.id] || Building;
              return (
                <div
                  id={item.id}
                  key={item.id}
                  className="group relative flex flex-col justify-between rounded-2xl border border-[#C5A253]/25 bg-[#FFFFFF]/70 p-7 backdrop-blur-md transition-all duration-300 hover:border-[#C5A253]/50 hover:bg-[#FFFFFF]/95"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#C5A253]/30 bg-[#FFFFFF] text-[#85651F] group-hover:border-[#C5A253] transition-colors">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-xs font-mono font-bold text-[#85651F]">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="text-xl font-medium text-[#252525] font-heading group-hover:text-[#85651F] transition-colors">
                      {item.name}
                    </h3>

                    <p className="mt-3 text-xs text-[#666666] leading-relaxed">
                      {item.description}
                    </p>

                    {item.details && (
                      <div className="mt-5 pt-4 border-t border-[#C5A253]/15 space-y-2">
                        {item.details.map((detail, dIdx) => (
                          <div key={dIdx} className="flex items-start gap-2 text-xs text-[#252525]">
                            <CheckCircle2 className="h-3.5 w-3.5 text-[#85651F] mt-0.5 shrink-0" />
                            <span>{detail}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#C5A253]/25 flex items-center justify-between">
                    <span className="text-[11px] font-mono uppercase text-[#666666]">
                      Civil Scope
                    </span>
                    <WhatsAppButton
                      service="construction"
                      label={`Enquire ${item.name}`}
                      variant="compact"
                    />
                  </div>
                </div>
              );
            })}
          </ScrollReveal>
        </div>

        {/* Bottom Consultation Banner */}
        <ScrollReveal direction="up" distance={25} duration={0.85} className="mt-20 rounded-2xl border border-[#C5A253]/30 bg-gradient-to-r from-[#FFFFFF] via-[#FFFFFF]/90 to-[#FFFFFF] p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#85651F]">
              Structural Feasibility & BOQ
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#252525] font-serif">
              Ready to construct your next architectural development?
            </h2>
            <p className="text-sm text-[#666666] max-w-xl leading-relaxed">
              Connect directly with our engineering team on WhatsApp to review structural drawings, obtain estimations, or coordinate site inspections.
            </p>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row items-center gap-4">
            <WhatsAppButton
              service="construction"
              label="Open Construction WhatsApp"
              variant="primary"
            />
          </div>
        </ScrollReveal>

        <ConstructionGallerySection />
      </div>
    </div>
  );
}
