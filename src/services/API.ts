import axios, {
  AxiosInstance,
  InternalAxiosRequestConfig,
  AxiosResponse,
  ResponseType,
} from "axios";
import QueryString from "qs";
import LocalStorageService from "./app/localStorageService";
//import { IBaseDto } from '../model/pi/baseDto';
import { ApiError } from "./app/types.ts/error";

export class api {
  static _api: AxiosInstance | null;
  static _redLight = false;

  static async getapi(): Promise<AxiosInstance> {
    // debugger
    // if (!api._version) {
    //   api._version = (Math.random() * 10).toFixed(4)
    // }

    const createAPI = async () => {
      api._redLight = true;
      api._api = axios.create({
        baseURL: import.meta.env.VITE_BASE_URL,
      });

      api._api.interceptors.request.use(
        (config: InternalAxiosRequestConfig) => {
          const token = LocalStorageService.getItem("token");
          config.headers.Authorization = `Bearer ${token}`;
          config.headers.Accept = "application/json";
          // config.headers['TenantId'] = tenantId
          config.headers["Content-Type"] = "application/json";
          config.headers["TenantId"] =
            LocalStorageService.getItem("tenant") || "0";
          //config.headers['X-Api-Version'] = api._version

          return config;
        },
        (error) => {
          return Promise.reject(error);
        }
      );
      api._api.interceptors.response.use(
        (config) => {
          return config;
        },
        (error) => {
          debugger;
          let msg = "";
          switch (error?.response?.status) {
            case 400:
              if (error.response.data?.ModelState) {
                const model = error.response.data?.ModelState;
                Object.keys(model).forEach((key) => {
                  if (model[key]) {
                    model[key].map((elem: string) => {
                      if (msg.indexOf(elem) === -1) {
                        msg += `${elem}\n`;
                      }
                    });
                  }
                });
              } else if (error.response.data?.Message) {
                msg = error.response.data?.Message;
              }
              break;
            case 401:
              msg = "Usuário não autorizado ou sessão expirada (401).";
              break;
            case 403:
              msg =
                "Sem direito de acesso ao uso de componentes de terceiros (403).";
              break;
            case 404:
              msg = `Recurso não encontrado (404 - ${error?.config?.url}).`;
              break;
            case 409:
              msg =
                "Foi identificado um conflito entre a aplicação e a requisição (409)";
              break;
            case 500:
              msg = error.response.data?.ExceptionMessage;
              break;
            default:
              msg = "Erro desconhecido";
              let dataError =
                error?.response?.data?.data ??
                error?.response?.data ??
                error?.message;
              if (dataError) {
                msg =
                  dataError.errors ??
                  dataError.ExceptionMessage ??
                  dataError.Message ??
                  dataError.MessageDetail ??
                  dataError.Message ??
                  dataError.toString();
              }
              break;
          }

          return Promise.reject(new ApiError(msg, error?.response?.status));
        }
      );
    };

    if (!api._api) {
      if (api._redLight) {
        return new Promise((accept, _reject) => {
          setTimeout(async () => {
            accept(await api.getapi());
          }, 1000);
        });
      }

      await createAPI();
      api._redLight = false;
    }

    if (api._api !== null) return Promise.resolve(api._api);
    else {
      console.error(`Error creating api...`);
      return Promise.reject();
    }
  }

  static restart() {
    api._api = null;
    api._redLight = false;
    api.getapi();
  }

  //static async get<T>(url: string, params?: any | undefined, headers?: any, responseType: ResponseType = 'json') : Promise<T> {
  static async get<T>(
    url: string,
    params: any,
    responseType: ResponseType = "json"
  ): Promise<T> {
    try {
      const response = await (
        await api.getapi()
      ).get<T>(url, {
        params,
        //headers,
        responseType,
        paramsSerializer: (params) => {
          return QueryString.stringify(params, {
            allowDots: true,
            encode: false,
          }).replace(/params./g, "");
        },
      });
      return response.data as T;
    } catch (error) {
      return Promise.reject(error);
      //throw new Error(`Failed to fetch data from ${url}.`);
    }
  }
  // static async get<T>(url: string, params?: any, headers?: any, responseType: ResponseType = 'json') : Promise<T> {
  //   try {
  //     const response: AxiosResponse<T> = await (await api.getapi()).get(url, {
  //       params,
  //       headers,
  //       responseType,
  //       paramsSerializer: (params: string | string[][] | Record<string, string> | URLSearchParams | undefined) => {
  //         return new URLSearchParams(params).toString();
  //       },
  //     })
  //     debugger
  //     return response.data
  //   } catch (error) {
  //     console.error(`Error fetching data from ${url}:`, error.toString())
  //     return Promise.reject(error)
  //     //throw new Error(`Failed to fetch data from ${url}.`);
  //   }
  // }

  static async post<T, TResult>(
    url: string,
    data?: T,
    params?: any
  ): Promise<TResult> {
    try {
      const response: AxiosResponse<TResult> = await (
        await api.getapi()
      ).post(url, data, { params });
      return response.data;
    } catch (error) {
      //throw new Error(`Failed to post data to ${url}.`);
      return Promise.reject(error);
    }
  }

  static async put<T, TResult>(
    url: string,
    data?: T,
    params?: any
  ): Promise<TResult> {
    try {
      const response: AxiosResponse<TResult> = await (
        await api.getapi()
      ).put(url, data, { params });
      return response.data;
    } catch (error) {
      //throw new Error(`Failed to update data on ${url}.`);
      return Promise.reject(error);
    }
  }

  static async remove<T>(url: string, params?: any): Promise<T> {
    try {
      const response: AxiosResponse<T> = await (
        await api.getapi()
      ).delete(url, { params });
      return response.data;
    } catch (error) {
      debugger;
      //throw error
      return Promise.reject(error);
    }
  }
}
