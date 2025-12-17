import { z } from "zod";

export const historicoSchema = z.object({
  descricao: z.string().min(3, "A mensagem é obrigatória"),
  status: z.number().min(1, "Escolha o status atual do Diálogo"),
});

export type historicoType = z.infer<typeof historicoSchema>;
