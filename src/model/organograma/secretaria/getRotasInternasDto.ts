import { IBaseDto } from "../../pi/baseDto";

export interface RotaInternaDto extends IBaseDto<number> {
  nome: string;
  path: string;
}
