import { IBaseDto } from "../../pi/baseDto";

export interface SaibaMaisDto extends IBaseDto<number> {
  titulo: string;
  imagem: string;
  texto: string;
  link: string;
}
