import { z } from "zod";

export const redesSociaisSchema = z.object({
  instagram: z.string().optional(),
  youtube: z.string().optional(),
  facebook: z.string().optional(),
  site: z.string().optional(),
});

export type redesSociaisType = z.infer<typeof redesSociaisSchema>;
