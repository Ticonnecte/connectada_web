import { MultiTenancy } from "../pi/baseDto";
import { BannerTipoEnum } from "../enum/BannerTipoEnum";

export interface BannerViewDto extends MultiTenancy<string> {
  nome: string;
  descricao: string;
  estaNaHome: boolean;
  rotaTipoEnum: BannerTipoEnum;
  rotaTipoEnumNome: string;
  imagemUrl: string;
  path?: string;
  dhUltimoUpdate: string;
  ultimoEditor: string;
}
