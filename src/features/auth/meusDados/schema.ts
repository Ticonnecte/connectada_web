import { z } from "zod";

export const meusDadosSchema = z.object({
  nome: z.string().min(3, "Não é possível deixar o nome em branco"),
  sobrenome: z.string().min(3, "Não é possível deixar o sobrenome em branco"),
  cpf: z.string().min(3, "CPF é obrigatório"),
  telefone: z.string().min(3, "Telefone é obrigatório"),
  email: z.string().email({ message: "Email inválido" }),
});

export type meusDadosType = z.infer<typeof meusDadosSchema>;
