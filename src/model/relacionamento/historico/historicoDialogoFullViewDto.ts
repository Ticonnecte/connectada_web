import { DialogoStatusEnum } from "../../enum/dialogoStatusEnum";
import { IBaseDto } from "../../pi/baseDto";
import { ContainsFilter } from "../../pi/search";
import { HistoricoDialogoKey } from "./dialogoHistoricoKey";

export interface HistoricoDialogoFullViewDto
  extends IBaseDto<HistoricoDialogoKey> {
  descricao: string;
  dialogoId: string;
  sequenciaIndex?: number;
  dhTransicao?: string; // DateTime em C# convertido para string ISO 8601
  statusEnum: DialogoStatusEnum; // Presume-se que DialogoStatusEnum seja um enum em TypeScript
  statusEnumNome?: string;
}

export interface HistDialogoContainsFilter extends ContainsFilter {
  dialogoKey: string;
}
