// Authentic Verified Branding Projects Archive
// Directly sourced from real VCube Infra Projects on-site installations

export type BrandingCategorySlug =
  | "all"
  | "glazing"
  | "murals"
  | "wallpapers"
  | "internal-signage"
  | "external-signage"
  | "commercial"
  | "tensile";

export interface BrandingPhotoItem {
  id: string;
  title: string;
  category: string;
  categorySlug: Exclude<BrandingCategorySlug, "all">;
  tag: string;
  clientContext: string;
  description: string;
  src: string;
  width: number;
  height: number;
  aspectRatio: number;
  orientation: "landscape" | "portrait" | "square";
  featured: boolean;
  imagePosition?: string;
  colSpan?: 1 | 2;
  rowSpan?: 1 | 2;
}

export interface BrandingCategoryMeta {
  id: BrandingCategorySlug;
  number: string;
  label: string;
  shortLabel: string;
  count: number;
  headline: string;
  editorial: string;
}

export const BRANDING_GALLERY: BrandingPhotoItem[] = [
  // 1. Kotak & SpringML High-Rise Curtain Wall Signage (External Signage)
  // External Signages — 15 Original Client Installations
  {
    id: "ext-signage-01",
    title: "Multi-Tenant High-Rise Curtain-Wall Signage",
    category: "External Signages",
    categorySlug: "external-signage",
    tag: "HIGH-RISE GLASS FACADE SIGNAGE",
    clientContext: "Commercial IT Tower (OPPO, Kotak & egen)",
    description:
      "Multi-floor architectural 3D corporate emblems and channel lettering anchored across a high-rise glass curtain wall engineered for wind-load endurance.",
    src: "/images/branding/ext-signage-01-oppo-kotak-egen-tower.webp",
    width: 576,
    height: 1024,
    aspectRatio: 0.56,
    orientation: "portrait",
    featured: true,
    imagePosition: "object-[center_36%]",
    colSpan: 1,
    rowSpan: 1,
  },
  {
    id: "ext-signage-02",
    title: "Honeywell Illuminated Rooftop Sky Signage",
    category: "External Signages",
    categorySlug: "external-signage",
    tag: "ROOFTOP ILLUMINATED SKY SIGN",
    clientContext: "Honeywell Commercial Tower Facade Crown",
    description:
      "Monumental front-lit LED rooftop channel letters mounted on a heavy-duty structural steel grid crowning a multi-storey corporate campus building at dusk.",
    src: "/images/branding/ext-signage-02-honeywell-rooftop-dusk.webp",
    width: 576,
    height: 1024,
    aspectRatio: 0.56,
    orientation: "portrait",
    featured: true,
    imagePosition: "object-[center_28%]",
    colSpan: 1,
    rowSpan: 1,
  },
  {
    id: "ext-signage-03",
    title: "The Grace Steel-Truss Rooftop Architectural Sign",
    category: "External Signages",
    categorySlug: "external-signage",
    tag: "STRUCTURAL ROOFTOP TRUSS SIGNAGE",
    clientContext: "The Grace Commercial Building Rooftop",
    description:
      "Bespoke brushed-gold dimensional rooftop lettering suspended within a custom-fabricated open structural steel truss framework for long-distance skyline visibility.",
    src: "/images/branding/ext-signage-03-the-grace-truss-sign.webp",
    width: 1024,
    height: 711,
    aspectRatio: 1.44,
    orientation: "landscape",
    featured: true,
    imagePosition: "object-center",
    colSpan: 2,
    rowSpan: 1,
  },
  {
    id: "ext-signage-04",
    title: "Brigade Citadel Architectural Exit Monument Pylon",
    category: "External Signages",
    categorySlug: "external-signage",
    tag: "EXTERIOR MONUMENT PYLON TOTEM",
    clientContext: "Brigade Citadel Residential Community Campus",
    description:
      "Freestanding powder-coated bronze metal monument pylon with raised dimensional corporate emblem, clean exit direction arrow, and laser-cut botanical motif.",
    src: "/images/branding/ext-signage-04-brigade-citadel-exit-pylon.webp",
    width: 577,
    height: 1024,
    aspectRatio: 0.56,
    orientation: "portrait",
    featured: true,
    imagePosition: "object-[center_35%]",
    colSpan: 1,
    rowSpan: 1,
  },
  {
    id: "ext-signage-05",
    title: "HealthSy Pharmacy+ 3D Storefront Fascia & Glazing",
    category: "External Signages",
    categorySlug: "external-signage",
    tag: "RETAIL STOREFRONT FACADE BRANDING",
    clientContext: "HealthSy Pharmacy+ Commercial Retail Outlet",
    description:
      "Complete retail storefront exterior combining 3D illuminated acrylic channel lettering on crisp white ACP cladding with vibrant full-height entrance branding.",
    src: "/images/branding/ext-signage-05-healthsy-daylight-storefront.webp",
    width: 804,
    height: 1024,
    aspectRatio: 0.79,
    orientation: "portrait",
    featured: true,
    imagePosition: "object-[center_24%]",
    colSpan: 1,
    rowSpan: 1,
  },
  {
    id: "ext-signage-06",
    title: "Nuvama Private & Kolors Louvered Facade Signages",
    category: "External Signages",
    categorySlug: "external-signage",
    tag: "MULTI-BRAND GLASS FACADE SIGNAGE",
    clientContext: "Commercial Glazed Elevation (Nuvama Private & Kolors)",
    description:
      "Dual-language English and Telugu illuminated corporate sign boards paired with custom-slatted matte aluminum fascia frames anchored cleanly on a commercial glass elevation.",
    src: "/images/branding/ext-signage-06-nuvama-kolors-facade.webp",
    width: 1024,
    height: 768,
    aspectRatio: 1.33,
    orientation: "landscape",
    featured: true,
    imagePosition: "object-[center_58%]",
    colSpan: 1,
    rowSpan: 1,
  },
  {
    id: "ext-signage-07",
    title: "High-Altitude Rope-Access Kotak Facade Installation",
    category: "External Signages",
    categorySlug: "external-signage",
    tag: "ROPE-ACCESS CURTAIN WALL EXECUTION",
    clientContext: "Kotak High-Rise Glass Curtain-Wall Rigging",
    description:
      "Certified industrial rope-access specialists precision-mounting oversized 3D illuminated Kotak emblem and letterforms directly onto a high-rise glass facade.",
    src: "/images/branding/ext-signage-07-kotak-rope-access-install.webp",
    width: 768,
    height: 1024,
    aspectRatio: 0.75,
    orientation: "portrait",
    featured: true,
    imagePosition: "object-[center_54%]",
    colSpan: 1,
    rowSpan: 1,
  },
  {
    id: "ext-signage-08",
    title: "Paradise Stile Studio Dual-Language Showroom Facade",
    category: "External Signages",
    categorySlug: "external-signage",
    tag: "DUAL-LANGUAGE 3D SHOWROOM FACADE",
    clientContext: "Paradise Stile Studio Showroom (HITEC City, Hyderabad)",
    description:
      "Architectural satin-bronze ACP showroom entrance wall fitted with raised 3D white acrylic lettering in English and Telugu scripts and precision-cut brand icons.",
    src: "/images/branding/ext-signage-08-paradise-dual-language-facade.webp",
    width: 768,
    height: 1024,
    aspectRatio: 0.75,
    orientation: "portrait",
    featured: true,
    imagePosition: "object-[center_40%]",
    colSpan: 1,
    rowSpan: 1,
  },

  // Internal Signages — 14 Unique Client Installations (Deduplicated from 15 uploads)
  {
    id: "int-signage-01",
    title: "ICICI Bank Illuminated Reception Feature Wall",
    category: "Internal Signages",
    categorySlug: "internal-signage",
    tag: "RECEPTION BACKLIT BRANDING WALL",
    clientContext: "ICICI Bank Corporate Branch Reception",
    description:
      "Full-width gloss orange backlit reception feature wall with raised white 3D acrylic logo and letterforms framed by vertical wood slats and ceiling timber baffles.",
    src: "/images/branding/int-signage-01-icici-bank-reception-wall.webp",
    width: 1024,
    height: 575,
    aspectRatio: 1.78,
    orientation: "landscape",
    featured: true,
    imagePosition: "object-center",
    colSpan: 2,
    rowSpan: 1,
  },
  {
    id: "int-signage-02",
    title: "Nuvama Private Recessed Halo-Lit Lobby Sign",
    category: "Internal Signages",
    categorySlug: "internal-signage",
    tag: "RECESSED ILLUMINATED LOBBY SIGNAGE",
    clientContext: "Nuvama Private Executive Entrance Lobby",
    description:
      "Perimeter-illuminated recessed white lightbox housing raised dual-tone Nuvama Private dimensional lettering inset into warm gold fluted architectural wall cladding.",
    src: "/images/branding/int-signage-02-nuvama-fluted-gold-sign.webp",
    width: 1024,
    height: 575,
    aspectRatio: 1.78,
    orientation: "landscape",
    featured: true,
    imagePosition: "object-center",
    colSpan: 2,
    rowSpan: 1,
  },
  {
    id: "int-signage-03",
    title: "Kotak Private Banking Brushed-Gold 3D Signage",
    category: "Internal Signages",
    categorySlug: "internal-signage",
    tag: "METALLIC 3D RECEPTION LETTERING",
    clientContext: "Kotak Private Banking Client Suite Wall",
    description:
      "Precision laser-cut brushed champagne-gold metallic 3D emblem and dimensional lettering mounted cleanly onto an architectural reception feature wall.",
    src: "/images/branding/int-signage-03-kotak-private-banking-gold.webp",
    width: 1024,
    height: 472,
    aspectRatio: 2.17,
    orientation: "landscape",
    featured: true,
    imagePosition: "object-[center_36%]",
    colSpan: 2,
    rowSpan: 1,
  },
  {
    id: "int-signage-04",
    title: "Honeywell 3D Wall Lettering & Branded Podium",
    category: "Internal Signages",
    categorySlug: "internal-signage",
    tag: "DIMENSIONAL WALL & PODIUM BRANDING",
    clientContext: "Honeywell Auditorium & Executive Presentation Area",
    description:
      "Raised crimson 3D acrylic wall lettering paired with a custom-fabricated glossy red presenter podium featuring crisp 3D white dimensional corporate typography.",
    src: "/images/branding/int-signage-04-honeywell-wall-and-podium.webp",
    width: 575,
    height: 1024,
    aspectRatio: 0.56,
    orientation: "portrait",
    featured: true,
    imagePosition: "object-[center_32%]",
    colSpan: 1,
    rowSpan: 1,
  },
  {
    id: "int-signage-05",
    title: "Backlit Retail Category Header Lightboxes",
    category: "Internal Signages",
    categorySlug: "internal-signage",
    tag: "ILLUMINATED RETAIL DISPLAY HEADERS",
    clientContext: "Modern Pharmacy Skincare Showcase Wall",
    description:
      "Modular row of evenly diffused LED backlit brand header panels crowning arched illuminated glass shelving bays for high-clarity retail category navigation.",
    src: "/images/branding/int-signage-05-pharmacy-backlit-lightboxes.webp",
    width: 1024,
    height: 576,
    aspectRatio: 1.78,
    orientation: "landscape",
    featured: true,
    imagePosition: "object-[center_42%]",
    colSpan: 1,
    rowSpan: 1,
  },
  {
    id: "int-signage-06",
    title: "Suspended Fire Exit Safety Wayfinding Plaque",
    category: "Internal Signages",
    categorySlug: "internal-signage",
    tag: "CEILING-SUSPENDED SAFETY SIGNAGE",
    clientContext: "Corporate Floor Emergency Egress Doorway",
    description:
      "High-contrast matte green acrylic Fire Exit signboard suspended cleanly on tensioned stainless steel wire cables above a frameless glass office egress door.",
    src: "/images/branding/int-signage-06-suspended-fire-exit-sign.webp",
    width: 768,
    height: 1024,
    aspectRatio: 0.75,
    orientation: "portrait",
    featured: false,
    imagePosition: "object-[center_36%]",
    colSpan: 1,
    rowSpan: 1,
  },
  {
    id: "int-signage-07",
    title: "One Zensar Corporate Cabinet Branding & Plaque",
    category: "Internal Signages",
    categorySlug: "internal-signage",
    tag: "WORKPLACE CULTURE & SAFETY SIGNAGE",
    clientContext: "Zensar Office Corridor Utility Enclosure",
    description:
      "Multi-panel flush vinyl corporate culture graphic spanning four utility cabinet doors paired with a wall-mounted acrylic fire extinguisher identification marker.",
    src: "/images/branding/int-signage-07-zensar-cabinet-branding.webp",
    width: 770,
    height: 1024,
    aspectRatio: 0.75,
    orientation: "portrait",
    featured: false,
    imagePosition: "object-[center_44%]",
    colSpan: 1,
    rowSpan: 1,
  },

  // 3. Plymouth / Dumbo Line-Art Architectural Mural (Wall Graphics)
  {
    id: "branding-12",
    title: "Corporate Collaborative Office Architectural Mural",
    category: "Wall Graphics",
    categorySlug: "murals",
    tag: "CUSTOM ARCHITECTURAL WALL MURAL",
    clientContext: "Modern Tech Workplace Collaborative Lounge",
    description:
      "Striking black, white, and red urban line-art illustration mural featuring architectural cityscapes, suspension bridges, and industrial landmarks integrated with timber ceiling pergolas.",
    src: "/images/branding/branding-12-plymouth-dumbo-office-wall-mural.webp",
    width: 1024,
    height: 770,
    aspectRatio: 1.33,
    orientation: "landscape",
    featured: true,
    colSpan: 1,
    rowSpan: 1,
  },

  {
    id: "int-signage-08",
    title: "Suspended Acrylic Entry Wayfinding & Push Marker",
    category: "Internal Signages",
    categorySlug: "internal-signage",
    tag: "INTERIOR WAYFINDING & DOOR MARKERS",
    clientContext: "Corporate Workspace Glass Entry Corridor",
    description:
      "Overhead cable-suspended translucent white acrylic Entry directional sign paired with a crisp red Push glass-door decal across frosted horizontal striping.",
    src: "/images/branding/int-signage-08-suspended-entry-wayfinding.webp",
    width: 768,
    height: 1024,
    aspectRatio: 0.75,
    orientation: "portrait",
    featured: true,
    imagePosition: "object-[center_38%]",
    colSpan: 1,
    rowSpan: 1,
  },
  {
    id: "int-signage-09",
    title: "Server Room 3D Raised Acrylic & Security Plaques",
    category: "Internal Signages",
    categorySlug: "internal-signage",
    tag: "ROOM IDENTIFICATION & ACCESS PLAQUES",
    clientContext: "Enterprise IT Server Room Timber Door",
    description:
      "Dual-tier room identification assembly combining raised blue 3D acrylic Server Room lettering on white acrylic with a high-visibility crimson restricted-access plaque.",
    src: "/images/branding/int-signage-09-server-room-door-plaques.webp",
    width: 768,
    height: 1024,
    aspectRatio: 0.75,
    orientation: "portrait",
    featured: true,
    imagePosition: "object-[center_40%]",
    colSpan: 1,
    rowSpan: 1,
  },

  // 6. Tropical Foliage Cafeteria Booth Mural (Wall Graphics)
  {
    id: "branding-20",
    title: "Tropical Foliage Cafeteria Booth Wall Mural",
    category: "Wall Graphics",
    categorySlug: "murals",
    tag: "BIOPHILIC BOOTH WALL GRAPHICS",
    clientContext: "Corporate Cafeteria Dining Alcove",
    description:
      "Large-scale tropical monstera leaf and palm botanical wall covering recessed behind plush banquet booth seating and modern conference dining tables.",
    src: "/images/branding/branding-20-tropical-foliage-cafeteria-mural.webp",
    width: 1024,
    height: 995,
    aspectRatio: 1.03,
    orientation: "square",
    featured: true,
    colSpan: 1,
    rowSpan: 1,
  },

  // 7. Corner Meeting Room Chevron Privacy Glass Film (Client Glass Films #1)
  {
    id: "glass-film-01",
    title: "Chevron Geometric Meeting Room Glass Partition",
    category: "Glass Films",
    categorySlug: "glazing",
    tag: "ARCHITECTURAL PRIVACY GLAZING",
    clientContext: "Corporate Conference Room & Corridor Enclosure",
    description:
      "Precision plotter-cut frosted glass privacy film featuring interlocking diagonal chevron linework across full-height black-framed corner meeting room glazing.",
    src: "/images/branding/glass-film-01-chevron-meeting-room.webp",
    width: 1024,
    height: 770,
    aspectRatio: 1.33,
    orientation: "landscape",
    featured: true,
    imagePosition: "object-center",
    colSpan: 2,
    rowSpan: 1,
  },

  // External Signages — Additional 7 Original Client Installations (Total: 15)
  {
    id: "ext-signage-09",
    title: "Honeywell Illuminated Red LED Channel Letters",
    category: "External Signages",
    categorySlug: "external-signage",
    tag: "HIGH-BRIGHTNESS NIGHT LED SIGNAGE",
    clientContext: "Honeywell Rooftop Illumination Testing",
    description:
      "High-luminance IP67 waterproof red acrylic LED channel letters undergoing night-time illumination verification on structural scaffolding prior to handover.",
    src: "/images/branding/ext-signage-09-honeywell-night-led.webp",
    width: 1024,
    height: 576,
    aspectRatio: 1.78,
    orientation: "landscape",
    featured: true,
    imagePosition: "object-center",
    colSpan: 2,
    rowSpan: 1,
  },
  {
    id: "ext-signage-10",
    title: "Brigade Citadel Amenity Directional Pylon",
    category: "External Signages",
    categorySlug: "external-signage",
    tag: "CAMPUS WAYFINDING TOTEM",
    clientContext: "Brigade Citadel Landscape Amenity Zone",
    description:
      "Weather-resistant architectural directional totem guiding residents to the Children's Play Area, Informal Seating Plaza, and Skating Rink with clean metallic typography.",
    src: "/images/branding/ext-signage-10-brigade-citadel-play-pylon.webp",
    width: 577,
    height: 1024,
    aspectRatio: 0.56,
    orientation: "portrait",
    featured: false,
    imagePosition: "object-[center_36%]",
    colSpan: 1,
    rowSpan: 1,
  },
  {
    id: "ext-signage-11",
    title: "Nuvama Exterior Concrete Band Fascia Signage",
    category: "External Signages",
    categorySlug: "external-signage",
    tag: "EXTERIOR CORPORATE FASCIA SIGN",
    clientContext: "Nuvama Commercial Building Elevation",
    description:
      "Crisp white backing panel with raised charcoal and coral 3D dimensional corporate lettering anchored flush to an exposed architectural concrete spandrel band.",
    src: "/images/branding/ext-signage-11-nuvama-concrete-fascia.webp",
    width: 768,
    height: 1024,
    aspectRatio: 0.75,
    orientation: "portrait",
    featured: true,
    imagePosition: "object-[center_36%]",
    colSpan: 1,
    rowSpan: 1,
  },
  {
    id: "ext-signage-12",
    title: "HealthSy Pharmacy+ Dual-Language Night LED Sign",
    category: "External Signages",
    categorySlug: "external-signage",
    tag: "ILLUMINATED RETAIL NIGHT SIGNAGE",
    clientContext: "HealthSy Pharmacy+ Banjara Hills Storefront",
    description:
      "Vibrant front-lit magenta LED 3D signage combining crisp Telugu and English typography with an illuminated brand icon for maximum night-time street visibility.",
    src: "/images/branding/ext-signage-12-healthsy-night-led.webp",
    width: 1024,
    height: 460,
    aspectRatio: 2.23,
    orientation: "landscape",
    featured: false,
    imagePosition: "object-[center_32%]",
    colSpan: 1,
    rowSpan: 1,
  },
  {
    id: "ext-signage-13",
    title: "Kotak 3D Illuminated Emblem Rooftop Assembly",
    category: "External Signages",
    categorySlug: "external-signage",
    tag: "ON-SITE SIGNAGE FABRICATION & RIGGING",
    clientContext: "Kotak High-Rise Signage Staging Terrace",
    description:
      "On-site structural steel sub-frame assembly and electrical wiring of oversized Kotak 3D illuminated acrylic logo emblem and crimson channel letters before facade hoisting.",
    src: "/images/branding/ext-signage-13-kotak-rooftop-assembly.webp",
    width: 768,
    height: 1024,
    aspectRatio: 0.75,
    orientation: "portrait",
    featured: false,
    imagePosition: "object-[center_58%]",
    colSpan: 1,
    rowSpan: 1,
  },
  {
    id: "ext-signage-14",
    title: "Brigade Citadel Amphitheater & Lawn Directory Totem",
    category: "External Signages",
    categorySlug: "external-signage",
    tag: "LANDSCAPE WAYFINDING PYLON",
    clientContext: "Brigade Citadel Courtyard & Amphitheater Walk",
    description:
      "Base-bolted architectural outdoor directory pylon with custom raised logo, directional arrows to the Flea Market, Amphitheater, and Multipurpose Lawn, and signature tree graphic.",
    src: "/images/branding/ext-signage-14-brigade-citadel-lawn-pylon.webp",
    width: 577,
    height: 1024,
    aspectRatio: 0.56,
    orientation: "portrait",
    featured: false,
    imagePosition: "object-[center_36%]",
    colSpan: 1,
    rowSpan: 1,
  },
  {
    id: "ext-signage-15",
    title: "Basement Parking Overhead Directional Wayfinding",
    category: "External Signages",
    categorySlug: "external-signage",
    tag: "PARKING & VEHICULAR WAYFINDING",
    clientContext: "Multi-Tower Basement Parking (Desmond & Elgin Blocks)",
    description:
      "Ceiling-suspended high-visibility pastel green reflective directional wayfinding and traffic-control signboards guiding drivers to Desmond and Elgin tower lift lobbies.",
    src: "/images/branding/ext-signage-15-parking-overhead-wayfinding.webp",
    width: 768,
    height: 1024,
    aspectRatio: 0.75,
    orientation: "portrait",
    featured: false,
    imagePosition: "object-[center_38%]",
    colSpan: 1,
    rowSpan: 1,
  },

  // 9. Tensile Membrane Parking Canopy Structure (Tensile)
  {
    id: "branding-05",
    title: "Architectural Tensile Fabric Parking Canopy",
    category: "Tensile Canopies",
    categorySlug: "tensile",
    tag: "TENSILE MEMBRANE PARKING STRUCTURE",
    clientContext: "Commercial Parking Facility Canopy",
    description:
      "Heavy-duty curved steel arch framework with high-tensile waterproof architectural membrane roofing covering a multi-bay commercial parking lot.",
    src: "/images/branding/branding-05-tensile-membrane-parking-canopy.webp",
    width: 1024,
    height: 768,
    aspectRatio: 1.33,
    orientation: "landscape",
    featured: true,
    colSpan: 1,
    rowSpan: 1,
  },

  {
    id: "int-signage-10",
    title: "HealthSy Pharmacy+ Indoor Illuminated LED Totem",
    category: "Internal Signages",
    categorySlug: "internal-signage",
    tag: "FREESTANDING INDOOR LED STANDEE",
    clientContext: "HealthSy Pharmacy+ Entrance Lobby",
    description:
      "Custom curved-corner double-sided LED illuminated freestanding indoor standee displaying promotional service messaging and scannable WhatsApp QR ordering.",
    src: "/images/branding/int-signage-10-healthsy-indoor-led-standee.webp",
    width: 576,
    height: 1024,
    aspectRatio: 0.56,
    orientation: "portrait",
    featured: false,
    imagePosition: "object-[center_40%]",
    colSpan: 1,
    rowSpan: 1,
  },
  {
    id: "int-signage-11",
    title: "Zensar Framed Culture Plaque on Frosted Glass",
    category: "Internal Signages",
    categorySlug: "internal-signage",
    tag: "GLASS-MOUNTED BRAND DISPLAY PANEL",
    clientContext: "Zensar Workplace Partition Wall",
    description:
      "High-definition matte laminated brand narrative panel precision-mounted onto a custom blue-square pixel-fade frosted architectural glass partition.",
    src: "/images/branding/int-signage-11-zensar-glass-culture-plaque.webp",
    width: 768,
    height: 1024,
    aspectRatio: 0.75,
    orientation: "portrait",
    featured: false,
    imagePosition: "object-[center_42%]",
    colSpan: 1,
    rowSpan: 1,
  },

  // 12. Botanical Geometric Frosted Partition Film (Client Glass Films #2)
  {
    id: "glass-film-02",
    title: "Custom Printed Botanical Geometric Frosted Film",
    category: "Glass Films",
    categorySlug: "glazing",
    tag: "DECORATIVE FROSTED GLASS FILM",
    clientContext: "Contemporary Office Suite Glass Partition",
    description:
      "Full-panel matte frosted privacy film accented with custom navy and warm-ochre mid-century geometric motifs seamlessly fitted beside a black-framed office entry door.",
    src: "/images/branding/glass-film-02-botanical-geometric-partition.webp",
    width: 1024,
    height: 770,
    aspectRatio: 1.33,
    orientation: "landscape",
    featured: true,
    imagePosition: "object-[center_38%]",
    colSpan: 2,
    rowSpan: 1,
  },

  // 13. Zigzag Architectural Frosted Privacy Band (Client Glass Films #3)
  {
    id: "glass-film-03",
    title: "Angular Zigzag Contrast Frosted Privacy Band",
    category: "Glass Films",
    categorySlug: "glazing",
    tag: "CUSTOM CUT PRIVACY BANDING",
    clientContext: "Executive Cabin Glass Partition Wall",
    description:
      "High-contrast matte white and charcoal angular sawtooth privacy band precision-applied across seamless frameless office glass partitions for eye-level discretion.",
    src: "/images/branding/glass-film-03-zigzag-frosted-band.webp",
    width: 1024,
    height: 465,
    aspectRatio: 2.2,
    orientation: "landscape",
    featured: true,
    imagePosition: "object-center",
    colSpan: 1,
    rowSpan: 1,
  },

  // 14. Bank of Baroda ATM Wall Wrap (Commercial)
  {
    id: "branding-09",
    title: "Financial ATM Kiosk Environmental Wall Wrap",
    category: "Commercial Graphics",
    categorySlug: "commercial",
    tag: "ATM KIOSK ENVIRONMENTAL WRAP",
    clientContext: "Bank of Baroda 24/7 ATM Facility",
    description:
      "Complete interior architectural wall vinyl wrap featuring hexagonal geometric brand motifs, service directories, and branded cash dispenser surrounds.",
    src: "/images/branding/branding-09-bank-of-baroda-atm-wall-wrap.webp",
    width: 1024,
    height: 526,
    aspectRatio: 1.95,
    orientation: "landscape",
    featured: true,
    colSpan: 1,
    rowSpan: 1,
  },

  // 15. DBS ATM Kiosk Wrap (Commercial)
  {
    id: "branding-17",
    title: "DBS Multi-Function ATM Kiosk Vinyl Enclosure",
    category: "Commercial Graphics",
    categorySlug: "commercial",
    tag: "BANKING KIOSK VINYL WRAP",
    clientContext: "DBS Self-Service Banking Terminal",
    description:
      "Custom red and black high-durability vinyl machine wrap with precision laser-cut openings, branded stippled line patterns, and spark logo graphics on ATM chassis.",
    src: "/images/branding/branding-17-dbs-kiosk-vinyl-wrap.webp",
    width: 575,
    height: 1024,
    aspectRatio: 0.56,
    orientation: "portrait",
    featured: false,
    colSpan: 1,
    rowSpan: 1,
  },

  // 16. Lotus Watercolor Wall Mural (Wall Graphics)
  {
    id: "branding-19",
    title: "Vibrant Watercolor Lotus Architectural Wall Mural",
    category: "Wall Graphics",
    categorySlug: "murals",
    tag: "OFFICE ACCENT WALL MURAL",
    clientContext: "Corporate Corridor & Breakout Lounge Feature Wall",
    description:
      "Full-height panoramic watercolor floral mural featuring translucent layered petals in crimson, amber, and sky-blue with precision aluminum edge framing.",
    src: "/images/branding/branding-19-lotus-watercolor-office-mural.webp",
    width: 466,
    height: 1024,
    aspectRatio: 0.46,
    orientation: "portrait",
    featured: false,
    colSpan: 1,
    rowSpan: 2,
  },

  // 17. Botanical Dining Hall Wall Mural (Wall Graphics)
  {
    id: "branding-13",
    title: "Expansive Botanical Corporate Dining Hall Mural",
    category: "Wall Graphics",
    categorySlug: "murals",
    tag: "PANORAMIC BOTANICAL WALL COVERING",
    clientContext: "Enterprise Cafeteria & Conference Dining Hall",
    description:
      "Full-wall tropical foliage and bird of paradise botanical mural creating a refreshing, nature-infused biophilic ambiance in corporate dining spaces.",
    src: "/images/branding/branding-13-botanical-dining-hall-mural.webp",
    width: 1024,
    height: 770,
    aspectRatio: 1.33,
    orientation: "landscape",
    featured: true,
    colSpan: 1,
    rowSpan: 1,
  },

  // 18. Celestial & Arc Decorative Frosted Glass Film (Client Glass Films #4)
  {
    id: "glass-film-04",
    title: "Decorative Arc & Geometric Accent Privacy Glazing",
    category: "Glass Films",
    categorySlug: "glazing",
    tag: "DESIGNER OFFICE GLASS GRAPHICS",
    clientContext: "Commercial Workspace Glass Cabin Frontage",
    description:
      "Satin-finish frosted glass film layered with bespoke navy and soft-gold geometric star and crescent elements balancing visual privacy with open daylight flow.",
    src: "/images/branding/glass-film-04-celestial-arc-privacy-film.webp",
    width: 1024,
    height: 770,
    aspectRatio: 1.33,
    orientation: "landscape",
    featured: true,
    imagePosition: "object-[center_45%]",
    colSpan: 1,
    rowSpan: 1,
  },

  {
    id: "int-signage-12",
    title: "Joytips Nail Studio Matte-Black & Blush Signboard",
    category: "Internal Signages",
    categorySlug: "internal-signage",
    tag: "BOUTIQUE STUDIO IDENTITY BOARD",
    clientContext: "Joytips Nail Studio (Sanjeev Reddy Nagar, Hyderabad)",
    description:
      "Clean aluminum-framed matte-black and blush-beige studio brand signboard featuring crisp serif typography, service icons, and contact directory details.",
    src: "/images/branding/int-signage-12-joytips-studio-signboard.webp",
    width: 576,
    height: 1024,
    aspectRatio: 0.56,
    orientation: "portrait",
    featured: false,
    imagePosition: "object-[center_48%]",
    colSpan: 1,
    rowSpan: 1,
  },

  // 20. Bespoke Kolam Geometric Conference Suite Wallpaper (Client Wallpapers #1)
  {
    id: "wallpaper-01",
    title: "Bespoke Geometric Kolam Conference Suite Wallpaper",
    category: "Wallpapers",
    categorySlug: "wallpapers",
    tag: "CUSTOM ARCHITECTURAL WALLCOVERING",
    clientContext: "Executive Conference Suite & Timber-Ceiling Lounge",
    description:
      "Full-span custom printed matte architectural wallcovering featuring traditional Indian kolam knotwork flanking frosted conference glazing under slatted timber ceilings.",
    src: "/images/branding/wallpaper-01-kolam-conference-suite.webp",
    width: 1024,
    height: 768,
    aspectRatio: 1.33,
    orientation: "landscape",
    featured: true,
    imagePosition: "object-[center_32%]",
    colSpan: 2,
    rowSpan: 1,
  },

  // 20b. Botanical Foliage Architectural Corner Wrap (Client Wallpapers #2)
  {
    id: "wallpaper-02",
    title: "Botanical Palm Leaf Architectural Corner Wrap",
    category: "Wallpapers",
    categorySlug: "wallpapers",
    tag: "CORNER-WRAPPED BOTANICAL WALLPAPER",
    clientContext: "Contemporary Office Pantry & Glass Entry Alcove",
    description:
      "Muted dusty-rose, olive-sage, and plum oversized botanical foliage wallpaper wrapped seamlessly around a structural corner beside a frameless glass door.",
    src: "/images/branding/wallpaper-02-botanical-corner-wrap.webp",
    width: 768,
    height: 1024,
    aspectRatio: 0.75,
    orientation: "portrait",
    featured: true,
    imagePosition: "object-[center_42%]",
    colSpan: 1,
    rowSpan: 1,
  },

  // 20c. Slate-Blue Faceted Geometric Conference Wallpaper (Client Wallpapers #3)
  {
    id: "wallpaper-03",
    title: "Faceted Geometric Slate-Blue Conference Wallpaper",
    category: "Wallpapers",
    categorySlug: "wallpapers",
    tag: "COMMERCIAL FEATURE WALLCOVERING",
    clientContext: "Corporate Training & Seminar Room Feature Wall",
    description:
      "Expansive custom geometric wallpaper combining matte slate-blue, cool grey, and subtle hatched-line triangular facets across a full-length training suite wall.",
    src: "/images/branding/wallpaper-03-geometric-blue-conference.webp",
    width: 1024,
    height: 768,
    aspectRatio: 1.33,
    orientation: "landscape",
    featured: true,
    imagePosition: "object-[center_34%]",
    colSpan: 1,
    rowSpan: 1,
  },

  // 20d. Gold & Ivory Floral Recessed Ceiling Dome Wallpaper (Client Wallpapers #4)
  {
    id: "wallpaper-04",
    title: "Gold & Ivory Floral Recessed Ceiling Dome Wallpaper",
    category: "Wallpapers",
    categorySlug: "wallpapers",
    tag: "BESPOKE CEILING COVE WALLCOVERING",
    clientContext: "Luxury Commercial Showroom Recessed Oval Ceiling",
    description:
      "Custom warm-gold and delicate white botanical vine wallcovering precision-fitted inside a curved recessed gypsum ceiling dome with integrated architectural spotlights.",
    src: "/images/branding/wallpaper-04-gold-floral-ceiling-dome.webp",
    width: 576,
    height: 1024,
    aspectRatio: 0.56,
    orientation: "portrait",
    featured: true,
    imagePosition: "object-[center_26%]",
    colSpan: 1,
    rowSpan: 1,
  },

  // 20e. Terracotta & Ice-Blue Striped Column Wallpaper (Client Wallpapers #5)
  {
    id: "wallpaper-05",
    title: "Terracotta & Ice-Blue Sweeping Stripe Column Wrap",
    category: "Wallpapers",
    categorySlug: "wallpapers",
    tag: "STRUCTURAL COLUMN WALLCOVERING",
    clientContext: "Open-Plan Corporate Office Structural Pillar",
    description:
      "Architectural column clad in custom curved-band graphic wallpaper pairing warm terracotta vertical ribbing with muted ice-blue and soft stone accents.",
    src: "/images/branding/wallpaper-05-terracotta-striped-column.webp",
    width: 768,
    height: 1024,
    aspectRatio: 0.75,
    orientation: "portrait",
    featured: false,
    imagePosition: "object-[center_48%]",
    colSpan: 1,
    rowSpan: 1,
  },

  // 21. Juice King Counter Wrap (Commercial)
  {
    id: "branding-02",
    title: "Commercial Food Court Counter Vinyl Wrap",
    category: "Commercial Graphics",
    categorySlug: "commercial",
    tag: "FOOD COURT COUNTER VINYL WRAP",
    clientContext: "Juice King #foodlife Commercial Kiosk",
    description:
      "High-resolution cast vinyl full-wrap counter graphic featuring dynamic beverage illustrations, brand typography, and protective scuff-resistant lamination.",
    src: "/images/branding/branding-02-juice-king-counter-wrap.webp",
    width: 1024,
    height: 768,
    aspectRatio: 1.33,
    orientation: "landscape",
    featured: false,
    colSpan: 1,
    rowSpan: 1,
  },

  // 22. Cantilever Tensile Entrance Canopy (Tensile)
  {
    id: "branding-06",
    title: "Curved Cantilever Tensile Entrance Canopy",
    category: "Tensile Canopies",
    categorySlug: "tensile",
    tag: "EXTERIOR TENSILE ENTRANCE SHELTER",
    clientContext: "Commercial Compound Entryway Shelter",
    description:
      "Architectural white powder-coated steel tubular cantilever frame engineered with curved tensile shade membrane for pedestrian and transit coverage.",
    src: "/images/branding/branding-06-tensile-entrance-shelter-canopy.webp",
    width: 1024,
    height: 460,
    aspectRatio: 2.23,
    orientation: "landscape",
    featured: false,
    colSpan: 2,
    rowSpan: 1,
  },

  // 23. Tea & Coffee Kiosk Wrap (Commercial)
  {
    id: "branding-03",
    title: "Retail Beverage Kiosk Architectural Wrap",
    category: "Commercial Graphics",
    categorySlug: "commercial",
    tag: "RETAIL KIOSK BRANDING",
    clientContext: "Tea & Coffee Shop Retail Station",
    description:
      "Custom counter fascia vinyl wrapping with vivid menu graphics, dual-tone brand palette, and durable commercial edge banding.",
    src: "/images/branding/branding-03-tea-coffee-kiosk-branding.webp",
    width: 1024,
    height: 768,
    aspectRatio: 1.33,
    orientation: "landscape",
    featured: false,
    colSpan: 1,
    rowSpan: 1,
  },

  // 24. Cafeteria Wall Graphics (Wall Graphics)
  {
    id: "branding-04",
    title: "Large-Format Cafeteria Environmental Wall Graphics",
    category: "Wall Graphics",
    categorySlug: "murals",
    tag: "CAFETERIA ENVIRONMENTAL WALL GRAPHICS",
    clientContext: "Corporate Cafeteria Food Hall",
    description:
      "Multi-bay architectural food court graphic package including panoramic wall menu graphics, service counter wraps, and unified spatial visual hierarchy.",
    src: "/images/branding/branding-04-foodcourt-cafeteria-wall-graphics.webp",
    width: 1024,
    height: 768,
    aspectRatio: 1.33,
    orientation: "landscape",
    featured: false,
    colSpan: 1,
    rowSpan: 1,
  },

  // 25. Bespoke Kolam Wallpaper Architectural Elevation Spec (Client Wallpapers #6)
  {
    id: "wallpaper-06",
    title: "Bespoke Kolam Wallcovering Scale Elevation & Layout",
    category: "Wallpapers",
    categorySlug: "wallpapers",
    tag: "CUSTOM WALLCOVERING SPECIFICATION",
    clientContext: "Pre-Production Dimensional Layout (135\" & 62\" × 105\")",
    description:
      "Exact to-scale architectural print specification mapping custom geometric kolam repeat intervals across dual 105-inch full-height wall elevations prior to on-site installation.",
    src: "/images/branding/wallpaper-06-kolam-elevation-blueprint.webp",
    width: 1024,
    height: 522,
    aspectRatio: 1.96,
    orientation: "landscape",
    featured: false,
    imagePosition: "object-center",
    colSpan: 1,
    rowSpan: 1,
  },

  // 26. Huddle Room Faceted Geometric Frosted Film (Client Glass Films #5)
  {
    id: "glass-film-05",
    title: "Huddle Room Faceted Triangular Frosted Glazing",
    category: "Glass Films",
    categorySlug: "glazing",
    tag: "PLOTTER-CUT ARCHITECTURAL FILM",
    clientContext: "Enterprise Huddle Room 102 Glass Partition & Door",
    description:
      "Architectural faceted triangular clear-reveal lines precision-cut into satin frosted privacy film spanning both the huddle room glass door and adjoining partition bays.",
    src: "/images/branding/glass-film-05-huddle-room-faceted-triangles.webp",
    width: 768,
    height: 1024,
    aspectRatio: 0.75,
    orientation: "portrait",
    featured: true,
    imagePosition: "object-[center_32%]",
    colSpan: 1,
    rowSpan: 1,
  },

  // 27. Horizontal Striped & Micro-Dot Cabin Glass Film (Client Glass Films #6)
  {
    id: "glass-film-06",
    title: "Graduated Horizontal Stripe & Micro-Dot Privacy Film",
    category: "Glass Films",
    categorySlug: "glazing",
    tag: "LINEAR OFFICE PRIVACY FILM",
    clientContext: "Executive Office Cabin Glass Wall & Door",
    description:
      "Clean architectural horizontal frosted striping with precision die-cut micro-dot accents providing rhythmic visual screening across office cabin glazing and sidelight doors.",
    src: "/images/branding/glass-film-06-striped-microdot-cabin-film.webp",
    width: 747,
    height: 1024,
    aspectRatio: 0.73,
    orientation: "portrait",
    featured: false,
    imagePosition: "object-[center_62%]",
    colSpan: 1,
    rowSpan: 1,
  },

  // 28. Brigade Custom Etched Lobby Glass Branding (Client Glass Films #7)
  {
    id: "glass-film-07",
    title: "Custom Frosted Brand Emblem Etching on Lobby Glass",
    category: "Glass Films",
    categorySlug: "glazing",
    tag: "BRANDED FROSTED GLASS ETCHING",
    clientContext: "Commercial Lobby Entrance Glazing (Brigade)",
    description:
      "Precision plotter-cut frosted architectural logo and wordmark applied directly onto full-height lobby glass doors for subtle branded manifestation and safety compliance.",
    src: "/images/branding/glass-film-07-brigade-etched-lobby-door.webp",
    width: 768,
    height: 1024,
    aspectRatio: 0.75,
    orientation: "portrait",
    featured: true,
    imagePosition: "object-[center_52%]",
    colSpan: 1,
    rowSpan: 1,
  },

  // 28. ATM Service Panel (Commercial)
  {
    id: "branding-10",
    title: "ATM Facility Feature Wall Cladding",
    category: "Commercial Graphics",
    categorySlug: "commercial",
    tag: "FINANCIAL KIOSK FEATURE WALL",
    clientContext: "Commercial ATM Kiosk Enclosure",
    description:
      "Seamless vertical graphic wall panel with brand icons, QR verification codes, and multi-tier account feature matrix.",
    src: "/images/branding/branding-10-bank-of-baroda-atm-service-panel.webp",
    width: 432,
    height: 1024,
    aspectRatio: 0.42,
    orientation: "portrait",
    featured: false,
    colSpan: 1,
    rowSpan: 1,
  },

  {
    id: "int-signage-13",
    title: "Zensar Workplace Values & Compliance Wall Suite",
    category: "Internal Signages",
    categorySlug: "internal-signage",
    tag: "CORPORATE POLICY & VALUES BOARDS",
    clientContext: "Zensar Administrative Timber & Pinboard Wall",
    description:
      "Coordinated suite of matte-laminated corporate values, POSH compliance committee notices, and annual workplace calendar mounted cleanly on wood-veneer paneling.",
    src: "/images/branding/int-signage-13-zensar-values-compliance-suite.webp",
    width: 768,
    height: 1024,
    aspectRatio: 0.75,
    orientation: "portrait",
    featured: false,
    imagePosition: "object-[center_36%]",
    colSpan: 1,
    rowSpan: 1,
  },
  {
    id: "int-signage-14",
    title: "One Zensar Corridor Perspective Cabinet Branding",
    category: "Internal Signages",
    categorySlug: "internal-signage",
    tag: "INTERIOR CORRIDOR BRANDING ENCLOSURE",
    clientContext: "Zensar Enterprise Corridor Alcove",
    description:
      "Seamless architectural alignment of multi-door cabinet branding and wall-mounted fire safety plaque integrated neatly into an enterprise office hallway.",
    src: "/images/branding/int-signage-14-zensar-cabinet-angle-view.webp",
    width: 770,
    height: 1024,
    aspectRatio: 0.75,
    orientation: "portrait",
    featured: false,
    imagePosition: "object-[center_44%]",
    colSpan: 1,
    rowSpan: 1,
  },
];

