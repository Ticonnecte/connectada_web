import { IBaseDto } from "../../pi/baseDto";

// export interface SecretariaDto extends SecretariaBaseDto {
//   extensaoImg: string;
//   base64Img: string;
// }

export interface SecretariaDto extends IBaseDto<string> {
  iconeNome: string;
  ordemHome?: number;
  nome: string;
  nomeSecretario: string;
  isActive: boolean;
  secretariaMenuList: SecretariaMenuList[];
}

export interface SecretariaMenuList extends IBaseDto<SecretariaMenuKey> {
  secretariaId?: string;
  ordemIdx: number;
  iconeNome: string;
  titulo: string;
  secretariaNome?: string;
  isActive: boolean;
  rotaTipoEnum?: number;
  rotaTipoEnumNome?: string;
  rotaInternaId?: number;
  path?: string;
}

export interface SecretariaMenuKey {
  SecretariaId: string;
  OrdemIdx: number;
}
