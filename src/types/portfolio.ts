// Portfolio Data Types

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
  grade?: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
  achievements: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialId?: string;
  credentialUrl?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string;
  link?: string;
  githubLink?: string;
  image?: string;
  featured: boolean;
}

export interface SocialLinks {
  github?: string;
  linkedin?: string;
  twitter?: string;
  website?: string;
  email?: string;
  phone?: string;
}

export interface PortfolioData {
  // Personal Info
  name: string;
  title: string;
  about: string;
  location?: string;
  avatar?: string;
  
  // Social Links
  socialLinks: SocialLinks;
  
  // Sections
  skills: string[];
  education: Education[];
  experience: Experience[];
  projects: Project[];
  certifications: Certification[];
  
  // Optional sections
  languages?: string[];
  interests?: string[];
}

export interface AIEnhancement {
  original: string;
  enhanced: string;
  suggestions: string[];
  accepted?: boolean;
}

export interface ThemeConfig {
  id: string;
  name: string;
  description: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
  };
  fonts: {
    heading: string;
    body: string;
  };
}

export type ThemeType = 'minimal' | 'creative' | 'corporate' | 'modern';
export type ColorMode = 'light' | 'dark';

export interface ExportOptions {
  format: 'html' | 'react' | 'pdf';
  theme: ThemeType;
  colorMode: ColorMode;
  includeImages: boolean;
}
