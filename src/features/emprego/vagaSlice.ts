import { createEntitySlice } from '../../app/store/baseSlice';
import { getInitialState, getPiActions } from '../../app/store/baseActions';
import { OfertaVagaBaseDto } from '../../model/emprego/ofertaVagaBaseDto';
import { OfertaVagaDto } from '../../model/emprego/ofertaVagaDto';

const controllerName = 'OfertaVaga';

const piActions = getPiActions<OfertaVagaBaseDto, OfertaVagaDto, OfertaVagaDto, OfertaVagaDto>(controllerName, "Vaga")

const initialState = getInitialState<OfertaVagaBaseDto, OfertaVagaDto, OfertaVagaDto, OfertaVagaDto>([]) 
const slice = createEntitySlice<OfertaVagaBaseDto, OfertaVagaDto, OfertaVagaDto, OfertaVagaDto>(
    controllerName,
    [],
    piActions,
    initialState
  )
  
  const reducer = slice.reducer
  const actions = { ...slice.actions, ...piActions }
  
  export { actions, reducer }