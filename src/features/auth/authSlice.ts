// userSlice.ts
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  IBaseUserLogin,
  IUserLoginResult,
  IUserSession,
} from "../../model/pi/auth";
import { loginService, logoutService } from "../../services/app/auth";
import LocalStorageService from "../../services/app/localStorageService";
import { ApiError } from "../../services/app/types.ts/error";
import { actions as notificationActions } from "../../app/store/notificationSlice";

export const login = createAsyncThunk<IUserLoginResult, IBaseUserLogin>(
  "login",
  async (arg: IBaseUserLogin, thunkApi) => {
    try {
      thunkApi.dispatch(notificationActions.clear());
      const response = await loginService(
        arg.username as string,
        arg.password as string
      );
      const data = response.data as IUserLoginResult;

      if (!response) {
        throw new ApiError("Login failed", 401);
      } else if (
        LocalStorageService.getItem("tenant").toString() !==
        data.tenantId.toString()
      ) {
        throw new ApiError("Usuário sem acesso a essa Prefeitura", 403);
      } else {
        return data;
      }
    } catch (error) {
      debugger;
      if (error instanceof ApiError) {
        thunkApi.dispatch(
          notificationActions.show({ message: error.message, type: "error" })
        );
        return thunkApi.rejectWithValue({
          message: error.message,
          status: error.status,
        });
      } else {
        throw error;
      }
    }
  }
);

const logout = createAsyncThunk<boolean>("logout", async (_) => {
  const response = await logoutService();
  if (!!response) {
    //const currentRoute = (<RootState> thunkAPI.getState()).router.current
    //thunkAPI.dispatch(rootActions.router.goTo({ fromCode: currentRoute?.code ?? 'home', toCode: 'login' }))
  }
  return response;
});

const initialState: IUserSession = {
  email: "",
  userName: "",
  loading: false,
  logged: false,
  token_type: "",
  expires_in: 0,
  refresh_token: "",
  id: 0,
  tenantId: 0,
  tenantNome: "",
  roles: [],
  permissions: undefined,
  nome: "",
  sobrenome: "",
  nomeCompleto: "",
  device_id: "",
  device_name: "",
  device_type: "",
};

const authSlice = createSlice({
  name: "auth",
  initialState: initialState,
    reducers: {
      clear: () => {
        return { ...initialState };
      },
      updateNomeCompleto: (state, action: PayloadAction<string>) => {
        state.nomeCompleto = action.payload
      }
    },  extraReducers: (builder) => {
    builder

      // LOGIN...
      .addCase(login.pending, (state) => {
        debugger;
        state.loading = true;
        state.logged = false;
        //return { ...state }
      })
      .addCase(
        login.fulfilled,
        (state, action: PayloadAction<IUserLoginResult>) => {
          debugger;
          state.loading = false;
          state.logged = true;
          state.userName = action.payload.userName;
          state.email = action.payload.email;

          state.token_type = action.payload.token_type;
          state.expires_in = action.payload.expires_in;
          state.refresh_token = action.payload.refresh_token;
          state.id = action.payload.id;
          state.tenantId = action.payload.tenantId;
          state.tenantNome = action.payload.tenantNome;
          state.roles = JSON.parse(action.payload.roles).map(
            (role: { id: string; name: string }) => ({
              value: role.id,
              text: role.name,
              group: "Role",
            })
          );
          //state.permissions = JSON.parse(action.payload.permissions)
          state.nome = action.payload.nome;
          state.sobrenome = action.payload.sobrenome;
          state.nomeCompleto = action.payload.nomeCompleto;
          state.device_id = action.payload.device_id;
          state.device_name = action.payload.device_name;
          state.device_type = action.payload.device_type;
          LocalStorageService.setItem("token", action.payload.access_token);
          //return { ...state }
        }
      )
      .addCase(login.rejected, (state, _action) => {
        state.loading = false;
        state.logged = false;
        // state.error = action.error.message || 'Login failed'
        //return { ...state }
      })

      // LOGOUT...
      .addCase(logout.pending, (state) => {
        state.loading = true;
      })
      .addCase(logout.fulfilled, (_state, _action: PayloadAction<boolean>) => {
        //LocalStorageService.clear()
        return initialState;
      })
      .addCase(logout.rejected, (state, _action) => {
        state.loading = false;
        // state.error = action.error.message || 'Login failed'
      });
  },
});

export const actions = { ...authSlice.actions, login, logout };
//const actions = { ...authSlice.actions }
export const reducer = authSlice.reducer;
