import { z } from "zod";

export const DetailDtoSchema = z.object({
  id: z.number(),
  key: z.number(),
  isNew: z.boolean(),
  nome: z.string(),
  descricao: z.string(),
});

export const UbsSchema = z.object({
  nome: z.string().min(3, "O nome da unidade é obrigatório."),
  nomeResponsavel: z.string().optional(),
  vinculacaoAdmnistrativa: z.string().optional(),
  whatsappResponsavel: z.string().optional(),

  horarioFuncionamentoInicio: z.date().optional(),
  horarioFuncionamentoFinal: z.date().optional(),
  areaTotal: z
    .union([z.string(), z.number()])
    .transform((val) => Number(val))
    .refine((val) => !isNaN(val), {
      message: "Apenas números são permitidos.",
    })
    .optional(),
  numeroSalas: z
    .union([z.string(), z.number()])
    .transform((val) => Number(val))
    .refine((val) => !isNaN(val), {
      message: "Apenas números são permitidos.",
    })
    .optional(),
  numProfissionais: z
    .union([z.string(), z.number()])
    .transform((val) => Number(val))
    .refine((val) => !isNaN(val), {
      message: "Apenas números são permitidos.",
    })
    .optional(),
  capacidadeAtendimentoDia: z
    .union([z.string(), z.number()])
    .transform((val) => Number(val))
    .refine((val) => !isNaN(val), {
      message: "Apenas números são permitidos.",
    })
    .optional(),

  numEquipeSaudeFamilia: z
    .union([z.string(), z.number()])
    .transform((val) => Number(val))
    .refine((val) => !isNaN(val), {
      message: "Apenas números são permitidos.",
    })
    .optional(),
  codigoCNES: z.string().min(3, "Insira o código CNES da unidade"),
  servicoSaudeList: z.array(DetailDtoSchema).optional(),
  especialidadeMedicaList: z.array(DetailDtoSchema).optional(),

  porteEnum: z.number().optional(),
  regiaoAbrangenciaEnum: z.number().optional(),
  situacaoEnum: z.number().optional(),
  tipoUnidadeEnum: z.number().optional(),
});

export type UbsType = z.infer<typeof UbsSchema>;
