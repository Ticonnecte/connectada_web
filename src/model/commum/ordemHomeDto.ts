import { IBaseDto } from "../pi/baseDto"

export interface OrdemHomeDto<key> extends IBaseDto<key> {
  ordemHome: number
  nome?: string
}