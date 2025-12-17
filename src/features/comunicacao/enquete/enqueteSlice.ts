import { getPiActions, getInitialState } from "../../../app/store/baseActions";
import {
  createEntitySlice,
  customAsyncAction,
} from "../../../app/store/baseSlice";
import { EnqueteDto } from "../../../model/comunicacao/enquete/enqueteDto";
import { EnqueteResultadoDto } from "../../../model/comunicacao/enquete/enqueteResultadoDto";
import { CustomEndpoint } from "../../../model/pi/baseDto";

const controllerName = "Enquete";

const piActions = getPiActions<EnqueteDto, EnqueteDto, EnqueteDto, EnqueteDto>(
  controllerName
);

const customEndPoints: CustomEndpoint[] = [
  {
    name: "getResultado",
    path: "GetResultado",
    method: "get",
    type: "array",
  },
];

const getResultado = customAsyncAction<{ id: number }, EnqueteResultadoDto>(
  controllerName,
  customEndPoints[0]
);

const initialState = getInitialState<
  EnqueteDto,
  EnqueteDto,
  EnqueteDto,
  EnqueteDto
>([]);

const slice = createEntitySlice<EnqueteDto, EnqueteDto, EnqueteDto, EnqueteDto>(
  controllerName,
  [],
  piActions,
  initialState
);

const reducer = slice.reducer;
const actions = { ...slice.actions, ...piActions, getResultado };

export { actions, reducer };
