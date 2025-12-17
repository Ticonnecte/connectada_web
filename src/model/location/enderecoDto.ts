import { IBaseDto } from "../pi/baseDto"
import { LocationDto } from "./location"

export interface EnderecoDto extends IBaseDto<number> {
  rua: string
  numero: string
  complemento?: string
  bairro: string
  cep: string
  enderecoCompleto: string
  coordenadas: LocationDto
  googleMapsPlaceId?: string
  cidadeId: number
  cidadeNome: string
  estadoSigla: string
}