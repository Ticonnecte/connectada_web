import { IBaseDto } from "../pi/baseDto";

export interface CategoriaTipoComercioDto extends IBaseDto<number> {
  nome: string;
  tipoId?: number;
}
