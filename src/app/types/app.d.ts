export interface IAppState {
    name: string
    clientId: number
    loading: boolean
    error: string
    synchronized: boolean
  }
  
  export class AppState {
    name: string
    clientId: number
    loading: boolean
    error: string
    synchronized: boolean
  
    constructor() {
      this.name = import.meta.env.VITE_CLIENTNAME
      this.clientId = import.meta.env.VITE_TENANT_ID
      this.loading = false
      this.synchronized = true
      this.error = ''
    }
  
  }