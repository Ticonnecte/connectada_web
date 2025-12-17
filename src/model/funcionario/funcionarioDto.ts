import { IBaseDto } from "../pi/baseDto";

export interface FuncionarioDto extends IBaseDto<number> {
  email: string;
  tenantId: number;
  rolesList?: RolesList[];
  password?: string;
  nome: string;
  sobrenome: string;
  orgaoExpedidor?: string;
  aceitaMsgWhastApp?: boolean;
  telefone: string;
  rg?: string;
  cpf: string;
}

export interface RolesList {
  value: string;
  text: string;
  group: string;
}
