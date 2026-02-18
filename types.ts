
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
  hero: {
    badge: string;
    title: string;
    subtitle: string;
  };
  work: {
    title: string;
    subtitle: string;
  };
  service: {
    title: string;
    description: string;
    capabilities: string[];
    projectsCount: string;
    partnersCount: string;
  };
  process: {
    title: string;
    steps: ProcessStep[];
  };
  contact: {
    title: string;
    description: string;
    email: string;
    responseTime: string;
  };
}

export type Section = 'home' | 'work' | 'about' | 'process' | 'contact' | 'admin';
