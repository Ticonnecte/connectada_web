import { OfertaVagaBaseDto } from "./ofertaVagaBaseDto";

export interface OfertaVagaDto extends OfertaVagaBaseDto {
  horarioInicio?: string; // TimeSpan em C# convertido para string em TypeScript
  horarioFinal?: string;
  enderecoId?: number;
  enderecoCompleto?: string;
  setorMercado: string; // Obrigatório

  competenciaList: string[]; // IList<string> em C# é convertido para string[] em TypeScript
  habilidadeList: string[];
}