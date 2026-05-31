export interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  features: string[];
  tech: string[];
  github: string;
  demo: string | null;
  gradient: string;
  accentColor: string;
  featured: boolean;
}

export interface Skill {
  name: string;
  level: number;
}

export interface Achievement {
  label: string;
  value: number;
  suffix: string;
  description: string;
  icon: string;
  color: string;
  decimal?: boolean;
}

export interface Certification {
  title: string;
  issuer: string;
  icon: string;
  color: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}
