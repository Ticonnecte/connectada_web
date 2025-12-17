// rootReducer.ts
import { combineReducers } from "@reduxjs/toolkit";
import {
  actions as authActions,
  reducer as authReducer,
} from "../../features/auth/authSlice";
// import { actions as notificationActions, reducer as notificationReducer } from './notificationSlice'
// import { actions as routerActions, reducer as routerReducer } from '../router/routerSlice'
import {
  actions as appActions,
  reducer as appReducer,
} from "../store/appSlice";
import {
  actions as categoriaActions,
  reducer as categoriaReducer,
} from "../../features/noticia/categoria/noticiaCategoriaSlice";
import {
  actions as noticiaActions,
  reducer as noticiaReducer,
} from "../../features/noticia/noticia/noticiaSlice";
import {
  actions as bannerActions,
  reducer as bannerReducer,
} from "../../features/banner/bannerSlice";
import {
  actions as vagaActions,
  reducer as vagaReducer,
} from "../../features/emprego/vagaSlice";
import {
  actions as waActions,
  reducer as wapiReducer,
} from "../../features/organograma/prefeitura/prefeituraSlice";
import {
  actions as cvActions,
  reducer as cvReducer,
} from "../../features/emprego/cvSlice";
import {
  actions as secretariaActions,
  reducer as secretariaReducer,
} from "../../features/organograma/secretaria/secretariaSlice";
import {
  actions as dialogoActions,
  reducer as dialogoReducer,
} from "../../features/relacionamento/dialogo/dialogoSlice";
import {
  actions as histDialogoActions,
  reducer as histDialogoReducer,
} from "../../features/relacionamento/historico/historicoSlice";
import {
  actions as notificationActions,
  reducer as notificationReducer,
} from "./notificationSlice";

import {
  actions as notificacaoActions,
  reducer as notificacaoReducer,
} from "../../features/notificacao/notificacaoSlice";

import {
  actions as notificacaoUnicastActions,
  reducer as notificacaoUnicastReducer,
} from "../../features/notificacao/notificacaoUnicast";

import {
  actions as notificacaoBroadcastActions,
  reducer as notificacaoBroadcastReducer,
} from "../../features/notificacao/notificacaoBroadcast";

import {
  actions as pesquisaActions,
  reducer as pesquisaReducer,
} from "../../features/comunicacao/pesquisa/pesquisaSlice";

import {
  actions as enqueteActions,
  reducer as enqueteReducer,
} from "../../features/comunicacao/enquete/enqueteSlice";

import {
  actions as dialogoPreConfigActions,
  reducer as dialogoPreConfigReducer,
} from "../../features/relacionamento/preconfig/preconfigSlice";

import {
  actions as tipoComercioActions,
  reducer as tipoComercioReducer,
} from "../../features/comercio/tipoComercios/tipoComercioSlice";

import {
  actions as agendaCulturalActions,
  reducer as agendaCulturalReducer,
} from "../../features/comunicacao/agendaCultural/agendaSlice";

import {
  actions as enderecoActions,
  reducer as enderecoReducer,
} from "../../features/organograma/prefeitura/enderecoSlice";

import {
  actions as funcionarioActions,
  reducer as funcionarioReducer,
} from "../../features/funcionario/funcionario/funcionarioSlice";

import {
  actions as adminActions,
  reducer as adminReducer,
} from "../../features/funcionario/admin/adminSlice";
import {
  actions as categoriaInfoActions,
  reducer as categoriaInfoReducer,
} from "../../features/info/categoria/categoriaSlice";

import {
  actions as changePasswordActions,
  reducer as changePasswordReducer,
} from "../../features/auth/password/changePasswordSlice";

import {
  actions as infoActions,
  reducer as infoReducer,
} from "../../features/info/info/infoSlice";
import {
  actions as comercioActions,
  reducer as comercioReducer,
} from "../../features/comercio/comercios/comercioSlice";
import {
  actions as ubsActions,
  reducer as ubsReducer,
} from "../../features/ubs/ubsSlice";

export class actions {
  static categoriaInfo = categoriaInfoActions;
  static auth = authActions;
  static app = appActions;
  static notification = notificationActions;
  static categoria = categoriaActions;
  static noticia = noticiaActions;
  static banner = bannerActions;
  static vaga = vagaActions;
  static wa = waActions;
  static cv = cvActions;
  static secretaria = secretariaActions;
  static dialogo = dialogoActions;
  static histDialogo = histDialogoActions;
  static notificacao = notificacaoActions;
  static pesquisa = pesquisaActions;
  static enquete = enqueteActions;
  static notificacaoUnicast = notificacaoUnicastActions;
  static notificacaoBroadcast = notificacaoBroadcastActions;
  static dialogoPreConfig = dialogoPreConfigActions;
  static tipoComercio = tipoComercioActions;
  static agendaCultural = agendaCulturalActions;
  static endereco = enderecoActions;
  static funcionario = funcionarioActions;
  static admin = adminActions;
  static changePassword = changePasswordActions;
  static info = infoActions;
  static comercio = comercioActions;
  static ubs = ubsActions;
}

const rootReducer = combineReducers({
  auth: authReducer,
  app: appReducer,
  notification: notificationReducer,
  categoria: categoriaReducer,
  categoriaInfo: categoriaInfoReducer,
  noticia: noticiaReducer,
  banner: bannerReducer,
  vaga: vagaReducer,
  wa: wapiReducer,
  cv: cvReducer,
  secretaria: secretariaReducer,
  dialogo: dialogoReducer,
  histDialogo: histDialogoReducer,
  notificacao: notificacaoReducer,
  pesquisa: pesquisaReducer,
  enquete: enqueteReducer,
  notificacaoBroadcast: notificacaoBroadcastReducer,
  notificacaoUnicast: notificacaoUnicastReducer,
  dialogoPreConfig: dialogoPreConfigReducer,
  tipoComercio: tipoComercioReducer,
  agendaCultural: agendaCulturalReducer,
  endereco: enderecoReducer,
  funcionario: funcionarioReducer,
  admin: adminReducer,
  changePassword: changePasswordReducer,
  info: infoReducer,
  comercio: comercioReducer,
  ubs: ubsReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;
