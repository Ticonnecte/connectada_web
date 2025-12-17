import { getPiActions, getInitialState } from "../../../app/store/baseActions";
import {
  createEntitySlice,
  customAsyncAction,
} from "../../../app/store/baseSlice";
import { CustomEndpoint } from "../../../model/pi/baseDto";
import { ContainsFilter, SearchResultDto } from "../../../model/pi/search";

import { UsuarioDto } from "../../../model/usuarios/usuarioDto";

const controllerName = "Usuario";

const customEndPoints: CustomEndpoint[] = [
  {
    name: "createAdmin",
    path: "PostAdmin",
    method: "post",
    type: "object",
  },
  {
    name: "adminList",
    path: "GetFilteredAdmin",
    method: "get",
    type: "object",
  },
  {
    name: "updateAdmin",
    path: "UpdateAdmin",
    method: "put",
    type: "object",
  },
];

const postAdmin = customAsyncAction<UsuarioDto, UsuarioDto>(
  controllerName,
  customEndPoints[0]
);

const getFilteredAdmin = customAsyncAction<
  ContainsFilter,
  SearchResultDto<UsuarioDto>
>(controllerName, customEndPoints[1]);

const updateAdmin = customAsyncAction<UsuarioDto, UsuarioDto>(
  controllerName,
  customEndPoints[2]
);
const piActions = getPiActions<UsuarioDto, UsuarioDto, UsuarioDto, UsuarioDto>(
  controllerName
);

const initialState = getInitialState<
  UsuarioDto,
  UsuarioDto,
  UsuarioDto,
  UsuarioDto
>(customEndPoints);

const slice = createEntitySlice<UsuarioDto, UsuarioDto, UsuarioDto, UsuarioDto>(
  controllerName,
  customEndPoints,
  piActions,
  initialState
);

const reducer = slice.reducer;
const actions = {
  ...slice.actions,
  ...piActions,
  postAdmin,
  getFilteredAdmin,
  updateAdmin,
};

export { actions, reducer };
