import { z } from "zod";

export const pesquisaSchema = z.object({
  nome: z.string().min(3, "O nome é obrigatório"),
  //   tipo: z.preprocess(
  //     (val) => (val !== "" ? Number(val) : undefined),
  //     z.number({ message: "Escolha o tipo da pesquisa" })
  //   ),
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

  googleFormsUrl: z.string().min(3, "O link é obrigatório"), //TODO Adiciona esse campo na validação quando o tipo = 2
});

//TODO Schema atualizado para perguntas na Pesquisa
// export const pesquisaSchema = z
//   .object({
//     nome: z.string().min(1, "O nome é obrigatório"),
//     tipo: z.preprocess(
//       (val) => (val !== "" ? Number(val) : undefined),
//       z.union([z.literal(1), z.literal(2)])
//     ),
//     vigenciaInicio: z.preprocess(
//       (val) => (val ? new Date(val as string | number | Date) : null),
//       z.date({
//         required_error: "Data de início obrigatória",
//       })
//     ),
//     vigenciaFinal: z.preprocess(
//       (val) => (val ? new Date(val as string | number | Date) : null),
//       z.date({
//         required_error: "Data final obrigatória",
//       })
//     ),
//     perguntas: z
//       .array(
//         z.object({
//           pergunta: z.string().min(1, "A pergunta é obrigatória"),
//           opcoes: z
//             .array(z.string().min(1))
//             .min(1, "Adicione pelo menos uma opção"),
//         })
//       )
//       .optional(),

//     googleFormsUrl: z.string().optional(),
//   })
//   .superRefine((data, ctx) => {
//     if (data.tipo === 1) {
//       if (!data.perguntas || data.perguntas.length === 0) {
//         ctx.addIssue({
//           code: z.ZodIssueCode.custom,
//           message: "Adicione pelo menos uma pergunta",
//           path: ["perguntas"],
//         });
//       }
//     }

//     if (data.tipo === 2) {
//       if (!data.googleFormsUrl || data.googleFormsUrl.trim() === "") {
//         ctx.addIssue({
//           code: z.ZodIssueCode.custom,
//           message: "O link é obrigatório",
//           path: ["googleFormsUrl"],
//         });
//       }
//     }
//   });

export type pesquisaType = z.infer<typeof pesquisaSchema>;
