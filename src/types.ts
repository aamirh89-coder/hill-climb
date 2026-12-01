export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  longDescription: string;
  category: 'Full-Stack' | 'Cloud & Infra' | 'AI Systems' | 'FinTech';
  image: string;
  technologies: string[];
  metrics: { label: string; value: string }[];
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
  architectureHighlights: string[];
  challengesSolved: string;
}

export interface SkillCategory {
  title: string;
  category: 'Frontend' | 'Backend' | 'Cloud & DevOps' | 'Databases & Tools';
  skills: {
    name: string;
    level: number; // 0 - 100
    experience: string;
    icon?: string;
    highlight?: boolean;
  }[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  period: string;
  type: 'Full-time' | 'Contract' | 'Advisory';
  description: string;
  achievements: string[];
  technologies: string[];
  current?: boolean;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  honors?: string;
  description: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  credentialId: string;
  credentialUrl?: string;
  iconName: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  detailedDesc: string;
  iconName: string;
  deliverables: string[];
  typicalTimeline: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
  projectRelation: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  iconName: string;
  label: string;
}
