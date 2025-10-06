import { z } from "zod";

export const projectSchema = z.object({
  id: z.string(),
  name: z.string(),
  tagline: z.string(),
  type: z.string(),
  tech: z.array(z.string()),
  features: z.array(z.string()),
  metrics: z.object({
    users: z.string().optional(),
    rating: z.string().optional(),
    subscribers: z.string().optional(),
    custom: z.string().optional(),
  }),
  icon: z.string(),
  link: z.string().optional(),
});

export const experienceSchema = z.object({
  id: z.string(),
  company: z.string(),
  role: z.string(),
  duration: z.string(),
  location: z.string(),
  highlights: z.array(z.string()),
  techStack: z.array(z.string()),
});

export const achievementSchema = z.object({
  id: z.string(),
  title: z.string(),
  rank: z.string(),
  total: z.string(),
  description: z.string(),
});

export const educationSchema = z.object({
  id: z.string(),
  institution: z.string(),
  degree: z.string(),
  duration: z.string(),
  gpa: z.string(),
  focus: z.array(z.string()),
});

export const skillCategorySchema = z.object({
  id: z.string(),
  name: z.string(),
  icon: z.string(),
  skills: z.array(z.string()),
});

export const timelineEventSchema = z.object({
  id: z.string(),
  year: z.string(),
  title: z.string(),
  icon: z.string(),
  description: z.string(),
});

export const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export type Project = z.infer<typeof projectSchema>;
export type Experience = z.infer<typeof experienceSchema>;
export type Achievement = z.infer<typeof achievementSchema>;
export type Education = z.infer<typeof educationSchema>;
export type SkillCategory = z.infer<typeof skillCategorySchema>;
export type TimelineEvent = z.infer<typeof timelineEventSchema>;
export type ContactForm = z.infer<typeof contactFormSchema>;
