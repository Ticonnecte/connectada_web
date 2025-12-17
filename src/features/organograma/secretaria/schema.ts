import { z } from "zod";

export const secretariaSchema = z.object({
  nome: z.string().min(1, "O nome da secretaria é obrigatório"),
  nomeSecretario: z.string().min(1, "O nome do secretário é obrigatório"),
});

export type secretariaType = z.infer<typeof secretariaSchema>;
