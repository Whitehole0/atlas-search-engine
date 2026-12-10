import { z } from "zod";

export const createDocumentSchema = z.object({
  title: z.string().trim().min(1).max(200),

  content: z.string().trim().min(1),

  url: z.string().url().optional(),

  category: z.string().trim().min(1).max(100).optional(),
});
