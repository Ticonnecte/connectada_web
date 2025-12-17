import { IBaseDto } from "../../pi/baseDto";
import { UsuarioDto } from "../../usuarios/usuarioDto";

export interface PrefeituraPostDto extends IBaseDto<number> {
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
  // s3AccessKeySecret: string;
  // s3AccessKeyId: string;
  s3Region: string;
}
