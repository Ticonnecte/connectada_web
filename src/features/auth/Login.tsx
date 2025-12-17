import { useState, useCallback } from "react";
import { useAppDispatch, useAppSelector } from "../../app/store/hooks";
import { actions } from "../../app/store/rootReducer";
import { IBaseUserLogin } from "../../model/pi/auth";
import { useUpdateState } from "../../app/store/useUpdateState";

import TopSidebar from "../../components/topbar/topbar";
import { LoadingContainer } from "../../components/boardPanel/styled";
import {
  Box,
  ButtonBase,
  CircularProgress,
  FormControl,
  IconButton,
  InputAdornment,
  InputLabel,
  OutlinedInput,
} from "@mui/material";
import LocalStorageService from "../../services/app/localStorageService";

import React from "react";
import { VisibilityOff, Visibility } from "@mui/icons-material";

// Container
export const Container: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <Box
    sx={{
      display: "flex",
      width: "100%",
      flexDirection: "column",
      alignItems: "center",
      height: "95vh",
      bgcolor: "background.default",
    }}
  >
    {children}
  </Box>
);

// LoginBox
export const LoginBox: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <Box
    sx={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: 1.25,
      bgcolor: "grey.200",
      p: 6.25,
      borderRadius: 1,
      boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
      textAlign: "center",
      width: "30%",
      height: 400,
      "& > h2": {
        fontFamily: "Poppins",
        fontWeight: 400,
        fontSize: 32,
        lineHeight: "15px",
        letterSpacing: "-0.23px",
        textAlign: "center",
        color: "text.primary",
      },
    }}
  >
    {children}
  </Box>
);

// Input
// export const Input: React.FC<React.ComponentProps<"input">> = (props) => (
//   <Box
//     component="input"
//     {...props}
//     sx={{
//       width: "100%",
//       p: 1.25,
//       my: 1.25,
//       border: "1px solid",
//       borderColor: "grey.400",
//       borderRadius: 1,
//       fontSize: 16,
//       fontFamily: "default",
//     }}
//   />
// );

// Button
export const Button: React.FC<React.ComponentProps<typeof ButtonBase>> = ({
  children,
  ...props
}) => (
  <ButtonBase
    {...props}
    sx={{
      width: "100%",
      p: 1.25,
      bgcolor: "primary.main",
      color: "common.white",
      border: "none",
      borderRadius: 1,
      fontSize: 16,
      cursor: "pointer",
      mt: 1.25,
      "&:hover": {
        bgcolor: "primary.dark",
      },
    }}
  >
    {children}
  </ButtonBase>
);

// ContainerMid
export const ContainerMid: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <Box
    sx={{
      width: "100%",
      height: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    {children}
  </Box>
);

// ImagemBox
export const ImagemBox: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <Box
    sx={{
      width: "50%",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    {children}
  </Box>
);

// LineEsqueci
export const LineEsqueci: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <Box
    sx={{
      width: "100%",
      display: "flex",
      justifyContent: "flex-end",
      color: "text.secondary",
      textDecoration: "underline",
      "& > p": {
        cursor: "pointer",
      },
    }}
  >
    {children}
  </Box>
);
export default function Login() {
  const dispatch = useAppDispatch();
  const [localState, setLocalState] = useState<IBaseUserLogin>({
    username: "",
    password: "",
  });
  const [updateState] = useUpdateState();
  const loading = useAppSelector((state) => state.auth.loading);
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const updateLocalState = useCallback(
    (propName: "username" | "password", value: string) => {
      setLocalState((old) => ({
        ...old,
        [propName]: value,
      }));

      updateState(propName, value, actions);
    },
    [updateState]
  );

  const handleLogin = () => {
    dispatch(actions.auth.login(localState));
  };

  return (
    <Container>
      <TopSidebar />
      <ContainerMid>
        <LoginBox>
          <h2>Bem vindo!</h2>

          <FormControl fullWidth margin="normal" variant="outlined">
            <InputLabel htmlFor="username">E-mail</InputLabel>
            <OutlinedInput
              sx={{ backgroundColor: `#f0f0f0` }}
              id="username"
              name="username"
              label="E-mail"
              value={localState.username}
              onChange={(e) => updateLocalState("username", e.target.value)}
              type="text"
            />
          </FormControl>

          <FormControl fullWidth margin="normal" variant="outlined">
            <InputLabel htmlFor="password">Senha</InputLabel>
            <OutlinedInput
              sx={{ backgroundColor: `#f0f0f0` }}
              id="password"
              value={localState.password}
              onChange={(e) => updateLocalState("password", e.target.value)}
              name="password"
              type={showPassword ? "text" : "password"}
              label="Senha"
              endAdornment={
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowPassword((prev) => !prev)}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              }
            />
          </FormControl>

          <LineEsqueci>
            <p>Esqueci a senha</p>
          </LineEsqueci>
          <Button id="loginBtn" onClick={handleLogin}>
            {loading && (
              <LoadingContainer>
                <CircularProgress sx={{ color: "common.white" }} size={20} />
              </LoadingContainer>
            )}
            {!loading && <span>Acessar</span>}
          </Button>
          {/* <LineCadastrar>
            <p>Cadastre-se</p>
          </LineCadastrar> */}
        </LoginBox>
        <ImagemBox>
          <img
            width={500}
            src={`/tenants/${LocalStorageService.getItem(
              "tenantName"
            )}/images/logoHorizontal.png`}
            alt=""
          />
        </ImagemBox>
      </ContainerMid>
    </Container>
  );
}
