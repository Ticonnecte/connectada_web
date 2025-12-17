import { IBaseDto } from "../../pi/baseDto";

export interface DialogoPreConfigDto extends IBaseDto<number> {
  nome: string;
  iconeNome: string;
  tituloPadrao: string;
  assuntoDialogoEnum: number;
  assuntoDialogoEnumNome?: string;
  secretariaId: string;
}
