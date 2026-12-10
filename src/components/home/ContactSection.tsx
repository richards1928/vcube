"use client";

import React, { useEffect, useRef } from "react";
import { Mail, Phone, MapPin, Clock, MessageSquare, ShieldCheck, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE_CONFIG, generateWhatsAppLink } from "@/config/site";

interface ContactSectionProps {
  showHeading?: boolean;
  embedded?: boolean;
}

export function ContactSection({
  showHeading = true,
  embedded = false,
}: ContactSectionProps = {}) {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);

  const { contact, whatsapp } = SITE_CONFIG;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        const targets = [headerRef.current, leftColRef.current?.children, rightColRef.current].filter(Boolean);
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

      if (leftColRef.current) {
        masterTl.fromTo(
          leftColRef.current.children,
          { opacity: 0.2, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.42,
            stagger: 0.04,
          },
          0.06
        );
      }

      if (rightColRef.current) {
        masterTl.fromTo(
          rightColRef.current,
          { opacity: 0.2, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.42,
          },
          0.1
        );
      }
    }, section);

    return () => {
      ctx.revert();
    };
  }, []);

  const handleLaunchWhatsApp = () => {
    const url = generateWhatsAppLink({});
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const content = (
    <>
      {showHeading && (
        <div ref={headerRef} className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            badge="06 // COMMUNICATE"
            title="Contact & Location"
            subtitle="Connect with the technical team at Vcube Infra Projects for estimations, site visits, and project consultations."
          />
          <div className="text-xs font-mono text-[#666666] shrink-0">
            <span>OFFICE HOURS: 09:00 - 19:00 IST</span>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Details Hub */}
        <div ref={leftColRef} className="lg:col-span-5 space-y-4">
          {/* Phone Card */}
          <div className="p-6 rounded-2xl border border-[#C5A253]/25 bg-[#FFFFFF]/70 backdrop-blur-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#C5A253]/10 text-[#85651F] shrink-0">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#666666]">
                    Phone &amp; WhatsApp Direct
                  </span>
                  <p className="text-base font-semibold text-[#252525]">
                    {whatsapp.displayNumber}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 ml-12 sm:ml-0">
                <a
                  href={`tel:+${SITE_CONFIG.whatsapp.phoneNumber}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#C5A253]/40 bg-[#FAF9F6] px-4 py-2 text-xs font-semibold text-[#252525] hover:border-[#C5A253] hover:bg-[#C5A253] hover:text-[#1C1C1E] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>Call</span>
                </a>
                <button
                  onClick={handleLaunchWhatsApp}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#12773B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F6532] transition-colors"
                  aria-label="Direct WhatsApp Link"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>WhatsApp</span>
                </button>
              </div>
            </div>
            <p className="text-xs text-[#666666] ml-12">
              Available Monday through Saturday for civil tenders, drawings, and consultation.
            </p>
          </div>

          {/* Email Card */}
          <div className="p-6 rounded-2xl border border-[#C5A253]/25 bg-[#FFFFFF]/70 backdrop-blur-md">
            <div className="flex items-center gap-3 mb-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#C5A253]/10 text-[#85651F]">
                <Mail className="h-4 w-4" />
              </div>
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#666666]">
                  Electronic Mail
                </span>
                <p className="text-base font-semibold text-[#252525]">
                  <a href={`mailto:${contact.email}`} className="hover:text-[#85651F] transition-colors">
                    {contact.email}
                  </a>
                </p>
              </div>
            </div>
            <p className="text-xs text-[#666666] ml-12">
              Official transmission for RFPs, BOQs, and formal contracts.
            </p>
          </div>

          {/* Hours Card */}
          <div className="p-6 rounded-2xl border border-[#C5A253]/25 bg-[#FFFFFF]/70 backdrop-blur-md flex items-center gap-3">
            <Clock className="h-5 w-5 text-[#85651F] shrink-0" />
            <div className="text-xs text-[#666666]">
              <span className="text-[#252525] font-medium block">
                {contact.businessHours}
              </span>
              Standard Indian Standard Time (IST)
            </div>
          </div>
        </div>

        {/* Right Column: Genuine Consultation & Project Engagement Hub */}
        <div ref={rightColRef} className="lg:col-span-7 rounded-2xl border border-[#C5A253]/30 bg-[#FFFFFF]/80 p-8 sm:p-10 backdrop-blur-xl flex flex-col justify-between space-y-8">
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-[#C5A253]/25 pb-4">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#85651F]" />
                <span className="text-xs font-mono uppercase tracking-widest text-[#85651F]">
                  Operational Hub & Service Region
                </span>
              </div>
              <span className="text-[11px] font-mono text-[#666666]">HYDERABAD, TELANGANA</span>
            </div>

            <div>
              <h3 className="text-2xl sm:text-3xl font-semibold text-[#252525] font-heading">
                Serving Hyderabad & Regional Telangana
              </h3>
              <p className="text-sm text-[#666666] mt-3 leading-relaxed">
                Vcube Infra Projects delivers civil structural execution, turnkey interiors, and architectural branding across Greater Hyderabad and surrounding districts. In-person consultations, architectural drawing reviews, and site feasibility visits are conducted by appointment.
              </p>
            </div>

            {/* Embedded Google Map of Hyderabad Office */}
            <div className="overflow-hidden rounded-xl border border-[#C5A253]/25 bg-[#FAF9F6] shadow-sm">
              <iframe
                title="Vcube Infra Projects Hyderabad Office"
                src="https://www.google.com/maps?q=Hyderabad,+Telangana,+India&output=embed"
                width="100%"
                height="200"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full border-0"
              />
            </div>

            {/* Structured Project Engagement Steps */}
            <div className="rounded-xl border border-[#C5A253]/25 bg-[#FFFFFF]/80 p-6 space-y-4">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#85651F] block">
                How We Engage On New Projects
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5 border-l-2 border-[#C5A253]/40 pl-3">
                  <span className="text-[11px] font-mono text-[#85651F]">01 // INITIATE</span>
                  <h4 className="text-xs font-medium text-[#252525]">Direct Contact</h4>
                  <p className="text-[11px] text-[#666666] leading-normal">
                    Call or message on WhatsApp with your project location and scope.
                  </p>
                </div>

                <div className="space-y-1.5 border-l-2 border-[#C5A253]/40 pl-3">
                  <span className="text-[11px] font-mono text-[#85651F]">02 // EVALUATION</span>
                  <h4 className="text-xs font-medium text-[#252525]">Drawings & BOQ</h4>
                  <p className="text-[11px] text-[#666666] leading-normal">
                    Share CAD plans or architectural layouts for itemized quantity estimation.
                  </p>
                </div>

                <div className="space-y-1.5 border-l-2 border-[#C5A253]/40 pl-3">
                  <span className="text-[11px] font-mono text-[#85651F]">03 // INSPECTION</span>
                  <h4 className="text-xs font-medium text-[#252525]">On-Site Visit</h4>
                  <p className="text-[11px] text-[#666666] leading-normal">
                    Coordinated site inspection and technical discussion with site engineers.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#C5A253]/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#666666]">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#85651F] shrink-0" />
              <span>Official Channels: +91 90143 03773 · vcubeinfraprojects@gmail.com</span>
            </div>
            <button
              onClick={handleLaunchWhatsApp}
              className="text-[#85651F] hover:underline font-semibold flex items-center gap-1 shrink-0"
            >
              <span>Connect on WhatsApp</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </>
  );

  if (embedded) {
    return (
      <div ref={sectionRef as React.RefObject<HTMLDivElement>} id="contact" className="relative w-full">
        {content}
      </div>
    );
  }

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-16 bg-[#FFFFFF] border-t border-[#C5A253]/15"
    >
      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12">
        {content}
      </div>
    </section>
  );
}
