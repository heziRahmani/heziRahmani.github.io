export interface ProjectFeature {
  title: string;
  description: string;
}
export interface ProjectLinks {
  demoVideo?: string;
  downloadGuide?: string;
  download?: string;
  documentation?: string;
  github?: string;
  liveWebsite?: string;
}
export interface Project {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  category: "personal" | "professional";
  projectType: string;
  year: number;
  shortDescription: string;
  description: string;
  challenge: string;
  solution: string;
  features: ProjectFeature[];
  developmentProcess: string;
  personalContribution: string;
  professionalValue: string;
  technologies: string[];
  skills: string[];
  logo?: string;
  coverImage?: string;
  gallery?: string[];
  links: ProjectLinks;
}
