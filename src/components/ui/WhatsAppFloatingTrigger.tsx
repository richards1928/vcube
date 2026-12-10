"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { MessageSquare, ExternalLink, X } from "lucide-react";
import { SITE_CONFIG, generateWhatsAppLink } from "@/config/site";

export function WhatsAppFloatingTrigger() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>("construction");
  const [customQuery, setCustomQuery] = useState("");
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll("footer, #contact"));
    if (targets.length === 0) return;

    const visibleSet = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleSet.add(entry.target);
          } else {
            visibleSet.delete(entry.target);
          }
        }
        setIsHidden(visibleSet.size > 0);
      },
      { threshold: 0.05 }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  if (pathname?.startsWith("/design-preview")) {
    return null;
  }

  const handleLaunchWhatsApp = () => {
    const url = generateWhatsAppLink({
      service: selectedService,
      customNotes: customQuery.trim() ? customQuery : undefined,
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end max-w-[calc(100vw-1rem)] transition-all duration-300 ${
        isHidden && !isOpen
          ? "opacity-0 translate-y-4 pointer-events-none"
          : "opacity-100 translate-y-0 pointer-events-auto"
      }`}
    >
      {/* Expanded Quick Drawer */}
      {isOpen && (
        <div className="mb-3 w-[calc(100vw-2rem)] max-w-sm sm:w-96 rounded-xl border border-[#C5A253]/30 bg-[#FFFFFF]/95 p-4 sm:p-5 shadow-2xl backdrop-blur-xl transition-all duration-300 animate-in fade-in slide-in-from-bottom-5">
          <div className="flex items-center justify-between border-b border-[#C5A253]/15 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#25D366]/20 text-[#25D366]">
                <MessageSquare className="h-4 w-4" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[#252525] tracking-wide">
                  Direct WhatsApp Enquiry
                </h4>
                <p className="text-[11px] text-[#666666]">Vcube Infra Projects</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-[#666666] hover:text-[#252525] transition-colors p-1"
              aria-label="Close WhatsApp Drawer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <p className="mt-3 text-xs text-[#666666] leading-relaxed">
            Select a service to generate an official pre-filled project message:
          </p>

          <div className="mt-3 grid grid-cols-3 gap-1.5 text-xs font-medium">
            {[
              { id: "construction", label: "Construction" },
              { id: "interiors", label: "Interiors" },
              { id: "branding", label: "Branding" },
            ].map((s) => (
              <button
                key={s.id}
                onClick={() => setSelectedService(s.id)}
                className={`py-1.5 px-2 rounded border text-center transition-all ${
                  selectedService === s.id
                    ? "border-[#C5A253] bg-[#C5A253]/15 text-[#C5A253]"
                    : "border-[#C5A253]/15 bg-[#FAF9F6] text-[#666666] hover:text-[#252525]"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          <div className="mt-3">
            <textarea
              id="floating-query-notes"
              name="floatingQueryNotes"
              aria-label="Custom Project Details"
              value={customQuery}
              onChange={(e) => setCustomQuery(e.target.value)}
              placeholder="Optional: Mention project size, location, or requirements..."
              rows={2}
              className="w-full rounded-lg border border-[#C5A253]/25 bg-[#FFFFFF]/80 p-2.5 text-xs text-[#252525] placeholder-[#777777]/60 focus:border-[#C5A253] focus:outline-none focus:ring-1 focus:ring-[#C5A253]"
            />
          </div>

          <div className="mt-3 pt-2">
            <button
              onClick={handleLaunchWhatsApp}
              className="w-full flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-2.5 text-xs font-semibold text-black transition-all hover:bg-[#20ba5a] active:scale-[0.98] shadow-lg shadow-[#25D366]/20"
            >
              <span>Open in WhatsApp</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </button>
            <p className="mt-2 text-center text-[10px] text-[#666666]">
              Configured for: {SITE_CONFIG.whatsapp.displayNumber}
            </p>
          </div>
        </div>
      )}

      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group flex items-center gap-2.5 rounded-full bg-[#168A45] px-5 py-3 text-xs font-semibold text-white shadow-lg shadow-black/20 transition-all duration-300 hover:bg-[#127339] hover:shadow-xl active:scale-[0.98]"
        aria-label="Open WhatsApp Project Enquiry"
      >
        <MessageSquare className="h-4 w-4 text-white shrink-0" />
        <span className="tracking-wider uppercase text-[11px] text-white">
          WhatsApp
        </span>
      </button>
    </div>
  );
}
