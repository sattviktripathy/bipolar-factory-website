export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  videoSrc: string;
  imageSrc: string;
  cardImageSrc: string;
  websiteUrl: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface PartnershipPillar {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  imageSrc: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  client: string;
  clientLogo: string;
  summary: string;
  challenge: string;
  solution: string;
  solutionPillars: { title: string; description: string }[];
  imageSrc: string;
  metrics: Metric[];
  tags: string[];
}

export interface Metric {
  value: number;
  label: string;
  suffix?: string;
  prefix?: string;
}

export interface Value {
  title: string;
  description: string;
  icon: string;
}

export interface CompanyInfo {
  name: string;
  legalName: string;
  address: string[];
  phone: string;
  email: string;
  socialLinks: {
    facebook: string;
    twitter: string;
    linkedin: string;
  };
  officeHours: string;
}
