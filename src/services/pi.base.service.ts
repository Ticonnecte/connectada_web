import { api } from "./API";
import { serializeParams } from "../util/url";
import {
  ContainsFilter,
  SearchOptions,
  SearchResultDto,
} from "../model/pi/search";
import { IBaseDto, Tkey } from "../model/pi/baseDto";

export interface IBaseService<
  T extends IBaseDto<Tkey>,
  TView extends IBaseDto<Tkey>,
  Tkey
> {
  //getAll(params: any): Promise<any>;
  getFiltered(params: ContainsFilter): Promise<SearchResultDto<TView>>;
  getPage(params: SearchOptions): Promise<SearchResultDto<TView>>;
  getCustom(
    method: string
  ): (
    url: string,
    params?: any,
    headers?: any,
    responseType?: string
  ) => Promise<any>;
  get(id: Tkey, params?: any | undefined): Promise<T>;
  create(data: T): Promise<T>;
  remove(id: Tkey | object, params?: any): Promise<boolean>;
  update(data: T): Promise<T>;
  //createPlus(data: any, urlCustom: string): Promise<any>;
}

export default function baseService<
  T extends IBaseDto<Tkey>,
  TView extends IBaseDto<Tkey>
>(controllerName: string): IBaseService<T, TView, Tkey> {
  //const getAll = async (params: any) => api.get(`api/${controllerName}/GetAll`, params);
  const getFiltered = async (params: ContainsFilter) =>
    api
      .get<SearchResultDto<TView>>(`api/${controllerName}/GetFiltered`, params)
      .then((response) => response)
      .catch((error) => error);
  const getPage = async (params: SearchOptions) =>
    api
      .get<SearchResultDto<TView>>(`api/${controllerName}/GetPage`, params)
      .then((response) => response)
      .catch((error) => error);
  const getCustom = (method: string) => {
    if (!method || method === "get") {
      // return async (url: string, params?: any, headers?: any, responseType?: ResponseType = 'json') =>
      //   await api.get(`api/${controllerName}/${url}`, params, headers, responseType);
      return async (url: string, params?: any, headers?: any) =>
        await api.get(`api/${controllerName}/${url}`, params, headers);
    }
    if (method === "post") {
      return async (url: string, data: any, params?: any) =>
        await api.post(`api/${controllerName}/${url}`, data, params);
    }
    if (method === "put") {
      return async (url: string, data: any, params?: any) =>
        await api.put(`api/${controllerName}/${url}`, data, params);
    }
    if (method === "delete") {
      return async (url: string, params?: any) =>
        await api.remove(`api/${controllerName}/${url}`, params);
    }
    throw new Error("Invalid method");
  };
  const get = async (id: Tkey, params?: any | undefined) => {
    if (typeof id === "object") {
      const urlParams = serializeParams(id);
      return await api
        .get<T>(`api/${controllerName}/GetOne${urlParams}`, params)
        .then((response) => response)
        .catch((error) => error);
    } else {
      return await api
        .get<T>(`api/${controllerName}/GetOne?id=${id}`, params)
        .then((response) => response)
        .catch((error) => error);
    }
  };
  const create = async (data: T) =>
    await api
      .post<T, T>(`api/${controllerName}/Post`, data)
      .then((response) => response)
      .catch((error) => error);
  const remove = async (id: Tkey, params?: any) => {
    if (typeof id === "object") {
      const urlParams = serializeParams(id);
      return await api
        .remove(`api/${controllerName}/Delete${urlParams}`, params)
        .then((response) => (response ? true : false))
        .catch((error) => error);
    } else {
      return await api
        .remove(`api/${controllerName}/Delete?id=${id}`, params)
        .then((response) => (response ? true : false))
        .catch((error) => {
          throw error;
        });
    }
  };
  const update = async (data: T) =>
    await api
      .put<T, T>(`api/${controllerName}/Put`, data)
      .then((response) => response)
      .catch((error) => error);

  return {
    //getAll,
    getFiltered,
    getPage,
    get,
    create,
    remove,
    update,
    getCustom,
  };
}
