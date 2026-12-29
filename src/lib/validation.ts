import { z } from "zod";

const email = z.string().trim().min(3).max(254).email("Enter a valid email address");
const urlOrEmpty = z
  .string()
  .trim()
  .max(300)
  .refine((v) => v === "" || /^https?:\/\/.+\..+/.test(v), "Enter a valid URL starting with http(s)://");

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Name needs at least 2 characters").max(100),
  email,
  company: z.string().trim().max(200).optional().default(""),
  jobtitle: z.string().trim().max(200).optional().default(""),
  industry: z.string().trim().max(200).optional().default(""),
  source: z.enum(["contact", "newsletter"]).optional().default("contact"),
  message: z.string().trim().min(10, "Message needs at least 10 characters").max(5000),
  website: z.string().max(0).optional().default(""), // honeypot: must stay empty
});

export const applicationSchema = z.object({
  first_name: z.string().trim().min(2, "First name is required").max(60),
  last_name: z.string().trim().min(2, "Last name is required").max(60),
  email,
  phone: z.string().trim().max(40).optional().default(""),
  location: z.string().trim().max(120).optional().default(""),
  linkedin: urlOrEmpty.optional().default(""),
  portfolio: urlOrEmpty.optional().default(""),
  job_title: z.string().trim().max(120).optional().default(""),
  work_authorization: z.string().trim().max(120).optional().default(""),
  cover_note: z.string().trim().max(5000).optional().default(""),
  consent: z.enum(["on", "true", "1", "yes"], {
    message: "Please accept the consent checkbox",
  }),
});

export const MAX_RESUME_BYTES = 10 * 1024 * 1024;
export const RESUME_MIME = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);
