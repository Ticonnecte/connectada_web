import { api } from "../../services/API";
import {
  CustomEndpoint,
  IBaseDto,
  RequestPayload,
  Tkey,
} from "../../model/pi/baseDto";
import {
  Action,
  AsyncThunk,
  createAsyncThunk,
  createSlice,
  PayloadAction,
} from "@reduxjs/toolkit";
import { Draft } from "immer";
import baseService from "../../services/pi.base.service";
import {
  PiCreateAsyncThunk,
  PiGetAsyncThunk,
  PiThunkActions,
  PiUpdateAsyncThunk,
  PiGetFilteredAsyncThunk,
  PiGetPageAsyncThunk,
  PiDeleteAsyncThunk,
  getInitialState,
  IStateReducer,
} from "./baseActions";
import {
  ContainsFilter,
  SearchOptions,
  SearchResultDto,
} from "../../model/pi/search";
import { actions as notificationActions } from "./notificationSlice";
import { ApiError, IApiError } from "../../services/app/types.ts/error";

function handleApiResponse<T>(response: T, thunkApi: any): T | Promise<T> {
  if (response instanceof ApiError) {
    thunkApi.dispatch(
      notificationActions.show({ message: response.message, type: "error" })
    );
    return thunkApi.rejectWithValue(response);
  } else {
    return response;
  }
}

// dispatch: Método para despachar ações adicionais dentro do thunk.
// getState: Método para acessar o estado atual da store.
// extra: Permite acessar propriedades adicionais passadas na configuração do middleware.
// requestId: Um ID único para a instância do thunk, útil para rastreamento.
// signal: Um objeto de AbortSignal que pode ser usado para cancelar o thunk assíncrono.
// abort: Função para cancelar o thunk assíncrono.
// rejectWithValue: Método para retornar um erro específico que será tratado pelos reducers.
// fulfillWithValue: Método para retornar um valor específico que será tratado pelos reducers.
export function createAsyncAction<
  TView extends IBaseDto<Tkey>,
  TOne extends IBaseDto<Tkey>,
  TEntity extends IBaseDto<Tkey>,
  TUpdate extends IBaseDto<Tkey>
>(
  controllerName: string,
  entityName: string = controllerName
): PiCreateAsyncThunk<TView, TOne, TEntity, TUpdate> {
  return createAsyncThunk<TEntity, TEntity>(
    `${controllerName}/create`,
    async (arg: TEntity, thunkApi) => {
      thunkApi.dispatch(notificationActions.clear());
      const response = (await baseService(controllerName).create(
        arg
      )) as TEntity;
      if (response instanceof ApiError) {
        thunkApi.dispatch(
          notificationActions.show({ message: response.message, type: "error" })
        );
        return thunkApi.rejectWithValue(response);
      } else {
        thunkApi.dispatch(
          notificationActions.show({
            message: `${entityName} criado(a) com sucesso.`,
            type: "success",
          })
        );
        return response;
      }
    }
  ) as PiCreateAsyncThunk<TView, TOne, TEntity, TUpdate>;
}

export function getAsyncAction<
  TView extends IBaseDto<Tkey>,
  TOne extends IBaseDto<Tkey>,
  TEntity extends IBaseDto<Tkey>,
  TUpdate extends IBaseDto<Tkey>
>(controllerName: string): PiGetAsyncThunk<TView, TOne, TEntity, TUpdate> {
  return createAsyncThunk<TOne, Tkey>(
    `${controllerName}/get`,
    async (arg: Tkey, thunkApi) => {
      thunkApi.dispatch(notificationActions.clear());
      const response = (await baseService(controllerName).get(arg)) as TOne;
      return handleApiResponse(response, thunkApi);

      // if (response instanceof ApiError) {
      //   thunkApi.dispatch(
      //     notificationActions.show({ message: response.message, type: "error" })
      //   );
      //   return thunkApi.rejectWithValue(response)
      // }
      // else {
      //   return response
      // }
    }
  ) as unknown as PiGetAsyncThunk<TView, TOne, TEntity, TUpdate>;
}

export function getFilteredAsyncAction<
  TView extends IBaseDto<Tkey>,
  TOne extends IBaseDto<Tkey>,
  TEntity extends IBaseDto<Tkey>,
  TUpdate extends IBaseDto<Tkey>
