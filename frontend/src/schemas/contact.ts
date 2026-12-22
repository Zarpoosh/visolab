import { z } from 'zod';

export const contactSchema = z
  .object({
    name: z.string().trim().min(2).max(80),
    email: z.string().trim().email().max(120),
    phone: z.string().trim().regex(/^\+[1-9]\d{7,14}$/), // international format, e.g. +989018810032
    company: z.string().trim().max(120).optional(),
    topic: z.enum(['ai', 'vision', 'web', 'automation', 'other']),
    message: z.string().trim().min(10).max(2000),
  })
  .strict(); // unknown fields are rejected
