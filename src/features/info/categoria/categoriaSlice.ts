import {
  createEntitySlice,
  customAsyncAction,
} from "../../../app/store/baseSlice";
import { getInitialState, getPiActions } from "../../../app/store/baseActions";

import { CustomEndpoint } from "../../../model/pi/baseDto";
import { IPiLookupModel } from "../../../model/pi/search";
import { CategoriaInfoDto } from "../../../model/info/categoriaInfoDto";

const controllerName = "Categoria";

const piActions = getPiActions<
  CategoriaInfoDto,
  CategoriaInfoDto,
  CategoriaInfoDto,
  CategoriaInfoDto
>(controllerName);
const customEndPoints: CustomEndpoint[] = [
  {
    name: "categoriaOptions",
    path: "GetOptions",
    method: "get",
    type: "array",
  },
];

const getOptions = customAsyncAction<undefined, IPiLookupModel<number>[]>(
  controllerName,
  customEndPoints[0]
);
const initialState = getInitialState<
  CategoriaInfoDto,
  CategoriaInfoDto,
  CategoriaInfoDto,
  CategoriaInfoDto
>([]);
const slice = createEntitySlice<
  CategoriaInfoDto,
  CategoriaInfoDto,
  CategoriaInfoDto,
  CategoriaInfoDto
>(controllerName, [...customEndPoints], piActions, initialState);
const reducer = slice.reducer;
const actions = { ...slice.actions, ...piActions, getOptions };

export { actions, reducer };