const CATEGORY_DEFINITIONS: Omit<BrandingCategoryMeta, "count">[] = [
  {
    id: "all",
    number: "01",
    label: "All Branding Disciplines",
    shortLabel: "All Works",
    headline: "ARCHITECTURAL PORTFOLIO",
    editorial:
      "Every installation is engineered for structural durability, optical clarity, and cohesive corporate presence across enterprise workspaces and commercial facilities.",
  },
  {
    id: "glazing",
    number: "02",
    label: "Glass Films & Privacy Glazing",
    shortLabel: "Glass Films",
    headline: "ACOUSTIC & PRIVACY GLAZING",
    editorial:
      "Architectural frosted films, graduated linear banding, and precision plotter-cut geometric patterns that balance natural daylight with executive acoustic privacy.",
  },
  {
    id: "murals",
    number: "03",
    label: "Wall Graphics & Murals",
    shortLabel: "Wall Graphics",
    headline: "ENVIRONMENTAL GRAPHIC WALLS",
    editorial:
      "Transforming blank vertical drywall into dynamic narrative planes with hand-crafted line-art cityscapes, biophilic foliage, and large-format cafeteria graphics.",
  },
  {
    id: "wallpapers",
    number: "04",
    label: "Architectural Wallpapers",
    shortLabel: "Wallpapers",
    headline: "CUSTOM INTERIOR WALLCOVERINGS",
    editorial:
      "Precision-trimmed geometric and botanical architectural wallpapers installed cleanly across recessed corridor reveals, partitions, and workplace lounges.",
  },
  {
    id: "internal-signage",
    number: "05",
    label: "Internal Signages",
    shortLabel: "Internal Signages",
    headline: "INDOOR RECEPTION & WORKPLACE SIGNAGE",
    editorial:
      "Dimensional CNC acrylic reception lettering, illuminated perforated brass lobby plaques, spotlighted concourse panels, and mounted workplace culture boards.",
  },
  {
    id: "external-signage",
    number: "06",
    label: "External Signages",
    shortLabel: "External Signages",
    headline: "BUILDING FACADE & SHOWROOM SIGNAGE",
    editorial:
      "High-altitude glass curtain-wall channel letters and dimensional exterior showroom facades engineered for wind load resistance and long-term visibility.",
  },
  {
    id: "commercial",
    number: "07",
    label: "Commercial & ATM Kiosk Wraps",
    shortLabel: "Commercial & ATM Wraps",
    headline: "HEAVY-DUTY COMMERCIAL FASCIAS",
    editorial:
      "Scuff-resistant cast vinyl wraps engineered for high-traffic food courts, retail counters, and 24/7 financial banking enclosures with seamless edge-seals.",
  },
  {
    id: "tensile",
    number: "08",
    label: "Tensile Fabric Canopies",
    shortLabel: "Tensile Canopies",
    headline: "ENGINEERED MEMBRANE STRUCTURES",
    editorial:
      "Curved structural steel arches and heavy-duty high-tensile waterproof membranes designed for long-span vehicle shelters, walkways, and entrance canopies.",
  },
];

// Dynamically derive category counts directly from BRANDING_GALLERY
export const BRANDING_CATEGORIES_META: BrandingCategoryMeta[] =
  CATEGORY_DEFINITIONS.map((category) => ({
    ...category,
    count:
      category.id === "all"
        ? BRANDING_GALLERY.length
        : BRANDING_GALLERY.filter((item) => item.categorySlug === category.id)
            .length,
  }));
