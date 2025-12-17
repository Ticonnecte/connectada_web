import { createEntitySlice, customAsyncAction } from '../../../app/store/baseSlice';
import { getInitialState, getPiActions } from '../../../app/store/baseActions';
import { DialogoSimpleDto } from '../../../model/relacionamento/dialogo/dialogoSimpleDto';
import { DialogoViewDto } from '../../../model/relacionamento/dialogo/dialogoViewDto';
import { DialogoDto } from '../../../model/relacionamento/dialogo/dialogoDto';
import { CustomEndpoint } from '../../../model/pi/baseDto';
import { ContainsFilter, SearchResultDto } from '../../../model/pi/search';

const controllerName = 'Dialogo'

const piActions = getPiActions<DialogoSimpleDto, DialogoViewDto, DialogoDto, DialogoDto>(controllerName)
const customEndPoints : CustomEndpoint[] = [{
    name: 'listPlus',
    path: 'GetFilteredPlus',
    method: 'get',
    type: 'object'
  }]
const getFilteredPlus = customAsyncAction<ContainsFilter, SearchResultDto<DialogoViewDto>>(controllerName, customEndPoints[0])
const initialState = getInitialState<DialogoSimpleDto, DialogoViewDto, DialogoDto, DialogoDto>(customEndPoints) 
const slice = createEntitySlice<DialogoSimpleDto, DialogoViewDto, DialogoDto, DialogoDto>(
    controllerName,
    customEndPoints,
    piActions,
    initialState
  )
  const reducer = slice.reducer;
  const actions = { ...slice.actions, ...piActions, getFilteredPlus }
  
  export { actions, reducer };