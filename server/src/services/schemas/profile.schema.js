
import { z } from "zod";

// Reusable URL schema
const urlSchema = z.string().url().nullable();

// Personal information
const personalInfoSchema = z.object({
  name: z.string().nullable(),
  headline: z.string().nullable(),
  summary: z.string().nullable(),
  location: z.string().nullable(),
  email: z.string().nullable(),
  phone: z.string().nullable(),
  website: urlSchema,
  socialLinks: z.array(
    z.object({
      platform: z.string(),
      url: z.string().url(),
    })
  ),
});

// Categorized skills
const skillsSchema = z.object({
  programmingLanguages: z.array(z.string()),
  frameworks: z.array(z.string()),
  libraries: z.array(z.string()),
  backend: z.array(z.string()),
  frontend: z.array(z.string()),
  databases: z.array(z.string()),
  tools: z.array(z.string()),
  other: z.array(z.string()),
});

// Professional experience
const experienceSchema = z.object({
  company: z.string(),
  role: z.string(),
  employmentType: z.string().nullable(),
  location: z.string().nullable(),
  startDate: z.string().nullable(),
  endDate: z.string().nullable(),
  currentlyWorking: z.boolean(),
  description: z.string().nullable(),
  achievements: z.array(z.string()),
  technologies: z.array(z.string()),
});

// Projects
const projectSchema = z.object({
  name: z.string(),
  description: z.string().nullable(),
  technologies: z.array(z.string()),
  liveUrl: urlSchema,
  sourceUrl: urlSchema,
  highlights: z.array(z.string()),
});

// Education
const educationSchema = z.object({
  institution: z.string(),
  degree: z.string().nullable(),
  fieldOfStudy: z.string().nullable(),
  startDate: z.string().nullable(),
  endDate: z.string().nullable(),
  grade: z.string().nullable(),
  description: z.string().nullable(),
});

// Certifications
const certificationSchema = z.object({
  name: z.string(),
  issuer: z.string().nullable(),
  issueDate: z.string().nullable(),
  credentialUrl: urlSchema,
});

// Achievements
const achievementSchema = z.object({
  title: z.string(),
  description: z.string().nullable(),
  date: z.string().nullable(),
});

// Complete portfolio profile
export const profileSchema = z.object({
  profile: personalInfoSchema,
  skills: skillsSchema,
  experience: z.array(experienceSchema),
  projects: z.array(projectSchema),
  education: z.array(educationSchema),
  certifications: z.array(certificationSchema),
  achievements: z.array(achievementSchema),
});

// Validate without throwing
export function validateProfile(data) {
  return profileSchema.safeParse(data);
}

// Parse and throw if invalid
export function parseProfile(data) {
  return profileSchema.parse(data);
}
