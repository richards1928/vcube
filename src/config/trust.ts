// Fill with verified data only

export interface HeroStat {
  value: string;
  label: string;
}

export interface ClientLogo {
  name: string;
  sector: string;
  logo?: string;
}

export interface ClientTestimonial {
  quote: string;
  name: string;
  role: string;
  project: string;
}

export const HERO_STATS: HeroStat[] = [];

export const CLIENT_LOGOS: ClientLogo[] = [];

export const CLIENT_TESTIMONIALS: ClientTestimonial[] = [];
