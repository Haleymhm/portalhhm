import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(120),
  email: z.string().trim().email("Invalid email address"),
  subject: z.string().trim().min(2, "Subject must be at least 2 characters").max(200),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(5000),
  // Honeypot: debe llegar vacío. Los bots suelen rellenar todos los campos.
  website: z.string().max(500).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
