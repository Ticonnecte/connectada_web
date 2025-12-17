import { getPiActions, getInitialState } from "../../../app/store/baseActions";
import { createEntitySlice } from "../../../app/store/baseSlice";

import { FuncionarioDto } from "../../../model/funcionario/funcionarioDto";

const controllerName = "Funcionario";

const piActions = getPiActions<
  FuncionarioDto,
  FuncionarioDto,
  FuncionarioDto,
  FuncionarioDto
>(controllerName);

const initialState = getInitialState<
  FuncionarioDto,
  FuncionarioDto,
  FuncionarioDto,
  FuncionarioDto
>([]);
const slice = createEntitySlice<
  FuncionarioDto,
  FuncionarioDto,
  FuncionarioDto,
  FuncionarioDto
>(controllerName, [], piActions, initialState);

const reducer = slice.reducer;
const actions = { ...slice.actions, ...piActions };

export { actions, reducer };
