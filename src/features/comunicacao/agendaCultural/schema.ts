import { z } from "zod";

export const agendaSchema = z.object({
  titulo: z.string().min(3, "O Titulo é obrigatório"),
  descricao: z.string().min(3, "A descrição é obrigatoria"),
  dataIni: z.date({
    required_error: "A data é obrigatória",
    invalid_type_error: "Data inválida",
  }),
  dataFim: z.date({
    required_error: "A data é obrigatória",
    invalid_type_error: "Data inválida",
  }),
  horaIni: z.date().optional(),
  horaFim: z.date().optional(),
  link: z.string().optional(),
});

export type agendaType = z.infer<typeof agendaSchema>;
