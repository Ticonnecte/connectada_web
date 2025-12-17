import { IBaseDto } from "../pi/baseDto";
import { DetailDto } from "./detailDto";

export interface UbsDto extends IBaseDto<string> {
  enderecoCompleto?: string;
  enderecoId?: number;
  // rua?: string;
  // numero?: string;
  // bairro?: string;
  // cidade?: string;
  // estado?: string;
  // cep?: string;
  // coordenadas?: Coordenadas;
  areaTotal?: number;
  numeroSalas?: number;
  numEquipeSaudeFamilia?: number;
  numProfissionais?: number;
  responsavelNome?: string;
  responsavelWhatsApp?: string;
  vinculacaoAdmnistrativa?: string;
  extensaoImg?: string;
  base64Img?: string;
  imagemUrl?: string;
  nome: string;
  codigoCNES: string;
  acessibilidade?: boolean;
  horarioFuncionamentoInicio?: string;
  horarioFuncionamentoFinal?: string;
  capacidadeAtendimentoDia?: number;
  especialidadeMedicaList?: DetailDto[];
  servicoSaudeList?: DetailDto[];
  regiaoAbrangenciaEnum?: number;
  situacaoEnum?: number;
  tipoUnidadeEnum?: number;
  porteEnum?: number;
}

export interface Coordenadas {
  lat: number;
  lng: number;
}
