import { z } from "zod";

export const funcionarioBaseSchema = z.object({
  email: z.string().email({ message: "Email inválido" }),
  nome: z.string().min(3, "O nome é obrigatório"),
  sobrenome: z.string().min(3, "O sobrenome é obrigatório"),
  // rg: z.string().min(3, "RG é obrigatório"),
  cpf: z.string().min(3, "CPF é obrigatório"),
  telefone: z.string().min(3, "Telefone é obrigatório"),
  // issuingAuthority: z.string().optional(),
  password: z
    .string()
    .min(8, "A senha deve ter pelo menos 8 caracteres.")
    .regex(/[0-9]/, "A senha deve conter pelo menos um número.")
    .regex(/[\W_]/, "A senha deve conter pelo menos um caractere especial.")
    .regex(/[a-z]/, "A senha deve conter pelo menos uma letra minúscula.")
    .regex(/[A-Z]/, "A senha deve conter pelo menos uma letra maiúscula.")
    .optional(),
});

export const funcionarioCreateSchema = funcionarioBaseSchema.extend({
  password: z
    .string()
    .min(8, "A senha deve ter pelo menos 8 caracteres.")
    .regex(/[0-9]/, "A senha deve conter pelo menos um número.")
    .regex(/[\W_]/, "A senha deve conter pelo menos um caractere especial.")
    .regex(/[a-z]/, "A senha deve conter pelo menos uma letra minúscula.")
    .regex(/[A-Z]/, "A senha deve conter pelo menos uma letra maiúscula."),
});

export type funcionarioCreateType = z.infer<typeof funcionarioCreateSchema>;

export type funcionarioType = z.infer<typeof funcionarioBaseSchema>;
