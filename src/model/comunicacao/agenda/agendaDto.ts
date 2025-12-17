import { IBaseDto } from "../../pi/baseDto";

export interface AgendaCulturalDto extends IBaseDto<string> {
  titulo: string;
  descricao: string;
  imagemUrl?: string;
  extensaoImg?: string;
  base64Img?: string;
  link: string | undefined;
  dhEventoInicio: string;
  dhEventoFinal: string;
}
