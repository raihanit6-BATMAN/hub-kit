import { z } from "zod";

/**
 * OWASP-compliant contact form validation schema.
 * Trims whitespace, enforces strict length bounds, and validates email format
 * before data reaches any server action or API handler.
 */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters for your name.")
    .max(80, "Name cannot exceed 80 characters."),
  email: z
    .string()
    .trim()
    .email("Please provide a valid email address.")
    .max(120, "Email address is too long."),
  phone: z
    .string()
    .trim()
    .max(30, "Phone number cannot exceed 30 characters.")
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Please include at least 10 characters in your message.")
    .max(1500, "Message cannot exceed 1500 characters."),
});

export type ContactFormInput = z.infer<typeof contactSchema>;
