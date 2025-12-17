import { getPiActions, getInitialState } from "../../../app/store/baseActions";
import { createEntitySlice } from "../../../app/store/baseSlice";
import { PesquisaDto } from "../../../model/comunicacao/pesquisa/pesquisaDto";

const controllerName = "Pesquisa";

const piActions = getPiActions<
  PesquisaDto,
  PesquisaDto,
  PesquisaDto,
  PesquisaDto
>(controllerName);

const initialState = getInitialState<
  PesquisaDto,
  PesquisaDto,
  PesquisaDto,
  PesquisaDto
>([]);
const slice = createEntitySlice<
  PesquisaDto,
  PesquisaDto,
  PesquisaDto,
  PesquisaDto
>(controllerName, [], piActions, initialState);

const reducer = slice.reducer;
const actions = { ...slice.actions, ...piActions };

export { actions, reducer };
