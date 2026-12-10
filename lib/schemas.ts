import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "El nombre debe tener al menos 2 caracteres").max(120),
  email: z.string().trim().email("Correo electrónico inválido"),
  subject: z.string().trim().min(2, "El asunto debe tener al menos 2 caracteres").max(200),
  message: z.string().trim().min(10, "El mensaje debe tener al menos 10 caracteres").max(5000),
  // Honeypot: debe llegar vacío. Los bots suelen rellenar todos los campos.
  website: z.string().max(500).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
