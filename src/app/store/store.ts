import { configureStore, ThunkAction, Action } from '@reduxjs/toolkit';
import rootReducer from './rootReducer'; // Certifique-se de importar seu rootReducer

export const store = configureStore({
  reducer: rootReducer,
  devTools: true,
  //preloadedState
  // middleware: (getDefaultMiddleware) =>
  //   getDefaultMiddleware().concat(logger) // Adicionando middleware personalizado
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;

// Definindo o tipo AppThunk
export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action
>



