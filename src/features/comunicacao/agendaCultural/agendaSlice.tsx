import { getPiActions, getInitialState } from "../../../app/store/baseActions";
import { createEntitySlice } from "../../../app/store/baseSlice";
import { AgendaCulturalDto } from "../../../model/comunicacao/agenda/agendaDto";

const controllerName = "AgendaCultural";

const piActions = getPiActions<
  AgendaCulturalDto,
  AgendaCulturalDto,
  AgendaCulturalDto,
  AgendaCulturalDto
>(controllerName);

const initialState = getInitialState<
  AgendaCulturalDto,
  AgendaCulturalDto,
  AgendaCulturalDto,
  AgendaCulturalDto
>([]);
const slice = createEntitySlice<
  AgendaCulturalDto,
  AgendaCulturalDto,
  AgendaCulturalDto,
  AgendaCulturalDto
>(controllerName, [], piActions, initialState);

const reducer = slice.reducer;
const actions = { ...slice.actions, ...piActions };

export { actions, reducer };
