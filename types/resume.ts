import { z } from 'zod';

export interface PersonalInfo {
  name: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  portfolio: string;
  summary: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: "Bachelor's" | "Master's" | 'PhD' | 'Diploma' | 'Other';
  field: string;
  startDate: string;
  endDate: string;
  grade: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  link: string;
  technologies: string;
}

export interface ResumeData {
  personal: PersonalInfo;
  experience: Experience[];
  education: Education[];
  skills: string[];
  projects: Project[];
}

export type TemplateId = 'classic' | 'modern' | 'executive';

export interface Resume {
  id: string;
  user_id: string;
  title: string;
  template_id: TemplateId;
  data: ResumeData;
  created_at: string;
  updated_at: string;
}

export interface TemplateConfig {
  id: TemplateId;
  name: string;
  description: string;
  isPaid: boolean;
  previewImage: string;
}

export const experienceSchema = z.object({
  company: z.string().min(1, 'Company is required'),
  role: z.string().min(1, 'Job title is required'),
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string(),
  current: z.boolean(),
  description: z.string(),
});

export const personalSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email'),
  phone: z.string().min(1, 'Phone is required'),
  location: z.string().min(1, 'Location is required'),
  linkedin: z.string().url().optional().or(z.literal('')),
  portfolio: z.string().url().optional().or(z.literal('')),
  summary: z.string().max(500),
});

export const resumeDataSchema = z.object({
  personal: personalSchema,
  experience: z.array(
    experienceSchema.extend({
      id: z.string(),
    })
  ),
  education: z.array(
    z.object({
      id: z.string(),
      institution: z.string().min(1),
      degree: z.enum(["Bachelor's", "Master's", 'PhD', 'Diploma', 'Other']),
      field: z.string().min(1),
      startDate: z.string(),
      endDate: z.string(),
      grade: z.string(),
    })
  ),
  skills: z.array(z.string()),
  projects: z.array(
    z.object({
      id: z.string(),
      name: z.string().min(1),
      description: z.string(),
      link: z.string(),
      technologies: z.string(),
    })
  ),
});

export const defaultResumeData: ResumeData = {
  personal: {
    name: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    portfolio: '',
    summary: '',
  },
  experience: [],
  education: [],
  skills: [],
  projects: [],
};
