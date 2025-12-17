import { IBaseDto } from "../pi/baseDto";

export interface InfoDto extends IBaseDto<string> {
  categoriaId: number;
  categoriaNome: string;
  lead: string;
  conteudo: string;
  extensaoCapa?: string;
  fotoCapa?: string;
  ativa: boolean;
}
