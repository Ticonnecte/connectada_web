import { IBaseDto } from "../../pi/baseDto";
import { UsuarioDto } from "../../usuarios/usuarioDto";

// export interface PrefeituraDto extends IBaseDto<number> {
//   nome: string; // Obrigatório e não pode ser vazio
//   dominio: string; // Obrigatório e não pode ser vazio
//   bucketName?: string;
//   zApiIdInstancia: string;
//   zApiToken: string;
//   zApiClientToken: string;
//   enderecoCompleto?: string;
//   // enderecoId?: endereco;
//   enderecoId?: number;
//   googleMapsApiKey: string;
//   primaryMainColor: string;
//   primaryLightColor: string;
//   primaryDarkColor: string;
//   secondaryMainColor: string;
//   secondaryLightColor: string;
//   secondaryDarkColor: string;
//   extensaoLogoHeader: string;
//   base64LogoHeader: string;
//   extensaoLogoHorizontal: string;
//   base64LogoHorizontal: string;
//   extensaoLogoVertical: string;
//   base64LogoVertical: string;
// }

export interface PrefeituraDto extends IBaseDto<number> {
  admin: UsuarioDto;
  nome: string;
  dominio: string;
  enderecoId?: number;
  enderecoCompleto?: string;
  zApiIdInstancia: string;
  zApiToken: string;
  zApiClientToken: string;
  googleMapsApiKey: string;
  primaryMainColor: string;
  primaryDarkColor: string;
  primaryLightColor: string;
  secondaryMainColor: string;
  secondaryDarkColor: string;
  secondaryLightColor: string;
  facebook?: string;
  youtube?: string;
  instagram?: string;
  site?: string;
  extensaoLogoHeader: string;
  base64LogoHeader: string;
  extensaoLogoHorizontal: string;
  base64LogoHorizontal: string;
  extensaoLogoVertical: string;
  base64LogoVertical: string;
  logoHeaderUrl?: string;
  logoHorizontalUrl?: string;
  logoVerticalUrl?: string;
  bucketName?: string;

  s3Region: string;
}
