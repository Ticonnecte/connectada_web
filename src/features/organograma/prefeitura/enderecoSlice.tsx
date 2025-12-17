import {
  createEntitySlice,
  customAsyncAction,
} from "../../../app/store/baseSlice";
import { getInitialState, getPiActions } from "../../../app/store/baseActions";
import { CustomEndpoint } from "../../../model/pi/baseDto";

import { PlaceAutoCompleteRequestDto } from "../../../model/endereco/PlaceAutoCompleteRequestDto";
import { LocationDto } from "../../../model/location/location";
import { SelectPlaceDto } from "../../../model/endereco/selectPlaceDto";
import { EnderecoDto } from "../../../model/location/enderecoDto";

const controllerName = "Endereco";

const customEndPoints: CustomEndpoint[] = [
  {
    name: "placeAutoComplete",
    path: "PlaceAutoComplete",
    method: "post",
    type: "object",
  },
  {
    name: "selectPlaceByCoordinates",
    path: "SelectPlaceByCoordinates",
    method: "post",
    type: "object",
  },
  {
    name: "selectPlaceByGPlaceId",
    path: "selectPlaceByGPlaceId",
    method: "post",
    type: "object",
  },
];

const placeAutoComplete = customAsyncAction<
  PlaceAutoCompleteRequestDto,
  PlaceAutoCompleteRequestDto
>(controllerName, customEndPoints[0]);

const selectPlaceByCoordinates = customAsyncAction<LocationDto, LocationDto>(
  controllerName,
  customEndPoints[1]
);
const selectPlaceByGPlaceId = customAsyncAction<SelectPlaceDto, SelectPlaceDto>(
  controllerName,
  customEndPoints[2]
);

const piActions = getPiActions<
  EnderecoDto, //Mudar primeiros para EnderecoDto
  EnderecoDto,
  EnderecoDto,
  EnderecoDto
>(controllerName);

const initialState = getInitialState<
  EnderecoDto,
  EnderecoDto,
  EnderecoDto,
  EnderecoDto
>([]);

const slice = createEntitySlice<
  EnderecoDto,
  EnderecoDto,
  EnderecoDto,
  EnderecoDto
>(controllerName, customEndPoints, piActions, initialState);

const reducer = slice.reducer;
const actions = {
  ...slice.actions,
  ...piActions,
  placeAutoComplete,
  selectPlaceByCoordinates,
  selectPlaceByGPlaceId,
};

export { actions, reducer };
