import { OfertaVagaStatusEnum } from "../enum/ofertaVagaStatusEnum";
import { IBaseDto } from "../pi/baseDto";

export interface OfertaVagaBaseDto extends IBaseDto<number> {
  nomeEmpresa: string;
  experienciaMin: number; // Byte em C# é equivalente a number em TypeScript
  funcao: string; // Obrigatório
  faixaSalarialId: number;
  faixaSalarialValorMin?: number; // decimal é representado como number em TypeScript e '?' indica que é opcional
  faixaSalarialValorMax?: number;
  statusEnum: OfertaVagaStatusEnum; // Assumindo que OfertaVagaStatusEnum será definido como um tipo ou enum em TypeScript
  statusEnumNome: string;
}