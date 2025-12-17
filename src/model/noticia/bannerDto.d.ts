import { MultiTenancy } from "../pi/baseDto";
import { BannerTipoEnum } from "../enum/BannerTipoEnum";

export interface Banner extends MultiTenancy<string> {
  nome: string = "";
  descricao: string = "";
  estaNaHome: boolean = false;
  rotaTipoEnum: BannerTipoEnum = 1;
  path?: string = "";
  rotaInternaId?: number | undefined = 1;
  extensaoImg?: string = "";
  base64Img?: string = "";
}
