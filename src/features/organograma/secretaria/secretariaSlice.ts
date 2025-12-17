import {
  createEntitySlice,
  customAsyncAction,
} from "../../../app/store/baseSlice";
import { getInitialState, getPiActions } from "../../../app/store/baseActions";
import { SecretariaDto } from "../../../model/organograma/secretaria/secretariaDto";
import { CustomEndpoint } from "../../../model/pi/baseDto";
import { RotaInternaDto } from "../../../model/organograma/secretaria/getRotasInternasDto";
import { OrdemHomeDto } from "../../../model/commum/ordemHomeDto";

const controllerName = "Secretaria";

const piActions = getPiActions<
  SecretariaDto,
  SecretariaDto,
  SecretariaDto,
  SecretariaDto
>(controllerName);

const customEndPoints: CustomEndpoint[] = [
  {
    name: 'setOrder',
    path: 'AlterarOrdemHome',
    method: "put",
    type: "array",
  },
  {
    name: "getRotasInternas",
    path: "GetRotasInternas",
    method: "get",
    type: "array",
  },
];

const setOrder = customAsyncAction<
  OrdemHomeDto<string>[],
  OrdemHomeDto<string>[]
>(controllerName, customEndPoints[0])

const getRotasInternas = customAsyncAction<undefined, RotaInternaDto>(
  controllerName,
  customEndPoints[1]
)

const initialState = getInitialState<
  SecretariaDto,
  SecretariaDto,
  SecretariaDto,
  SecretariaDto
>(customEndPoints)

const slice = createEntitySlice<
  SecretariaDto,
  SecretariaDto,
  SecretariaDto,
  SecretariaDto
>(controllerName, customEndPoints, piActions, initialState);

const reducer = slice.reducer;
const actions = {
  ...slice.actions,
  ...piActions,
  setOrder,
  getRotasInternas
};

export { actions, reducer };
