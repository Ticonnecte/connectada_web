import { IBaseDto } from "../pi/baseDto";

export interface NotificationBaseDto extends IBaseDto<number> {
  destinoEnum: number;
  destinoEnumNome?: string;
  title: string;
  prioridadeEnum?: number;
  prioridadeEnumNome?: string;
  statusEnum?: number;
  statusEnumNome?: string;
  tipoEnum?: number;
  tipoEnumNome?: string;
  dhAgendamento: string | undefined;
}
