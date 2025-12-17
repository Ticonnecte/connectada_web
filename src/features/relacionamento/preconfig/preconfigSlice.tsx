import { getPiActions, getInitialState } from "../../../app/store/baseActions";
import {
  customAsyncAction,
  createEntitySlice,
} from "../../../app/store/baseSlice";
import { CustomEndpoint } from "../../../model/pi/baseDto";
import { DialogoPreConfigDto } from "../../../model/relacionamento/dialogo/dialogoPreConfigDto";

const controllerName = "DialogoPreConfig";

const piActions = getPiActions<
  DialogoPreConfigDto,
  DialogoPreConfigDto,
  DialogoPreConfigDto,
  DialogoPreConfigDto
>(controllerName);

const customEndPoints: CustomEndpoint[] = [
  {
    name: "listAll",
    path: "GetAll",
    method: "get",
    type: "array",
  },
];

const getAll = customAsyncAction<undefined, DialogoPreConfigDto>(
  controllerName,
  customEndPoints[0]
);

const initialState = getInitialState<
  DialogoPreConfigDto,
  DialogoPreConfigDto,
  DialogoPreConfigDto,
  DialogoPreConfigDto
>(customEndPoints);

const slice = createEntitySlice<
  DialogoPreConfigDto,
  DialogoPreConfigDto,
  DialogoPreConfigDto,
  DialogoPreConfigDto
>(controllerName, customEndPoints, piActions, initialState);

const reducer = slice.reducer;
const actions = {
  ...slice.actions,
  ...piActions,
  getAll,
};

export { actions, reducer };
