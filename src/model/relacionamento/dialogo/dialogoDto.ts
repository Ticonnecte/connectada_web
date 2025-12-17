import { DialogoBaseDto } from "./dialogoBaseDto";

export interface DialogoDto extends DialogoBaseDto {
  extensaoImg: string
  base64Img: string
  enderecoId: number
}