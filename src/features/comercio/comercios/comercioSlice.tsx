import { getPiActions, getInitialState } from "../../../app/store/baseActions";
import {
  customAsyncAction,
  createEntitySlice,
} from "../../../app/store/baseSlice";
import { ComercioDto } from "../../../model/comercio/comercioDto";
import { CustomEndpoint } from "../../../model/pi/baseDto";

const controllerName = "Comercio";

const piActions = getPiActions<
  ComercioDto,
  ComercioDto,
  ComercioDto,
  ComercioDto
>(controllerName);

const customEndPoints: CustomEndpoint[] = [
  {
    name: "listAll",
    path: "GetAll",
    method: "get",
    type: "array",
  },
];

const getAll = customAsyncAction<undefined, ComercioDto>(
  controllerName,
  customEndPoints[0]
);

const initialState = getInitialState<
  ComercioDto,
  ComercioDto,
  ComercioDto,
  ComercioDto
>(customEndPoints);

const slice = createEntitySlice<
  ComercioDto,
  ComercioDto,
  ComercioDto,
  ComercioDto
>(controllerName, customEndPoints, piActions, initialState);

const reducer = slice.reducer;
const actions = {
  ...slice.actions,
  ...piActions,
  getAll,
};

export { actions, reducer };
