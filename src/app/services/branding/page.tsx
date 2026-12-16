import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  alternates: { canonical: "/services/branding" },
  title: "Architectural Branding & Signage in Hyderabad | Vcube Infra Projects",
  description:
    "Glass films, wall graphics, wallpapers, internal wayfinding, and external building signage in Hyderabad by Vcube Infra Projects.",
};

const BRANDING_CATEGORIES = [
  {
    number: "01",
    slug: "glass-films",
    title: "Glass Films",
    description:
      "Frosted privacy bands, acoustic partition graphics, and solar-control films tailored for modern corporate offices.",
    image: "/images/branding/branding-14-zensar-frosted-glass-privacy-film.webp",
  },
  {
    number: "02",
    slug: "wall-graphics",
    title: "Wall Graphics",
    description:
      "Large-scale custom vinyl murals, brand storytelling walls, and architectural wraps for offices and retail spaces.",
    image: "/images/branding/wall-graphics/wall-graphic-01.jpg",
  },
  {
    number: "03",
    slug: "wallpapers",
    title: "Wallpapers",
    description:
      "Textured architectural wallcoverings and bespoke feature finishes crafted for residential and commercial interiors.",
    image: "/images/branding/branding-11-architectural-pattern-wallpaper.webp",
  },
  {
    number: "04",
    slug: "internal-signages",
    title: "Internal Signages",
    description:
      "Reception logo walls, directional wayfinding systems, and room-identification plaques with crisp material detailing.",
    image: "/images/branding/branding-01-honeywell-acrylic-3d-signage.webp",
  },
  {
    number: "05",
    slug: "external-signages",
    title: "External Signages",
    description:
      "Illuminated facade letters, totem pylons, and weather-resistant exterior branding built for high visibility.",
    image: "/images/branding/branding-18-kotak-springml-facade-signage.webp",
  },
];

export default function BrandingServicePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "Architectural Branding & Signage",
        serviceType: "Environmental Branding & Signage",
        description:
          "Glass films, wall graphics, wallpapers, internal wayfinding, and external building signage for commercial and residential spaces.",
        provider: {
          "@type": "GeneralContractor",
          name: "Vcube Infra Projects",
          url: "https://www.vcubeinfraprojects.com",
        },
        areaServed: "Hyderabad, Telangana, India",
        url: "https://www.vcubeinfraprojects.com/services/branding",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.vcubeinfraprojects.com/" },
          { "@type": "ListItem", position: 2, name: "Branding", item: "https://www.vcubeinfraprojects.com/services/branding" },
        ],
      },
    ],
  };

  const firstRow = BRANDING_CATEGORIES.slice(0, 3);
  const secondRow = BRANDING_CATEGORIES.slice(3, 5);

  const renderCard = (item: (typeof BRANDING_CATEGORIES)[number]) => (
    <Link
      key={item.slug}
      href={`/services/branding/${item.slug}`}
      className="group flex flex-col justify-between rounded-xl border border-[#C5A253]/25 bg-white overflow-hidden shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A253]/60 hover:shadow-lg"
    >
      <div>
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FAF9F6]">
          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
            className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
            aria-hidden="true"
          />
          <div className="absolute inset-x-0 bottom-0 p-5">
            <span className="text-[11px] font-mono tracking-[0.22em] text-[#D6BC83] block mb-1">
              {item.number}
            </span>
            <h2 className="font-serif text-2xl font-semibold text-white leading-tight">
              {item.title}
            </h2>
          </div>
        </div>

        <div className="p-6">
          <p className="text-sm text-[#555555] leading-relaxed">
            {item.description}
          </p>
        </div>
      </div>

      <div className="px-6 pb-6">
        <div className="h-px w-full bg-[#C5A253]/30 mb-4" />
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#A48337] group-hover:text-[#252525] transition-colors">
          <span>EXPLORE SERVICE</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );

  return (
    <div className="w-full pt-28 pb-24 bg-[#FAF9F6] text-[#252525] min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            href="/#services"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#666666] hover:text-[#A48337] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Services</span>
          </Link>
        </div>

        {/* Section Heading */}
        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-3 mb-3">
            <span className="h-px w-6 bg-[#C5A253]" />
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A48337]">
              OUR BRANDING SOLUTIONS
            </span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#252525] leading-[1.1]">
            Transforming Spaces Through Branding.
          </h1>
          <p className="mt-4 text-base text-[#555555] leading-relaxed max-w-2xl">
            From elegant interior finishes to impactful exterior signage, we deliver branding solutions that bring spaces and businesses to life.
          </p>
        </div>

        {/* Desktop: 3 + 2 Centered Grid | Tablet: 2 cols | Mobile: 1 col */}
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {firstRow.map(renderCard)}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:max-w-[66.666%] lg:mx-auto">
            {secondRow.map(renderCard)}
          </div>
        </div>
      </div>
    </div>
  );
}
