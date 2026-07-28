import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().trim().min(1, "Namn krävs"),
  email: z.string().trim().toLowerCase().email("Ogiltig e-postadress"),
  password: z.string().min(8, "Lösenordet måste vara minst 8 tecken"),
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email("Ogiltig e-postadress"),
  password: z.string().min(1, "Lösenord krävs"),
});

export const companySchema = z.object({
  name: z.string().trim().min(1, "Namn krävs"),
  domain: z.string().trim().optional().or(z.literal("")),
  industry: z.string().trim().optional().or(z.literal("")),
  phone: z.string().trim().optional().or(z.literal("")),
  website: z.string().trim().optional().or(z.literal("")),
  address: z.string().trim().optional().or(z.literal("")),
  notes: z.string().trim().optional().or(z.literal("")),
});

export const contactSchema = z.object({
  firstName: z.string().trim().min(1, "Förnamn krävs"),
  lastName: z.string().trim().min(1, "Efternamn krävs"),
  email: z.string().trim().toLowerCase().email("Ogiltig e-postadress").optional().or(z.literal("")),
  phone: z.string().trim().optional().or(z.literal("")),
  title: z.string().trim().optional().or(z.literal("")),
  notes: z.string().trim().optional().or(z.literal("")),
  companyId: z.string().trim().optional().or(z.literal("")),
});

export const DEAL_STAGES = [
  "LEAD",
  "QUALIFIED",
  "PROPOSAL",
  "NEGOTIATION",
  "WON",
  "LOST",
] as const;

export const dealSchema = z.object({
  title: z.string().trim().min(1, "Titel krävs"),
  value: z.coerce.number().min(0, "Värdet kan inte vara negativt"),
  currency: z.string().trim().min(1).default("SEK"),
  stage: z.enum(DEAL_STAGES),
  closeDate: z.string().trim().optional().or(z.literal("")),
  notes: z.string().trim().optional().or(z.literal("")),
  companyId: z.string().trim().min(1, "Företag krävs"),
  contactIds: z.array(z.string()).optional().default([]),
});
