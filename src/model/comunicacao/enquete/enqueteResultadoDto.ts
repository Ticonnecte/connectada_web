export interface EnqueteResultadoDto {
  key: number;
  nome: string;
  totalVotos: number;
  resultado: Resultado[];
}

export interface Resultado {
  opcaoIdx: number;
  texto: string;
  qtdeVotos: number;
}