>(
  controllerName: string
): PiGetFilteredAsyncThunk<TView, TOne, TEntity, TUpdate> {
  return createAsyncThunk<SearchResultDto<TView>, ContainsFilter>(
    `${controllerName}/getFiltered`,
    async (arg: ContainsFilter, thunkApi) => {
      //thunkApi.dispatch(notificationActions.clear());
      const response = (await baseService(controllerName).getFiltered(
        arg
      )) as SearchResultDto<TView>;
      return handleApiResponse(response, thunkApi);

      // if (response instanceof ApiError) {
      //   thunkApi.dispatch(
      //     notificationActions.show({ message: response.message, type: "error" })
      //   );
      //   return thunkApi.rejectWithValue(response)
      // }
      // else {
      //   return response
      // }
    }
  ) as PiGetFilteredAsyncThunk<TView, TOne, TEntity, TUpdate>;
}

export function getPageAsyncAction<
  TView extends IBaseDto<Tkey>,
  TOne extends IBaseDto<Tkey>,
  TEntity extends IBaseDto<Tkey>,
  TUpdate extends IBaseDto<Tkey>
>(controllerName: string): PiGetPageAsyncThunk<TView, TOne, TEntity, TUpdate> {
  return createAsyncThunk<SearchResultDto<TView>, SearchOptions>(
    `${controllerName}/getPage`,
    async (arg: SearchOptions, thunkApi) => {
      thunkApi.dispatch(notificationActions.clear());
      const response = (await baseService(controllerName).getPage(
        arg
      )) as SearchResultDto<TView>;
      return handleApiResponse(response, thunkApi);
    }

    //   if (response instanceof ApiError) {
    //     thunkApi.dispatch(
    //       notificationActions.show({ message: response.message, type: "error" })
    //     );
    //     return thunkApi.rejectWithValue(response)
    //   }
    //   else {
    //     return response
    //   }
    // }
  ) as PiGetPageAsyncThunk<TView, TOne, TEntity, TUpdate>;
}

export function updateAsyncAction<
  TView extends IBaseDto<Tkey>,
  TOne extends IBaseDto<Tkey>,
  TEntity extends IBaseDto<Tkey>,
  TUpdate extends IBaseDto<Tkey>
>(controllerName: string): PiUpdateAsyncThunk<TView, TOne, TEntity, TUpdate> {
  return createAsyncThunk<TUpdate, TUpdate>(
    `${controllerName}/update`,
    async (arg: TUpdate, thunkApi) => {
      thunkApi.dispatch(notificationActions.clear());
      const response = (await baseService(controllerName).update(
        arg
      )) as TUpdate;
      return handleApiResponse(response, thunkApi);

      // if (response instanceof ApiError) {
      //   thunkApi.dispatch(
      //     notificationActions.show({ message: response.message, type: "error" })
      //   );
      //   return thunkApi.rejectWithValue({
      //     message: response.message,
      //     status: response.status,
      //   })
      // }
      // else {
      //   return response
      // }
    }
  ) as PiUpdateAsyncThunk<TView, TOne, TEntity, TUpdate>;
}

export function deleteAsyncAction<
  TView extends IBaseDto<Tkey>,
  TOne extends IBaseDto<Tkey>,
  TEntity extends IBaseDto<Tkey>,
  TUpdate extends IBaseDto<Tkey>
>(
  controllerName: string,
  entityName: string = controllerName
): PiDeleteAsyncThunk<TView, TOne, TEntity, TUpdate> {
  return createAsyncThunk<boolean, Tkey>(
    `${controllerName}/delete`,
    async (arg: Tkey, thunkApi) => {
      try {
        thunkApi.dispatch(notificationActions.clear());
        return (await baseService(controllerName)
          .remove(arg, undefined)
          .then((response) => {
            if (response) {
              thunkApi.dispatch(
                notificationActions.show({
                  message: `${entityName} removido(a) com sucesso.`,
                  type: "success",
                })
              );
            }
            return response as boolean;
          })
          .catch((error) => {
            throw error;
          })) as boolean;
      } catch (error) {
        if (error instanceof ApiError) {
          thunkApi.dispatch(
            notificationActions.show({ message: error.message, type: "error" })
          );
          debugger;
          return thunkApi.rejectWithValue(error);
        } else {
          throw error;
        }
      }
    }
  ) as PiDeleteAsyncThunk<TView, TOne, TEntity, TUpdate>;
}

