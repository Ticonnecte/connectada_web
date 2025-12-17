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
  access_token: string;
  token_type: string;
  expires_in: number;
  refresh_token: string;
  userName: string;
  email: string;
  roles: string;
  permissions: string;
  ".issued": string;
  ".expires": string;
}

export interface IUserSession {
  userName: string;
  email: string;
  //roles: 
  //permissions: string;
  //token: string;
  // refresh_token: string;
}

export interface IPermissions {
  [key: string]: { [key: string]: boolean };
}

class UserState implements IUserSession {
  userName: string
  email: string
  loading: boolean
  logged: boolean
  roles: any | null
  permissions: IPermissions | null
  error: any | null

  constructor() {
    this.userName = ''
    this.email = ''
    this.loading = false
    this.logged = false
    this.roles = null
    this.permissions = null
    this.error = null
  }

}
