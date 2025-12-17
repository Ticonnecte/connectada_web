import { getPiActions, getInitialState } from "../../app/store/baseActions";
import {
  customAsyncAction,
  createEntitySlice,
} from "../../app/store/baseSlice";
import { CustomEndpoint } from "../../model/pi/baseDto";
import { DetailDto } from "../../model/ubs/detailDto";
import { UbsDto } from "../../model/ubs/ubsDto";

const controllerName = "UnidadeBasicaSaude";

const piActions = getPiActions<UbsDto, UbsDto, UbsDto, UbsDto>(controllerName);

const customEndPoints: CustomEndpoint[] = [
  {
    name: "especialidadeMedica",
    path: "getAllEspecialidadeMedica",
    method: "get",
    type: "array",
  },
  {
    name: "servicoSaude",
    path: "getAllServicoSaude",
    method: "get",
    type: "array",
  },
];

const getAllEspecialidadeMedica = customAsyncAction<undefined, DetailDto>(
  controllerName,
  customEndPoints[0]
);

const getAllServicoSaude = customAsyncAction<undefined, DetailDto>(
  controllerName,
  customEndPoints[1]
);

const initialState = getInitialState<UbsDto, UbsDto, UbsDto, UbsDto>(
  customEndPoints
);

const slice = createEntitySlice<UbsDto, UbsDto, UbsDto, UbsDto>(
  controllerName,
  customEndPoints,
  piActions,
  initialState
);

const reducer = slice.reducer;
const actions = {
  ...slice.actions,
  ...piActions,
  getAllEspecialidadeMedica,
  getAllServicoSaude,
};

export { actions, reducer };
