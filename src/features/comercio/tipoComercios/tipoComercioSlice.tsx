import {
  createEntitySlice,
  customAsyncAction,
} from "../../../app/store/baseSlice";
import { getInitialState, getPiActions } from "../../../app/store/baseActions";
import { TipoComercioDto } from "../../../model/tipoComercio/tipoComercioDto";
import { CustomEndpoint } from "../../../model/pi/baseDto";
import { OrdemHomeDto } from "../../../model/commum/ordemHomeDto";

const controllerName = "TipoComercio";

const piActions = getPiActions<
  TipoComercioDto,
  TipoComercioDto,
  TipoComercioDto,
  TipoComercioDto
>(controllerName);
const customEndPoints: CustomEndpoint[] = [
  {
    name: "setOrder",
    path: "AlterarOrdemHome",
    method: "put",
    type: "array",
  },
];
const setOrder = customAsyncAction<
  OrdemHomeDto<number>[],
  OrdemHomeDto<number>[]
>(controllerName, customEndPoints[0]);
const initialState = getInitialState<
  TipoComercioDto,
  TipoComercioDto,
  TipoComercioDto,
  TipoComercioDto
>([]);
const slice = createEntitySlice<
  TipoComercioDto,
  TipoComercioDto,
  TipoComercioDto,
  TipoComercioDto
>(controllerName, [...customEndPoints], piActions, initialState);
const reducer = slice.reducer;
const actions = { ...slice.actions, ...piActions, setOrder };

export { actions, reducer };
