import { z } from "zod";

export const prefeituraCreateSchema = z.object({
  nome: z.string().min(3, "O nome da prefeitura é obrigatório!"),
  dominio: z
    .string()
    .min(3, "O domínio é obrigatório!")
    .regex(
      /^[a-z0-9-]+$/,
      "O domínio deve conter apenas letras minúsculas, números e hífens, e não pode conter espaços entre letras."
    ),
  zApiIdInstancia: z.string().min(3, "O ID da instância da API é obrigatória!"),
  zApiClientToken: z
    .string()
    .min(3, "O Token do Cliente da API é obrigatório!"),
  zApiToken: z.string().min(3, "O Token da API é obrigatória!"),
  googleMapsApiKey: z
    .string()
    .min(3, "A Key da API do GoogleMaps é obrigatório"),
  email: z.string().email({ message: "Email inválido" }),
  nomeAdmin: z.string().min(3, "O nome é obrigatório"),
  sobrenomeAdmin: z.string().min(3, "O sobrenome é obrigatório"),
  cpf: z.string().min(3, "CPF é obrigatório"),
  telefone: z.string().min(3, "Telefone é obrigatório"),
  // bucketName: z.string().min(3, "O bucket é obrigatório"),
  // s3AccessKeyId: z.string().min(3, "O Access Key ID é obrigatório"),
  // s3AccessKeySecret: z.string().min(3, "O Access Key Secret é obrigatório"),
});

export const prefeituraEditSchema = z.object({
  nome: z.string().min(3, "O nome da prefeitura é obrigatório!"),
  dominio: z
    .string()
    .min(3, "O domínio é obrigatório!")
    .regex(
      /^[a-z0-9-]+$/,
      "O domínio deve conter apenas letras minúsculas, números e hífens, e não pode conter espaços entre letras."
    ),
  zApiIdInstancia: z.string().min(3, "O ID da instância da API é obrigatória!"),
  zApiClientToken: z
    .string()
    .min(3, "O Token do Cliente da API é obrigatório!"),
  zApiToken: z.string().min(3, "O Token da API é obrigatória!"),
  googleMapsApiKey: z
    .string()
    .min(3, "A Key da API do GoogleMaps é obrigatório"),

  email: z.string().email({ message: "Email inválido" }),
  nomeAdmin: z.string().min(3, "O nome é obrigatório"),
  sobrenomeAdmin: z.string().min(3, "O sobrenome é obrigatório"),
  cpf: z.string().min(3, "CPF é obrigatório"),
  telefone: z.string().min(3, "Telefone é obrigatório"),

  // bucketName: z.string().min(3, "O bucket é obrigatório"),
  // s3AccessKeyId: z.string().min(3, "O Access Key ID é obrigatório"),
  // s3AccessKeySecret: z.string().min(3, "O Access Key Secret é obrigatório"),
  // enderecoId: z.string().min(3, "O endereço da prefeitura é obrigatório"),
  // rg: z.string().min(3, "RG é obrigatório").optional(),
  // issuingAuthority: z.string().optional(),
});

export type prefeituraEditType = z.infer<typeof prefeituraEditSchema>;
export type prefeituraCreateType = z.infer<typeof prefeituraCreateSchema>;
