import { IBaseDto } from "../../pi/baseDto";

export interface PrefeituraViewDto extends IBaseDto<number> {
  nome: string;
  dominio: string;
  bucketName?: string;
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
  logoHeaderUrl: string;
  logoHorizontalUrl: string;
  logoVerticalUrl: string;
  enderecoCompleto: string;
  enderecoId: number;
}
