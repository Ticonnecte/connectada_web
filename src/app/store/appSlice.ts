import { createSlice, PayloadAction } from "@reduxjs/toolkit"

export interface IAppState {
  name: string
  //clientId: number
  loading: boolean
  error: string
  synchronized: boolean
}

export class AppState {
  name: string
  //clientId: number
  loading: boolean
  error: string
  synchronized: boolean

  constructor() {
    this.name = import.meta.env.VITE_CLIENTNAME
    //this.clientId = import.meta.env.VITE_TENANT_ID
    this.loading = false
    this.synchronized = true
    this.error = ''
  }

}

const appSlice = createSlice({
  name: "app",
  initialState: new AppState(),
  reducers: {
    start: (state) => {
      return { ...state, loading: true }
    },
    update: (state, actions: PayloadAction<boolean>) => {
      return { ...state, synchronized: actions.payload }
    }
  }
})

const actions = appSlice.actions
const reducer = appSlice.reducer

export { actions, reducer }