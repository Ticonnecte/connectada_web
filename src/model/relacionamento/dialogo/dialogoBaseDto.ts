import { AssuntoDialogoEnum } from "../../enum/assuntoDialogoEnum"
import { IBaseDto } from "../../pi/baseDto"

export interface DialogoBaseDto extends IBaseDto<string> {
  titulo: string
  descricao: string
  assuntoDialogoEnum: AssuntoDialogoEnum
  secretariaId: number
}