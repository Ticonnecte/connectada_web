import { IPiLookupModel } from "./search"

export interface IBaseUserLogin {
    username?: string
    password?: string
  }
  
  export interface IUserLogin extends IBaseUserLogin {
    grant_type: "password"
    device_id?: string
    device_name?: string
    device_type?: string
  }
  export interface IUserLoginResult {
    data: IUserLoginResult | null
    //data: IUserLoginResult
    access_token: string;
    token_type: string;
    expires_in: number;
    refresh_token: string;
    id: number
    tenantId: number
    tenantNome: string
    email: string
    telefone: string
    roles: string
    permissions: string | null
    nome: string
    sobrenome: string
    nomeCompleto: string
    cpf: string
    rg: string
    orgaoExpedidor: string
    userName: string
    device_id: string
    device_name: string
    device_type: string
    ".issued": string;
    ".expires": string;
  }
  
  export interface IUserSession {
    userName: string
    email: string
    loading: boolean
    logged: boolean
    token_type: string;
    expires_in: number;
    refresh_token: string;
    id: number
    tenantId: number
    tenantNome: string
    roles: Array<IPiLookupModel<string>>
    permissions: any | null
    nome: string
    sobrenome: string
    nomeCompleto: string
    device_id: string
    device_name: string
    device_type: string
  }
  
  // export interface IPermissions {
  //   [key: string]: { [key: string]: boolean };
  // }
  
  export class UserState implements IUserSession {
    userName: string
    email: string
    loading: boolean
    logged: boolean
    // roles: any | null
    // permissions: IPermissions | null
    // error: any | null
  
    constructor() {
      this.userName = ''
      this.email = ''
      this.loading = false
      this.logged = false
      // this.roles = null
      // this.permissions = null
      // this.error = null
    }
    token_type: string = ''
    expires_in: number = 0
    refresh_token: string = ''
    id: number = 0
    tenantId: number = 0
    tenantNome: string = ''
    roles: IPiLookupModel<string>[] = []
    permissions: any =  null
    nome: string = ''
    sobrenome: string = ''
    nomeCompleto: string = ''
    device_id: string = ''
    device_name: string = ''
    device_type: string = ''
  
  }
  