import { useNavigate, useParams } from "react-router-dom";
import {
  ButtonsContainer,
  CloseButton,
  FormContainer,
  FormField,
  FormInputSplitContainer,
  SubmitButton,
} from "../styled";
import {
  SwitchContainer,
  SwitchInput,
  SwitchSlider,
  SwitchLabel,
} from "../../comunicacao/enquete/styled";
import { useEffect, useMemo, useRef, useState } from "react";
import { adminBaseSchema, adminCreateSchema } from "./schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { ToastContainer, toast } from "react-toastify";
import localStorageService from "../../../services/app/localStorageService";
import { useAppDispatch } from "../../../app/store/hooks";
import { actions } from "../../../app/store/rootReducer";

import { z } from "zod";
import { CircularProgress, useTheme } from "@mui/material";
import { LoadingContainer } from "../../../components/boardPanel/styled";
import { UsuarioDto } from "../../../model/usuarios/usuarioDto";
import { ContainsFilter, SearchResultDto } from "../../../model/pi/search";
import { FormInput as Input } from "../../../components/inputForm/inputForm";
import { ApiError } from "../../../services/app/types.ts/error";
import { FiEyeOff, FiEye } from "react-icons/fi";

export function Admin() {
  const { id } = useParams<{ id: string }>();
  const [administradores, setAdmins] = useState<SearchResultDto<UsuarioDto>>();
  const adminEscolhido = administradores?.data.find((a) => id == a.id);
  const theme = useTheme();
  // const loading = useAppSelector((state) => state.admin.loading);
  const [loading, setLoading] = useState<boolean>(false);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [acceptNotifications, setAcceptNotifications] = useState<
    boolean | undefined
  >(false);

  const adminSchemaFinal = useMemo(() => {
    return id == "0" ? adminCreateSchema : adminBaseSchema;
  }, [id]);

  type adminTypeFinal = z.infer<typeof adminSchemaFinal>;

  const {
    handleSubmit,
    reset,
    control,
    formState: {},
  } = useForm<adminTypeFinal>({
    resolver: zodResolver(adminSchemaFinal),
    defaultValues: {
      cpf: "",
      email: "",
      nome: "",
      password: "",
      sobrenome: "",
      telefone: "",
    },
  });

  const defaultFilter: ContainsFilter = useRef({
    paths: ["Nome"],
    value: undefined,
    page: 1,
    pageSize: 25,
    sortFieldsSet: [{ Key: "nome", Value: 0 }],
  }).current;

  //UseEffect para capturar lista de Administradores
  useEffect(() => {
    async function renderAdmin() {
      const response = await dispatch(
        actions.admin.getFilteredAdmin({ params: defaultFilter })
      ).unwrap();
      setAdmins(response);
    }

    renderAdmin();
  }, []);

  useEffect(() => {
    if (adminEscolhido) {
      reset({
        cpf: adminEscolhido.cpf,
        email: adminEscolhido.email,
        nome: adminEscolhido.nome,
        sobrenome: adminEscolhido.sobrenome,
        telefone: adminEscolhido.telefone,
      });

      setAcceptNotifications(adminEscolhido.aceitaMsgWhastApp);
    }
  }, [adminEscolhido]);

  //Funções que aplicam máscara de CPF E TELEFONE
  const applyCpfMask = (value: string) => {
    if (value.length > 14) return value.substring(0, 14);
    return value
      .replace(/\D/g, "") // Remove caracteres não numéricos
      .replace(/(\d{3})(\d)/, "$1.$2") // Adiciona o primeiro ponto
      .replace(/(\d{3})(\d)/, "$1.$2") // Adiciona o segundo ponto
      .replace(/(\d{3})(\d{1,2})$/, "$1-$2"); // Adiciona o traço
  };

  const applyTelMask = (value: string) => {
    const digits = value.replace(/\D/g, "").substring(0, 13); // Máximo de 13 dígitos (ex: 55 + 2 + 9)

    if (!digits) return "";

    // Começa com o DDI +55
    let result = "+";

    // Aplica a máscara passo a passo
    if (digits.length <= 2) {
      result += digits; // Apenas DDI
    } else if (digits.length <= 4) {
      result += digits.slice(0, 2) + " (" + digits.slice(2);
    } else if (digits.length <= 9) {
      result +=
        digits.slice(0, 2) + " (" + digits.slice(2, 4) + ") " + digits.slice(4);
    } else {
      result +=
        digits.slice(0, 2) +
        " (" +
        digits.slice(2, 4) +
        ") " +
        digits.slice(4, 9) +
        "-" +
        digits.slice(9, 13);
    }

    return result;
  };

  const GoBack = () => {
    navigate("/admin");
  };

  //OnSubmit
  const onSubmit = async (data: adminTypeFinal) => {
    setLoading(true);
    try {
      const cleanedPayload: UsuarioDto = {
        aceitaMsgWhastApp: acceptNotifications,
        nome: data.nome,
        sobrenome: data.sobrenome,
        cpf: data.cpf.replace(/\D/g, ""),
        telefone: data.telefone.replace(/\D/g, ""),
        email: data.email,
        password: data.password,
        tenantId: localStorageService.getItem("tenant"),
        key: id !== "0" ? Number(id) : undefined,
      };

      let response;

      if (id === "0") {
        response = await dispatch(
          actions.admin.postAdmin({ data: cleanedPayload })
        );
      } else {
        response = await dispatch(
          actions.admin.updateAdmin({ data: cleanedPayload })
        );
      }
      if (response.payload instanceof ApiError) {
        // dispatch(
        //   actions.notification.show({
        //     type: "error",
        //     message: `${response.payload.message}`,
        //   })
        // );
        toast.error(response.payload.message);
      }

      if (!(response.payload instanceof ApiError)) {
        dispatch(actions.admin.clear());
        if (id !== "0") {
          GoBack();
        } else {
          // dispatch(
          //   actions.notification.show({
          //     message: "Administrador criado com sucesso!",
          //     type: "success",
          //     duration: 2000,
          //   })
          // );
          toast.success("Administrador criado com sucesso!");
          reset();
        }
      }
    } catch (Error: any) {
      console.log("Ocorreu um erro: ", Error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <FormContainer>
          <h1 style={{ marginBottom: "10px" }}>
            {id === "0" ? "Criar" : "Atualizar"} Admin
          </h1>
          <FormField>
            <FormInputSplitContainer>
              <Controller
                render={({ field, fieldState }) => (
                  <Input
                    inputWidth="100%"
                    label="Nome"
                    maxLength={50}
                    errors={fieldState.error?.message}
                    autoFocus={true}
                    {...field}
                  />
                )}
                name="nome"
                control={control}
              />

              <Controller
                render={({ field, fieldState }) => (
                  <Input
                    inputWidth="100%"
                    label="Sobrenome"
                    maxLength={50}
                    errors={fieldState.error?.message}
                    {...field}
                  />
                )}
                name="sobrenome"
                control={control}
              />
            </FormInputSplitContainer>
          </FormField>

          <FormField>
            <Controller
              render={({ field, fieldState }) => (
                <Input
                  inputWidth="100%"
                  label="Email"
                  maxLength={50}
                  disabled={id !== "0"}
                  errors={fieldState.error?.message}
                  {...field}
                />
              )}
              name="email"
              control={control}
            />
          </FormField>
          {id === "0" && (
            <FormField>
              <Controller
                name="password"
                control={control}
                render={({ field, fieldState }) => {
                  const [showPassword, setShowPassword] = useState(false);

                  return (
                    <Input
                      id="password"
                      inputWidth="100%"
                      type={showPassword ? "text" : "password"}
                      label="Senha"
                      maxLength={50}
                      errors={fieldState.error?.message}
                      {...field}
                      // Passa o ícone como elemento ao final do input
                      endIcon={
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          style={{
                            background: "none",
                            border: "none",
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            padding: 0,
                          }}
                        >
                          {showPassword ? (
                            <FiEyeOff
                              size={20}
                              color={theme.palette.primary.dark}
                            />
                          ) : (
                            <FiEye
                              size={20}
                              color={theme.palette.primary.dark}
                            />
                          )}
                        </button>
                      }
                    />
                  );
                }}
              />
            </FormField>
          )}

          <FormField>
            <Controller
              render={({ field, fieldState }) => (
                <Input
                  inputWidth="100%"
                  label="CPF"
                  value={applyCpfMask(field.value || "")}
                  maxLength={50}
                  disabled={id !== "0"}
                  errors={fieldState.error?.message}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    field.onChange(applyCpfMask(e.target.value))
                  }
                />
              )}
              name="cpf"
              control={control}
            />
          </FormField>

          <FormField>
            <Controller
              render={({ field, fieldState }) => (
                <Input
                  inputWidth="100%"
                  label="Telefone"
                  value={applyTelMask(field.value || "")}
                  maxLength={50}
                  errors={fieldState.error?.message}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    field.onChange(applyTelMask(e.target.value))
                  }
                />
              )}
              name="telefone"
              control={control}
            />
          </FormField>
          <SwitchContainer>
            <label>
              <SwitchInput
                theme={theme}
                type="checkbox"
                checked={acceptNotifications}
                onChange={() => setAcceptNotifications(!acceptNotifications)}
              />
              <SwitchSlider />
            </label>
            <SwitchLabel theme={theme}>
              Aceita notificações no Whatsapp?
            </SwitchLabel>
          </SwitchContainer>
        </FormContainer>

        <ButtonsContainer>
          <CloseButton theme={theme} type="button" onClick={GoBack}>
            Fechar
          </CloseButton>
          <SubmitButton theme={theme} type="submit">
            {loading && (
              <LoadingContainer>
                <CircularProgress
                  sx={{ color: theme.palette.primary.contrastText }}
                  size={20}
                />
              </LoadingContainer>
            )}

            {!loading && "Salvar"}
          </SubmitButton>
        </ButtonsContainer>
      </form>
      <ToastContainer position="top-center" autoClose={2000} />
    </>
  );
}
