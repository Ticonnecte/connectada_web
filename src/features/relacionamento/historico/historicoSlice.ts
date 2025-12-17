import { createEntitySlice, customAsyncAction } from '../../../app/store/baseSlice';
import { getInitialState, getPiActions } from '../../../app/store/baseActions';
import { HistDialogoContainsFilter, HistoricoDialogoFullViewDto } from '../../../model/relacionamento/historico/historicoDialogoFullViewDto';
import { CustomEndpoint } from '../../../model/pi/baseDto';
import { SearchResultDto } from '../../../model/pi/search';

const controllerName = 'HistoricoDialogo'

const piActions = getPiActions<HistoricoDialogoFullViewDto, any, any, any>(controllerName)
const customEndPoints : CustomEndpoint[] = [{
    name: 'listByDialogo',
    path: 'GetFilteredByDialogo',
    method: 'get',
    type: 'object'
  }]
const getListByDialogo = customAsyncAction<HistDialogoContainsFilter, SearchResultDto<HistoricoDialogoFullViewDto>>(controllerName, customEndPoints[0])
const initialState = getInitialState<HistoricoDialogoFullViewDto, any, any, any>([]) 
const slice = createEntitySlice<HistoricoDialogoFullViewDto, any, any, any>(
    controllerName,
    customEndPoints,
    piActions,
    initialState
  )
  const reducer = slice.reducer;
  const actions = { ...slice.actions, ...piActions, getListByDialogo }
  
  export { actions, reducer };