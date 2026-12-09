import type { ReactNode } from "react";

export interface NavLink {
  name: string;
  href: string;
}

export interface SocialLink {
  name: string;
  icon: ReactNode;
  href: string;
}

export interface AboutInfoItem {
  label: string;
  value: string;
}

export interface AboutStat {
  value: number;
  suffix?: string;
  label: string;
}

export interface ExperienceItem {
  company: string;
  position: string;
  duration: string;
  location?: string;
  achievements: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  duration: string;
}

export interface CertificateItem {
  title: string;
  issuer: string;
  date: string;
}

export interface Skill {
  icon: ReactNode;
  name: string;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export interface ServiceItem {
  num: string;
  icon: ReactNode;
  title: string;
  description: string;
}

export interface Project {
  num: string;
  category: string;
  title: string;
  description: string;
  features: string[];
  stack: string[];
  /** Screenshot in /public. Without one, the card shows a titled placeholder. */
  image?: string;
  live?: string;
  github?: string;
}

export type BlogBlock =
  | { type: "text"; text: string }
  | { type: "steps"; items: string[] }
  | { type: "code"; code: string }
  | { type: "note"; text: string }
  | { type: "table"; rows: [string, string][] };

export interface BlogSection {
  id: string;
  heading: string;
  blocks: BlogBlock[];
}

export interface BlogPost {
  slug: string;
  icon: ReactNode;
  category: string;
  title: string;
  excerpt: string;
  tags: string[];
  readTime: string;
  date: string;
  content?: string[];
  sections?: BlogSection[];
}

export interface ContactInfoItem {
  icon: ReactNode;
  title: string;
  value: string;
  href?: string;
}
