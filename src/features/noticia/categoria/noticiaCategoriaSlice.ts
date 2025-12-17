import { CategoriaNoticia } from '../../../model/noticia/categoriaDto'
import { getPiActions,getInitialState} from '../../../app/store/baseActions'
import { createEntitySlice } from '../../../app/store/baseSlice';


const controllerName = 'noticiaCategoria'

const piActions = getPiActions<CategoriaNoticia, CategoriaNoticia, CategoriaNoticia, CategoriaNoticia>(controllerName, "Categoria de Notícia")

const initialState = getInitialState<CategoriaNoticia, CategoriaNoticia, CategoriaNoticia, CategoriaNoticia>([]) 
const slice = createEntitySlice<CategoriaNoticia, CategoriaNoticia, CategoriaNoticia, CategoriaNoticia>(
    controllerName,
    [],
    piActions,
    initialState
  )
//const slice = createEntitySlice<CategoriaNoticia, CategoriaNoticia>(controllerName, new StateReducer<CategoriaNoticia, CategoriaNoticia>({}), {}, piActions)

const reducer = slice.reducer
const actions = { ...slice.actions, ...piActions }
//const actions = { ...piActions }

export { actions, reducer }