import { IBaseDto } from "../../pi/baseDto";

export interface SecretariaBaseDto extends IBaseDto<string> {
  nome: string;
  nomeSecreatario: string;
}
