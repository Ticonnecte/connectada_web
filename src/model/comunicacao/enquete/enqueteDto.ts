import { IBaseDto } from "../../pi/baseDto";

export interface EnqueteDto extends IBaseDto<number> {
  nome: string;
  vigenciaInicio: string;
  vigenciaFinal: string;
  isMultiVal: boolean;
  metaRespostas?: number;
  pergunta: string;
  enqueteOpcaoList: EnqueteOpcaoList[];
  enqueteResposta?: EnqueteResposta;
}

export interface EnqueteOpcaoList {
  key?: Key;
  enqueteId?: number;
  opcaoIdx: number;
  texto: string;
  id?: Id;
  isNew?: boolean;
}

export interface Key {
  EnqueteId: number;
  OpcaoIdx: number;
}

export interface Id {
  EnqueteId: number;
  OpcaoIdx: number;
}

export interface EnqueteResposta {
  enqueteId: number;
  opcoes: number[];
}
