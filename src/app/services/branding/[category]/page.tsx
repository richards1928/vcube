import React from "react";
import { notFound } from "next/navigation";
import { BRANDING_GALLERY, type BrandingCategorySlug } from "@/data/brandingGallery";
import { BrandingCategoryGalleryView } from "@/components/branding/BrandingCategoryGalleryView";

const CATEGORY_MAP: Record<
  string,
  {
    categorySlug: Exclude<BrandingCategorySlug, "all">;
    eyebrow: string;
    title: string;
    description: string;
  }
> = {
  "glass-films": {
    categorySlug: "glazing",
    eyebrow: "GLASS FILMS & PRIVACY SOLUTIONS",
    title: "Redefining Spaces Through Glass.",
    description:
      "Explore our glass film installations, combining privacy, aesthetics, and functionality to transform modern workspaces and interiors.",
  },
  "wall-graphics": {
    categorySlug: "murals",
    eyebrow: "WALL GRAPHICS & MURALS",
    title: "Bringing Walls to Life.",
    description:
      "Large-scale custom vinyl murals, corporate brand walls, and architectural wraps engineered for lasting visual impact.",
  },
  wallpapers: {
    categorySlug: "wallpapers",
    eyebrow: "ARCHITECTURAL WALLPAPERS",
    title: "Redefining Interiors Through Texture.",
    description:
      "Discover our collection of premium wallpaper installations, bringing texture, character, and elegance to residential and commercial interiors.",
  },
  "internal-signages": {
    categorySlug: "internal-signage",
    eyebrow: "INTERNAL SIGNAGE SOLUTIONS",
    title: "Guiding Spaces with Purpose.",
    description:
      "From reception branding to intuitive wayfinding systems, our internal signage brings clarity and sophistication to every interior.",
  },
  "external-signages": {
    categorySlug: "external-signage",
    eyebrow: "EXTERNAL SIGNAGE SOLUTIONS",
    title: "Making Every Exterior Stand Out.",
    description:
      "From impactful building facades to outdoor signage, we create exterior branding solutions that make businesses visible and memorable.",
  },
};

export function generateStaticParams() {
  return Object.keys(CATEGORY_MAP).map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const config = CATEGORY_MAP[category];
  if (!config) return {};
  return {
    title: config.title,
    description: config.description,
    alternates: {
      canonical: `/services/branding/${category}`,
    },
  };
}

export default async function BrandingCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const config = CATEGORY_MAP[category];
  if (!config) {
    notFound();
  }

  const photos = BRANDING_GALLERY.filter(
    (item) => item.categorySlug === config.categorySlug
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://www.vcubeinfraprojects.com/" },
              { "@type": "ListItem", position: 2, name: "Branding", item: "https://www.vcubeinfraprojects.com/services/branding" },
              { "@type": "ListItem", position: 3, name: config.title, item: `https://www.vcubeinfraprojects.com/services/branding/${category}` },
            ],
          }),
        }}
      />
      <BrandingCategoryGalleryView
        slug={category}
        eyebrow={config.eyebrow}
        title={config.title}
        description={config.description}
        photos={photos}
      />
    </>
  );
}
