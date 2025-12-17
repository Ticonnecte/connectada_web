import { IBaseDto } from "../../pi/baseDto";

export interface DialogoSimpleDto extends IBaseDto<string> {
  titulo: string
  dialogoStatusEnumNome: string
  imagemUrl: string
}