
import { ReactNode } from 'react';

export interface Project {
  title: string;
  description: string;
  features: string[];
  tech: string[];
  icon: ReactNode;
  imageUrl?: string;
}

export interface Skill {
  name: string;
  category: string;
  icon: ReactNode;
}

export interface Service {
  title: string;
  description: string;
  icon: ReactNode;
  imageUrl?: string;
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  location: string;
  details: string[];
}