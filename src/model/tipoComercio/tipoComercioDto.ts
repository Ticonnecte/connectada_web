import { IBaseDto } from "../pi/baseDto";
import { CategoriaTipoComercioDto } from "./categoriaTipoComercioDto";

export interface TipoComercioDto extends IBaseDto<number> {
  nome: string;
  ordemHome?: number;
  iconeNome: string;
  isActive: boolean;
  categorias: CategoriaTipoComercioDto[];
}
