import { createEntitySlice } from '../../app/store/baseSlice';
import { getInitialState, getPiActions } from '../../app/store/baseActions';
import { CVViewDto } from '../../model/emprego/CVViewDto ';
import { CVDto } from '../../model/emprego/CVDto';

const controllerName = 'CV';

const piActions = getPiActions<CVViewDto, CVDto, CVDto, CVDto>(controllerName)
// const customEndPoints : CustomEndpoint[] = [{
//     name: 'rotasInternas',
//     path: 'GetRotasInternas',
//     method: 'get',
//     type: 'array'
//   }]
//const getRotasInternas = customAsyncAction<undefined,RotaInternaDto>(controllerName, customEndPoints[0])
const initialState = getInitialState<CVViewDto, CVDto, CVDto, CVDto>([]) 
const slice = createEntitySlice<CVViewDto, CVDto, CVDto, CVDto>(
    controllerName,
    [],
    piActions,
    initialState
  )
  const reducer = slice.reducer;
  const actions = { ...slice.actions, ...piActions }
  
  export { actions, reducer };