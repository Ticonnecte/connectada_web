import { getPiActions, getInitialState } from "../../../app/store/baseActions";
import { createEntitySlice } from "../../../app/store/baseSlice";
import { InfoDto } from "../../../model/info/infoDto";

const controllerName = "Info";

const piActions = getPiActions<InfoDto, InfoDto, InfoDto, InfoDto>(
  controllerName
);

const initialState = getInitialState<InfoDto, InfoDto, InfoDto, InfoDto>([]);
const slice = createEntitySlice<InfoDto, InfoDto, InfoDto, InfoDto>(
  controllerName,
  [],
  piActions,
  initialState
);

const reducer = slice.reducer;
const actions = { ...slice.actions, ...piActions };

export { actions, reducer };
