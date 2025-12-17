import { z } from "zod";

export const categoriaInfoSchema = z.object({
  nome: z.string().min(3, "O nome da categoria é obrigatório"),
  descricao: z.string().min(3, "Descrição é obrigatória"),
  cor: z.number({ message: "Escolha a cor do ícone." }), // novo campo obrigatório
});

export type categoriaInfoType = z.infer<typeof categoriaInfoSchema>;
