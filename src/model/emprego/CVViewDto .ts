import { IBaseDto } from "../pi/baseDto";

export interface CVViewDto extends IBaseDto<number> {
  nome: string;
  experiencia: string;
  funcao: string;
  setorMercado: string;
}


// export interface CVExperienciaDto {
//   id: number;
//   nome: string;
//   funcao: string;
//   setorMercado: string;
//   experiencia: string;
//   cidadaoId: number;
//   cidadaoNome: string;
//   competenciaList: string[];
//   habilidadeList: string[];
// }