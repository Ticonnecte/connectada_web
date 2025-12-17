import { IBaseDto } from "../pi/baseDto";

export interface ComercioDto extends IBaseDto<Number> {
  nome: string;
  descricao: string;
  numeroWhatsApp: string;
  ordemHome: number;
  extensaoCapa: string;
  fotoCapa: string;
  isActive: boolean;
  abreAs: string;
  fechaAs: string;
  enderecoId: number;
  enderecoCompleto: string;
  tipoComercioId: number;
  tipoComercioNome: string;
  categorias: Categoria[];
  numeroWhatsAppMask?: string;
}

export interface Categoria extends IBaseDto<Number> {
  nome: string;
  tipoId: number;
}
