import { z } from "zod";

export const enqueteSchema = z.object({
  nome: z.string().min(1, "O nome é obrigatório"),
  pergunta: z.string().min(1, "A pergunta é obrigatória"),
  enqueteOpcaoList: z
    .array(z.string())
    .min(1, "Adicione pelo ou menos uma opção"),
  vigenciaInicio: z.preprocess(
    (val) => (val ? new Date(val as string | number | Date) : null),
    z.date({
      required_error: "Data de início obrigatória",
    })
  ),
  vigenciaFinal: z.preprocess(
    (val) => (val ? new Date(val as string | number | Date) : null),
    z.date({
      required_error: "Data final obrigatória",
    })
  ),
});

export type enqueteSchemaType = z.infer<typeof enqueteSchema>;
