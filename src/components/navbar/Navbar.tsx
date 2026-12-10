"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, MessageSquare } from "lucide-react";
import gsap from "gsap";
import { generateWhatsAppLink } from "@/config/site";
import { Logo } from "@/components/ui/Logo";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const servicesDropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Subtle header entrance
    if (headerRef.current) {
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!prefersReducedMotion) {
        gsap.fromTo(
          headerRef.current,
          { y: -10, opacity: 0.8 },
          { y: 0, opacity: 1, duration: 0.5, ease: "power2.out", clearProps: "all" }
        );
      }
    }

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Dismiss dropdowns on outside click/tap or route change
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (
        servicesDropdownRef.current &&
        !servicesDropdownRef.current.contains(event.target as Node)
      ) {
        setServicesDropdownOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setServicesDropdownOpen(false);
    setMobileMenuOpen(false);
  }

  if (pathname?.startsWith("/design-preview")) {
    return null;
  }

  const handleWhatsAppEnquiry = () => {
    const url = generateWhatsAppLink({
      enquiryType: "General Enquiry",
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    {
      label: "Services",
      href: "/#services",
      hasDropdown: true,
      subItems: [
        {
          label: "Construction",
          href: "/services/construction",
          desc: "Estimations, Plans, Structural Work & Execution",
        },
        {
          label: "Interiors",
          href: "/services/interiors",
          desc: "False Ceilings, Furniture, Flooring & Finishes",
        },
        {
          label: "Branding",
          href: "/services/branding",
          desc: "Logos, External/Internal Signage & Sun Films",
        },
      ],
    },
    { label: "Our Projects", href: "/projects" },
    { label: "Clients", href: "/clients" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md border-b border-[#C5A253]/25 py-3 shadow-sm"
          : "bg-white/90 backdrop-blur-md border-b border-[#C5A253]/15 py-4 sm:py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between w-full">
          {/* 1. LEFT: Official Brand Identity */}
          <Logo variant="navbar" priority />

          {/* 2. RIGHT: Navigation Links + WhatsApp CTA + Mobile Menu Button */}
          <div className="flex items-center gap-6 xl:gap-8">
            {/* Desktop Navigation Links (Grouped to the right) */}
            <nav className="hidden lg:flex items-center gap-6 xl:gap-7">
              {navLinks.map((item) => {
                if (item.hasDropdown) {
                  return (
                    <div
                      key={item.label}
                      ref={servicesDropdownRef}
                      className="relative"
                      onMouseEnter={() => setServicesDropdownOpen(true)}
                      onMouseLeave={() => setServicesDropdownOpen(false)}
                    >
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          setServicesDropdownOpen((prev) => !prev);
                        }}
                        aria-expanded={servicesDropdownOpen}
                        aria-haspopup="true"
                        className={`flex items-center gap-1 text-[13px] tracking-wide font-medium transition-colors py-2 cursor-pointer ${
                          pathname.startsWith("/services")
                            ? "text-[#C5A253]"
                            : "text-[#252525] hover:text-[#C5A253]"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            servicesDropdownOpen ? "rotate-180 text-[#C5A253]" : ""
                          }`}
                        />
                      </button>

                      {/* Clean Dropdown Panel */}
                      {servicesDropdownOpen && (
                        <div
                          className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-72 rounded-xl border border-[#C5A253]/25 bg-white p-3 shadow-xl backdrop-blur-xl animate-in fade-in slide-from-top-2 z-50"
                          role="menu"
                        >
                          <div className="space-y-1">
                            {item.subItems?.map((sub) => (
                              <Link
                                key={sub.label}
                                href={sub.href}
                                onClick={() => setServicesDropdownOpen(false)}
                                className="group block rounded-lg p-2.5 transition-all hover:bg-[#FAF9F6]"
                                role="menuitem"
                              >
                                <div className="text-sm font-medium text-[#252525] group-hover:text-[#C5A253] transition-colors">
                                  {sub.label}
                                </div>
                                <p className="text-[11px] text-[#777777] line-clamp-1 mt-0.5">
                                  {sub.desc}
                                </p>
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

                const isActive =
                  item.href === "/" ? pathname === "/" : pathname === item.href;

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`text-[13px] tracking-wide font-medium transition-colors relative py-1 ${
                      isActive
                        ? "text-[#C5A253]"
                        : "text-[#252525] hover:text-[#C5A253]"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-px bg-[#C5A253]" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop WhatsApp Enquiry CTA */}
            <div className="hidden sm:flex items-center">
              <button
                onClick={handleWhatsAppEnquiry}
                className="inline-flex items-center gap-2 rounded-full border border-[#C5A253]/50 bg-[#FAF9F6] px-4 py-2 text-xs font-semibold text-[#252525] transition-all duration-300 hover:border-[#C5A253] hover:bg-[#C5A253] hover:text-white active:scale-[0.98] shadow-sm"
              >
                <MessageSquare className="h-3.5 w-3.5 text-[#25D366]" />
                <span>WhatsApp Enquiry</span>
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden flex h-9 w-9 items-center justify-center rounded-lg border border-[#C5A253]/30 bg-[#FAF9F6] text-[#252525] hover:text-[#C5A253] transition-colors shrink-0"
              aria-label="Toggle Mobile Menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-[#C5A253]/20 bg-white/98 px-6 py-6 backdrop-blur-2xl animate-in slide-in-from-top duration-300 shadow-xl">
          <div className="flex flex-col space-y-4">
            {/* Mobile Drawer Brand Header */}
            <div className="pb-3 border-b border-[#C5A253]/15 flex items-center justify-between">
              <div onClick={() => setMobileMenuOpen(false)}>
                <Logo variant="drawer" />
              </div>
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C5A253]">
                Navigation
              </span>
            </div>
            {navLinks.map((item) => {
              if (item.hasDropdown) {
                return (
                  <div key={item.label} className="space-y-2 border-b border-black/5 pb-3">
                    <span className="text-xs uppercase tracking-widest text-[#777777] font-semibold">
                      {item.label}
                    </span>
                    <div className="grid grid-cols-1 gap-2 pl-2 pt-1">
                      {item.subItems?.map((sub) => (
                        <Link
                          key={sub.label}
                          href={sub.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="py-1 text-sm text-[#252525] hover:text-[#C5A253]"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-sm py-1.5 border-b border-black/5 ${
                    pathname === item.href ? "text-[#C5A253] font-medium" : "text-[#252525]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="pt-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleWhatsAppEnquiry();
                }}
                className="w-full flex items-center justify-center gap-2 rounded-full border border-[#C5A253]/50 bg-[#FAF9F6] py-3 text-xs font-semibold uppercase tracking-wider text-[#252525] hover:border-[#C5A253] hover:bg-[#C5A253] hover:text-white transition-colors"
              >
                <MessageSquare className="h-4 w-4 text-[#25D366]" />
                <span>WhatsApp Enquiry</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
