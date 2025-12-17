import { createEntitySlice } from '../../../app/store/baseSlice';
import { getInitialState, getPiActions } from '../../../app/store/baseActions';
import { Noticia } from '../../../model/noticia/noticiaDto';

const controllerName = 'noticia';

const piActions = getPiActions<Noticia, Noticia, Noticia, Noticia>(controllerName, "Notícia")

const initialState = getInitialState<Noticia, Noticia, Noticia, Noticia>([]) 
const slice = createEntitySlice<Noticia, Noticia, Noticia, Noticia>(
    controllerName,
    [],
    piActions,
    initialState
  )
  
  const reducer = slice.reducer;
  const actions = { ...slice.actions, ...piActions }; // Inclui a ação `clear`
  
  export { actions, reducer };