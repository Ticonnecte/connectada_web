import { IBaseDto } from "../../pi/baseDto";

export interface InformacoesDto extends IBaseDto<number> {
  titulo: string;
  imagem: string;
  texto: string;
  link: string;
}
