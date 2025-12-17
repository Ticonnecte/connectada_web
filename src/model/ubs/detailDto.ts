import { IBaseDto } from "../pi/baseDto";

export interface DetailDto extends IBaseDto<number> {
  nome: string;
  descricao: string;
}
