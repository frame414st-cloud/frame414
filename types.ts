
export interface Project {
  id: string;
  title: string;
  category: string;
  role: string;
  description: string;
  imageUrl: string;
  videoUrl?: string;
  client: string;
  year: string;
}

export interface Testimonial {
  id: string;
  content: string;
  author: string;
  company: string;
}

export interface ProcessStep {
  title: string;
  desc: string;
}

export interface SiteContent {
  siteName: string;
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    visible?: boolean;
  };
  work: {
    title: string;
    subtitle: string;
    visible?: boolean;
  };
  service: {
    title: string;
    description: string;
    capabilities: string[];
    projectsCount: string;
    partnersCount: string;
    visible?: boolean;
  };
  process: {
    title: string;
    steps: ProcessStep[];
    visible?: boolean;
  };
  contact: {
    title: string;
    description: string;
    email: string;
    responseTime: string;
    visible?: boolean;
  };
  testimonials: {
    visible?: boolean;
  };
}

export type Section = 'home' | 'work' | 'about' | 'process' | 'contact' | 'admin';
