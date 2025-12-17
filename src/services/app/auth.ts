import axios from "axios";
import { IUserLogin, IUserLoginResult } from "../../model/pi/auth"
//import { ClientJS } from 'clientjs'
import LocalStorageService from './localStorageService'
import { ApiError } from "./types.ts/error";

// TODO: Depois Login terá q tratar o erro abaixo:

// {
//   "data": {
//       "error": "5",
//       "error_description": "Device_Id_Mismatch"
//   },
//   "status": 400,
//   "statusText": "Bad Request",
//   "headers": {
//       "cache-control": "no-cache",
//       "content-length": "54",
//       "content-type": "application/json;charset=UTF-8",
//       "expires": "-1",
//       "pragma": "no-cache"
//   },
//   "config": {
//       "transitional": {
//           "silentJSONParsing": true,
//           "forcedJSONParsing": true,
//           "clarifyTimeoutError": false
//       },
//       "adapter": [
//           "xhr",
//           "http",
//           "fetch"
//       ],
//       "transformRequest": [
//           null
//       ],
//       "transformResponse": [
//           null
//       ],
//       "timeout": "15000",
//       "xsrfCookieName": "XSRF-TOKEN",
//       "xsrfHeaderName": "X-XSRF-TOKEN",
//       "maxContentLength": -1,
//       "maxBodyLength": -1,
//       "env": {},
//       "headers": {
//           "Accept": "application/json, text/plain, */*",
//           "Content-Type": "application/x-www-form-urlencoded"
//       },
//       "baseURL": "http://offdriver.hie.tec.br:59612/",
//       "withCredentials": false,
//       "method": "post",
//       "url": "/Token",
//       "data": "username=testeployee%40hie.tec.br&password=7dE%25ZHx43%24d3%7C%3F5&grant_type=password&device_id=a1509ee8-805d-47f5-94a4-6d8b24ef1bb3&device_name=Edge&device_type=Windows",
//       "allowAbsoluteUrls": true
//   },
//   "request": {}
// }

export async function loginService(username: string, pass: string) : Promise<IUserLoginResult> {
  debugger
  const loginApi = axios.create({ 
    baseURL: import.meta.env.VITE_BASE_URL,
    withCredentials: false,
    timeout: import.meta.env.VITE_TIMEOUT,
    headers: { "content-type": "application/x-www-form-urlencoded", "TenantId": LocalStorageService.getItem('tenant') || '0' }
  })

  loginApi.interceptors.response.use(
    (config) => {
      return config;
    },
    (error) => {
      debugger
      let msg = '';
      switch (error?.response?.status) {
        case 400:
          if (error.response.data?.ModelState) {
            const model = error.response.data?.ModelState
            Object.keys(model).forEach(key => {
              if (model[key]) {
                model[key].map((elem: string) => {
                  if (msg.indexOf(elem) === -1) {
                    msg += `${elem}\n`
                  }
                })
              }
            })
          } else if (error.response.data?.Message) {
            msg = error.response.data?.Message;
          } else if (error.response.data?.error_description) {
            msg = error.response.data?.error_description;
          }
          break;
        case 401:
          msg = 'Usuário não autorizado ou sessão expirada (401).';
          break;
        case 403:
          msg =
            'Sem direito de acesso ao uso de componentes de terceiros (403).';
          break;
        case 404:
          msg = `Recurso não encontrado (404 - ${error?.config?.url}).`;
          break;
        case 409:
          msg =
            'Foi identificado um conflito entre a aplicação e a requisição (409)';
          break;
        case 500:
          msg = error.response.data?.ExceptionMessage;
          break;
        default:
          msg = 'Erro desconhecido';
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

      return Promise.reject(new ApiError(msg, error?.response?.status))
    }  
  )


  //const client = new ClientJS()
  //const fingerprint = client.getFingerprint();
  //const fingerprint = uuidv4()
  //const fingerprint = client.getFingerprint();
  
  //const browser = client.getBrowser();
  //const os = client.getOS();
  
  const browser = 'DESKTOP-823970'
  const os = 'Desktop'
  
  // const screenResolution = client.getCurrentResolution().join('x');
  // const language = client.getLanguage();
  
  const data = new URLSearchParams()
  data.append('username', username)
  data.append('password', pass)
  data.append('grant_type', 'password')
  data.append('device_id', '1FB0869A-D5AC-4DE9-BFF5-62AB4EF89845')
  data.append('device_name', browser)
  data.append('device_type', os)

  const response = await loginApi.post<IUserLogin, IUserLoginResult>(
    'api/Token', data
  )

  return response
}

export async function logoutService() : Promise<boolean> {
  const token = LocalStorageService.getItem('token')  
  if (token)  {
    const logoutApi = axios.create({ 
      baseURL: import.meta.env.VITE_BASE_URL,
      //withCredentials: false,
      timeout: import.meta.env.VITE_TIMEOUT,
      headers: { "Authorization": `Bearer ${token}` }
    })  
    const response = await logoutApi.post('/api/Account/Logout')
    return response.status === 200
  }
  else  {
    return false
  }

}