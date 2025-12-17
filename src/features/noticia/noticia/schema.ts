import { z } from "zod";

export const noticiaSchema = z.object({
  lead: z.string().min(1, "Lead é obrigatório"),
  conteudo: z.string().min(1, "Conteúdo é obrigatório"),
  categorias: z.array(z.number()).min(1, "Selecione pelo menos uma categoria"),
  enviarWhatsApp: z.boolean(),
  ativa: z.boolean(),
});

export type NoticiaFormType = z.infer<typeof noticiaSchema>;
