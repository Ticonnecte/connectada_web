import { z } from "zod";

export const infoSchema = z.object({
  lead: z.string().min(3, "Lead é obrigatório"),
  conteudo: z
    .string()
    .min(3, "O conteúdo não pode estar vazio.")
    .refine((val) => val !== "<p><br></p>", {
      message: "O conteúdo não pode estar vazio.",
    }),
  categoriaId: z.number({ message: "Escolha uma categoria." }), // novo campo obrigatório
});

export type infoType = z.infer<typeof infoSchema>;
