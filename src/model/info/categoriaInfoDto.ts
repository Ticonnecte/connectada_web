import { IBaseDto } from "../pi/baseDto";

export interface CategoriaInfoDto extends IBaseDto<number> {
  nome: string;
  cor?: number;
  // | "inherit"
  // | "action"
  // | "disabled"
  // | "primary"
  // | "secondary"
  // | "error"
  // | "info"
  // | "success"
  // | "warning";
  descricao: string;
  iconeNome: string;
  corNome?: string;
  ativa: boolean;
}
