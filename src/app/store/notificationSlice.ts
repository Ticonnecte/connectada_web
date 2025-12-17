import { createSlice, PayloadAction } from "@reduxjs/toolkit"
import { INotification } from '../types/notification'

const initialState : INotification = {
  message: '',
  type: 'error',
  duration: null
}

const notificatonSlice = createSlice({
  name: "notification",
  initialState,
  reducers: {
    show: (state, action: PayloadAction<INotification>) => {
      state.duration = action.payload?.duration ?? import.meta.env.VITE_NOTIFICATION_DURATION ? parseInt(import.meta.env.VITE_NOTIFICATION_DURATION) : 5000
      state.message = action.payload?.message
      state.type = action.payload?.type ?? 'info'
    },
    clear: (state) => { return { ...initialState, type: state.type } }
  }
})

const actions = notificatonSlice.actions
const reducer = notificatonSlice.reducer

export { actions, reducer }