export function customAsyncAction<T, TResult>(
  controllerName: string,
  endPoint: CustomEndpoint
): AsyncThunk<TResult, RequestPayload<T>, any> {
  return createAsyncThunk<TResult, RequestPayload<T>>(
    `${controllerName}/custom/${endPoint.name}`,
    async (arg: RequestPayload<T>, thunkApi) => {
      thunkApi.dispatch(notificationActions.clear());
      let response = undefined;
      switch (endPoint.method) {
        case "get":
          response = (await api.get<TResult>(
            `api/${controllerName}/${endPoint.path}`,
            arg.params
          )) as TResult;
          break;
        case "post":
          response = (await api.post<T, TResult>(
            `api/${controllerName}/${endPoint.path}`,
            arg.data,
            arg.params
          )) as TResult;
          break;
        case "put":
          response = (await api.put<T, TResult>(
            `api/${controllerName}/${endPoint.path}`,
            arg.data,
            arg.params
          )) as TResult;
          break;
        case "delete":
          response = (await api.remove<TResult>(
            `api/${controllerName}/${endPoint.path}`,
            arg.params
          )) as TResult;
          break;
      }
      return handleApiResponse(response, thunkApi);

      // if (response instanceof ApiError) {
      //   thunkApi.dispatch(
      //     notificationActions.show({ message: response.message, type: "error" })
      //   );
      //   return thunkApi.rejectWithValue({
      //     message: response.message,
      //     status: response.status,
      //   })
      // }
      // else {
      //   return response
      // }
    }
  ) as AsyncThunk<TResult, RequestPayload<T>, any>;
}

function hasPayload<T>(action: Action): action is PayloadAction<T> {
  return "payload" in action;
}

function setCustomEndpointDefaultValue(type: string) {
  switch (type) {
    case "array":
      return [];
    case "object":
      return {};
    case "boolean":
      return false;
    case "string":
      return "";
    case "number":
      return 0;
    default:
      return null;
  }
}

export function createEntitySlice<
  TView extends IBaseDto<Tkey>,
  TOne extends IBaseDto<Tkey>,
  TEntity extends IBaseDto<Tkey>,
  TUpdate extends IBaseDto<Tkey>
