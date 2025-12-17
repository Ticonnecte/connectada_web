import { IBaseDto } from "../pi/baseDto";


export interface CVDto extends IBaseDto<number> {
  cidadaoId: number;
  cidadaoNome: string;
  funcao: string; // Obrigatório
  setorMercado: string; // Obrigatório
  tornarPublico: boolean;
  
  competenciaList: string[];
  habilidadeList: string[];
  //experienciaList: CVExperienciaDto[];
}