import { AsyncThunk, ThunkDispatch, UnknownAction } from '@reduxjs/toolkit'
import { CustomEndpoint, IBaseDto, Tkey } from '../../model/pi/baseDto'
import { ContainsFilter, SearchOptions, SearchResultDto } from '../../model/pi/search'
import { createAsyncAction, deleteAsyncAction, getAsyncAction, getFilteredAsyncAction, getPageAsyncAction, updateAsyncAction } from './baseSlice'

export type BaseActions = 'create' | 'get' | 'getFiltered' | 'getPage' | 'update' | 'delete'
export interface IPropValue{
  propName: string
  value: unknown
}

export interface IStateReducer<TView extends IBaseDto<Tkey>, TOne extends IBaseDto<Tkey>, TEntity extends IBaseDto<Tkey> | unknown, TUpdate extends IBaseDto<Tkey> | unknown> extends Record<string, any> {
  list: TView[]
  itemCount: number
  totalRows: number
  loading: boolean
  getMoreLoading: boolean
  noMore: boolean
  error: string | null
  status: number
  entity: TOne | TEntity | TUpdate | null
  //custom?: Record<string, any>
}

export const getInitialState = <TView extends IBaseDto<Tkey>, TOne extends IBaseDto<Tkey>, TEntity extends IBaseDto<Tkey>, TUpdate extends IBaseDto<Tkey>>(customEndPoints: CustomEndpoint[]): IStateReducer<TView, TOne, TEntity, TUpdate> => {
  let state: IStateReducer<TView, TOne, TEntity, TUpdate > =  {
    list: [],
    itemCount: 0,
    loading: false,
    getMoreLoading: false,
    noMore: false,
    error: '',
    entity: null,
    status: -1
    //custom: {}
    ,
    totalRows: 0
  }

  customEndPoints.forEach(custom => {
    switch(custom.type) {
      case 'array':
        state[custom.name] = []
        break
      case 'object':
        state[custom.name] = null
        break
    }
    state[`${custom.name}Loading`] = false
    state[`${custom.name}Status`] = -1
  })
  return state
}
export interface PiThunkApiConfig<TView extends IBaseDto<Tkey>, TOne extends IBaseDto<Tkey>, TEntity extends IBaseDto<Tkey> | unknown, TUpdate extends IBaseDto<Tkey> | unknown> {
  //state: RootState
  //dispatch: ThunkDispatch<TState, undefined, any> & Dispatch<any>;
  state?: IStateReducer<TView, TOne, TEntity, TUpdate>
  dispatch?: ThunkDispatch<IStateReducer<TView, TOne, TEntity, TUpdate>, unknown, UnknownAction>;
  extra?: unknown;
  rejectValue?: unknown;
  serializedErrorType?: unknown;
  pendingMeta?: unknown;
  fulfilledMeta?: unknown;
  rejectedMeta?: unknown;
  // dispatch: AppDispatch
  // rejectValue: AxiosError;
  // fulfilledMeta?: unknown;
  // pendingMeta?: unknown;
  // rejectedMeta?: unknown;
}

export type PiAsyncThunk<TView extends IBaseDto<Tkey>, TOne extends IBaseDto<Tkey>, TEntity extends IBaseDto<Tkey>, TUpdate extends IBaseDto<Tkey>> = AsyncThunk<
  TEntity | TEntity[] | TUpdate | SearchResultDto<TEntity>, 
  TEntity | TUpdate | Tkey | ContainsFilter | SearchOptions,
  PiThunkApiConfig<TView, TOne, TEntity, TUpdate>
>

export type PiCreateAsyncThunk<TView extends IBaseDto<Tkey>, TOne extends IBaseDto<Tkey>, TEntity extends IBaseDto<Tkey>, TUpdate extends IBaseDto<Tkey>> = AsyncThunk<
  TEntity, 
  TEntity,
  PiThunkApiConfig<TView, TOne, TEntity, TUpdate>
>

export type PiGetAsyncThunk<TView extends IBaseDto<Tkey>, TOne extends IBaseDto<Tkey>, TEntity extends IBaseDto<Tkey>, TUpdate extends IBaseDto<Tkey>> = AsyncThunk<
  TEntity, 
  Tkey,
  PiThunkApiConfig<TView, TOne, TEntity, TUpdate>
>

export type PiGetFilteredAsyncThunk<TView extends IBaseDto<Tkey>, TOne extends IBaseDto<Tkey>, TEntity extends IBaseDto<Tkey> | unknown, TUpdate extends IBaseDto<Tkey> | unknown> = AsyncThunk<
  SearchResultDto<TView>, 
  ContainsFilter,
  PiThunkApiConfig<TView, TOne, TEntity, TUpdate>
>

export type PiGetPageAsyncThunk<TView extends IBaseDto<Tkey>, TOne extends IBaseDto<Tkey>, TEntity extends IBaseDto<Tkey>, TUpdate extends IBaseDto<Tkey>> = AsyncThunk<
  SearchResultDto<TView>, 
  SearchOptions,
  PiThunkApiConfig<TView, TOne, TEntity, TUpdate>
>

export type PiUpdateAsyncThunk<TView extends IBaseDto<Tkey>, TOne extends IBaseDto<Tkey>, TEntity extends IBaseDto<Tkey>, TUpdate extends IBaseDto<Tkey>> = AsyncThunk<
  TUpdate, 
  TUpdate,
  PiThunkApiConfig<TView, TOne, TEntity, TUpdate>
>

export type PiDeleteAsyncThunk<TView extends IBaseDto<Tkey>, TOne extends IBaseDto<Tkey>, TEntity extends IBaseDto<Tkey> | unknown, TUpdate extends IBaseDto<Tkey> | unknown> = AsyncThunk<
  boolean, 
  Tkey,
  PiThunkApiConfig<TView, TOne, TEntity, TUpdate>
>

export type PiThunkActions<TEntity extends IBaseDto<Tkey>, TOne extends IBaseDto<Tkey>, TView extends IBaseDto<Tkey>, TUpdate extends IBaseDto<Tkey>> = Record<
  BaseActions,
  PiAsyncThunk<TView, TOne, TEntity, TUpdate> | PiCreateAsyncThunk<TView, TOne, TEntity, TUpdate> | PiGetAsyncThunk<TView, TOne, TEntity, TUpdate> | PiGetFilteredAsyncThunk<TView, TOne, TEntity, TUpdate> | PiGetPageAsyncThunk<TView, TOne, TEntity, TUpdate> | PiUpdateAsyncThunk<TView, TOne, TEntity, TUpdate> | PiDeleteAsyncThunk<TView, TOne, TEntity, TUpdate>
>

export const getPiActions = <TView extends IBaseDto<Tkey>, TOne extends IBaseDto<Tkey>, TEntity extends IBaseDto<Tkey>, TUpdate extends IBaseDto<Tkey>>(controllerName : string, entityName: string = controllerName) => {
  return {
    create: createAsyncAction<TView, TOne, TEntity, TUpdate>(controllerName, entityName),
    get: getAsyncAction<TView, TOne, TEntity, TUpdate>(controllerName) as PiGetAsyncThunk<TView, TOne, TEntity, TUpdate>,
    getFiltered: getFilteredAsyncAction<TView, TOne, TEntity, TUpdate>(controllerName),
    getPage: getPageAsyncAction<TView, TOne, TEntity, TUpdate>(controllerName),
    update: updateAsyncAction<TView, TOne, TEntity, TUpdate>(controllerName),
    delete: deleteAsyncAction<TView, TOne, TEntity, TUpdate>(controllerName, entityName)
  }


}

