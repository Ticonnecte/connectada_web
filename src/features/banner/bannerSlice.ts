import { createEntitySlice, customAsyncAction } from '../../app/store/baseSlice';
import { getInitialState, getPiActions } from '../../app/store/baseActions';
import { Banner } from '../../model/noticia/bannerDto';
import { BannerViewDto } from '../../model/banner/bannerViewDto';
import { RotaInternaDto } from '../../model/banner/rotaInternaDto';
import { CustomEndpoint } from '../../model/pi/baseDto';

const controllerName = 'Banner';

const piActions = getPiActions<BannerViewDto, BannerViewDto, Banner,Banner>(controllerName)
const customEndPoints : CustomEndpoint[] = [{
    name: 'rotasInternas',
    path: 'GetRotasInternas',
    method: 'get',
    type: 'array'
  }]
const getRotasInternas = customAsyncAction<undefined,RotaInternaDto>(controllerName, customEndPoints[0])
const initialState = getInitialState<BannerViewDto, BannerViewDto, Banner, Banner>(customEndPoints) 
const slice = createEntitySlice<BannerViewDto, BannerViewDto, Banner, Banner>(
    controllerName,
    customEndPoints,
    piActions,
    initialState
  )
  const reducer = slice.reducer;
  const actions = { ...slice.actions, ...piActions, getRotasInternas }
  
  export { actions, reducer };