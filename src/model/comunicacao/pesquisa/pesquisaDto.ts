import { IBaseDto } from "../../pi/baseDto";

export interface PesquisaDto extends IBaseDto<number> {
  nome: string;
  vigenciaInicio: string;
  vigenciaFinal: string;
  googleFormsUrl: string;
}