>(
  controllerName: string,
  customEndpoints: CustomEndpoint[],
  baseThunkActions: PiThunkActions<TEntity, TOne, TView, TUpdate> | undefined,
  initialState: IStateReducer<TView, TOne, TEntity, TUpdate> = getInitialState<
    TView,
    TOne,
    TEntity,
    TUpdate
  >(customEndpoints)
) {
  return createSlice({
    name: `${controllerName}`,
    initialState,
    reducers: {
      clear: () => {
        return { ...initialState };
      },
      clearCustom: (state, action: PayloadAction<string>) => {
        const custom = customEndpoints.find((el) => el.name === action.payload);
        if (custom) {
          state[action.payload] = setCustomEndpointDefaultValue(custom.type);
          state[`${action.payload}Loading`] = false;
          state[`${action.payload}GetMoreLoading`] = false;
          state[`${action.payload}Status`] = -1;
        }
      },
    },
    extraReducers: (builder) => {
      if (baseThunkActions) {
        // CREATE...
        builder
          .addCase(
            (
              baseThunkActions.create as PiCreateAsyncThunk<
                TView,
                TOne,
                TEntity,
                TUpdate
              >
            ).fulfilled,
            (
              state: Draft<IStateReducer<TView, TOne, TEntity, TUpdate>>,
              action: PayloadAction<TEntity>
            ) => {
              state.entity = action.payload as Draft<TEntity>;
            }
          )

          // builder.addCase((<PiCreateAsyncThunk<TView, TEntity, TUpdate>>baseThunkActions.create).rejected, (state, action: PayloadAction<ApiError>) => {
          //   state.error = action.payload.message || 'Failed to add data'
          //   state.status = action.payload.status
          // })
          // GET...
          .addCase(
            (
              baseThunkActions.get as PiGetAsyncThunk<
                TView,
                TOne,
                TEntity,
                TUpdate
              >
            ).fulfilled,
            (state, action: PayloadAction<TEntity>) => {
              state.entity = action.payload as Draft<TEntity>;
            }
          )
          // GETFILTERED...
          .addCase(
            (
              baseThunkActions.getFiltered as PiGetFilteredAsyncThunk<
                TView,
                TOne,
                TEntity,
                TUpdate
              >
            ).fulfilled,
            (state, action: PayloadAction<SearchResultDto<TView>>) => {
              state.list = (
                action.payload as Draft<SearchResultDto<TView>>
              ).data;
              state.itemCount = (
                action.payload as Draft<SearchResultDto<TView>>
              ).data.length;
              state.totalRows = action.payload.totalRows;
              state.noMore =
                (action.payload.page - 1) * action.payload.pageSize +
                  action?.payload.data?.length >=
                action.payload.totalRows;
              //state.getMoreLoading = (action.payload.page - 1) * action.payload.pageSize + action?.payload.data?.length >= action.payload.totalRows
            }
          )
          // GETPAGE...
          .addCase(
            (
              baseThunkActions.getPage as PiGetPageAsyncThunk<
                TView,
                TOne,
                TEntity,
                TUpdate
              >
            ).fulfilled,
            (state, action: PayloadAction<SearchResultDto<TView>>) => {
              state.list = (
                action.payload as Draft<SearchResultDto<TView>>
              ).data;
              state.itemCount = (
                action.payload as Draft<SearchResultDto<TView>>
              ).data.length;
              state.totalRows = action.payload.totalRows;
              state.noMore =
                (action.payload.page - 1) * action.payload.pageSize +
                  action?.payload.data?.length >=
                action.payload.totalRows;
            }
          )
          // UPDATE...
          .addCase(
            (
              baseThunkActions.update as PiUpdateAsyncThunk<
                TView,
                TOne,
                TEntity,
                TUpdate
              >
            ).fulfilled,
            (state, action: PayloadAction<TUpdate>) => {
              if (action.payload)
                state.entity = action.payload as Draft<TEntity>;
            }
          )
          // DELETE...
          .addCase(
            (
              baseThunkActions.delete as PiDeleteAsyncThunk<
                TView,
                TOne,
                TEntity,
                TUpdate
              >
            ).fulfilled,
            (state) => {
              state.entity = null;
            }
          );
      }

      builder
        .addMatcher(
          (action) =>
            action.type.endsWith("/pending") &&
            !action.type.startsWith("login/") &&
            action.type.indexOf("custom/") < 0,
          (state) => {
            state.loading = true;
            state.status = -1;
            state.error = null;
          }
        )
        .addMatcher(
          (action) =>
            action.type.endsWith("/fulfilled") &&
            !action.type.startsWith("login/") &&
            action.type.indexOf("custom/") < 0,
          (state) => {
            state.loading = false;
            state.status = 200;
          }
        )
        .addMatcher(
          (action) =>
            action.type.endsWith("/rejected") &&
            !action.type.startsWith("login/") &&
            action.type.indexOf("custom/") < 0,
          (state, action: PayloadAction<IApiError>) => {
            debugger;
            state.loading = false;
            state.error = action.payload.message || "Failed to add data";
            state.status = action.payload.status;
            //throw action.payload
          }
        );

      for (const key in customEndpoints) {
        if (customEndpoints.hasOwnProperty(key)) {
          let custom: CustomEndpoint = customEndpoints[key];
          builder
            .addMatcher(
              (action) =>
                action.type ===
                `${controllerName}/custom/${custom.name}/pending`,
              (state) => {
                state[`${custom.name}Loading`] = true;
                state[`${custom.name}Status`] = -1;
                state.error = null;
              }
            )
            .addMatcher(
              (action) =>
                hasPayload<any>(action) &&
                action.type ===
                  `${controllerName}/custom/${custom.name}/fulfilled`,
              (state, action: PayloadAction) => {
                state[`${custom.name}Loading`] = false;
                state[`${custom.name}Status`] = 200;
                state[custom.name] = action.payload;
                state.error = null;
              }
            )
            .addMatcher(
              (action) =>
                hasPayload<any>(action) &&
                action.type ===
                  `${controllerName}/custom/${custom.name}/rejected`,
              (state, action: PayloadAction<IApiError | undefined>) => {
                state[`${custom.name}Loading`] = false;
                state[`${custom.name}Status`] = action.payload?.status;
                state[custom.name] = setCustomEndpointDefaultValue(custom.type);
                state.error = action.payload?.message || "Erro desconhecido";
              }
            );
        }
      }
    },
  });
}
