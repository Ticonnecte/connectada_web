import { DialogoStatusEnum } from "../../enum/dialogoStatusEnum";
import { EnderecoDto } from "../../location/enderecoDto";
import { DialogoBaseDto } from "./dialogoBaseDto";

export interface DialogoViewDto extends DialogoBaseDto {
  dhCriacao: string; // DateTime em C# convertido para string ISO 8601
  imagemUrl: string;
  dataPrevistaExecuacao?: string; // DateTime? convertido para string opcional
  dataPrevistaFinalizacao?: string;
  assuntoDialogoEnumNome: string;
  dialogoStatusEnum: DialogoStatusEnum; // Presume-se que DialogoStatusEnum seja definido como um enum em TypeScript
  dialogoStatusEnumNome: string;
  endereco: EnderecoDto; // Presume-se que EnderecoDto também seja uma interface TypeScript
  secretariaNome: string;
  cidadaoId: number;
  cidadaoNome: string;
}