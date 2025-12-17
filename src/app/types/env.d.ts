export declare global {
  namespace NodeJS {
    interface ProcessEnv {
      VITE_MODE: string
      VITE_BASE_URL: string
      VITE_SYNCHRONIZED: boolean
      VITE_LOGOHEIGHT: number
      VITE_CLIENTNAME: string
      VITE_SYSTEMICONNAME: string
      VITE_SYSTEMNAME: string
      VITE_SYSTEMTITLENAME: string
      VITE_SYSTEM_ICON_NAME: string
      VITE_TENANT_ID: number
      VITE_TIMEOUT: number
      VITE_NOTIFICATION_TIMEOUT: number
    }
  }
}
