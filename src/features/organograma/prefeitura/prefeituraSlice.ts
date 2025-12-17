import {
  createEntitySlice,
  customAsyncAction,
} from "../../../app/store/baseSlice";
import { getInitialState, getPiActions } from "../../../app/store/baseActions";
import { CustomEndpoint } from "../../../model/pi/baseDto";
import { PrefeituraDto } from "../../../model/organograma/prefeitura/prefeituraDto";
import { ZApiStatusInstanceDto } from "../../../model/zApi/zApiStatusInstanceDto";
import { ZApiQrCode64ResultDto } from "../../../model/zApi/zApiQrCode64ResultDto";
import { IPiLookupModel } from "../../../model/pi/search";
import { RedesSociaisDto } from "../../../model/minhaCidade/redesSociais/redesSociaisDto";
import { PrefeituraViewDto } from "../../../model/organograma/prefeitura/prefeituraViewDto";

const controllerName = "Prefeitura";

const customEndPoints: CustomEndpoint[] = [
  {
    name: "qrCode",
    path: "GetQrCodeZApi",
    method: "get",
    type: "object",
  },

  {
    name: "disconnect",
    path: "DisconnectZApi",
    method: "get",
    type: "boolean",
  },

  {
    name: "isConnected",
    path: "IsConnectedZApi",
    method: "get",
    type: "boolean",
  },

  {
    name: "status",
    path: "GetStatusZApi",
    method: "get",
    type: "object",
  },

  {
    name: "getUsersWhastappEnabled",
    path: "getUsersWhastappEnabled",
    method: "get",
    type: "array",
  },

  {
    name: "getRedesSociais",
    path: "getRedesSociais",
    method: "get",
    type: "object",
  },

  {
    name: "putRedesSociais",
    path: "putRedesSociais",
    method: "put",
    type: "object",
  },

  {
    name: "getS3Regions",
    path: "getS3Regions",
    method: "get",
    type: "array",
  },
];

const getQrCode = customAsyncAction<undefined, ZApiQrCode64ResultDto>(
  controllerName,
  customEndPoints[0]
);
const disconnect = customAsyncAction<undefined, boolean>(
  controllerName,
  customEndPoints[1]
);
const isConnected = customAsyncAction<undefined, boolean>(
  controllerName,
  customEndPoints[2]
);
const getStatus = customAsyncAction<undefined, ZApiStatusInstanceDto>(
  controllerName,
  customEndPoints[3]
);

const GetUsersWhastappEnabled = customAsyncAction<
  undefined,
  IPiLookupModel<number>
>(controllerName, customEndPoints[4]);

const getRedesSociais = customAsyncAction<undefined, RedesSociaisDto>(
  controllerName,
  customEndPoints[5]
);

const putRedesSociais = customAsyncAction<RedesSociaisDto, RedesSociaisDto>(
  controllerName,
  customEndPoints[6]
);

const getS3Regions = customAsyncAction<undefined, IPiLookupModel<string>>(
  controllerName,
  customEndPoints[7]
);

const piActions = getPiActions<
  PrefeituraViewDto,
  PrefeituraDto,
  PrefeituraDto,
  PrefeituraDto
>(controllerName);

const initialState = getInitialState<
  PrefeituraViewDto,
  PrefeituraDto,
  PrefeituraDto,
  PrefeituraDto
>([]);

const slice = createEntitySlice<
  PrefeituraViewDto,
  PrefeituraDto,
  PrefeituraDto,
  PrefeituraDto
>(controllerName, customEndPoints, piActions, initialState);

const reducer = slice.reducer;
const actions = {
  ...slice.actions,
  ...piActions,
  getQrCode,
  disconnect,
  isConnected,
  getStatus,
  GetUsersWhastappEnabled,
  getRedesSociais,
  putRedesSociais,
  getS3Regions,
};

export { actions, reducer };
