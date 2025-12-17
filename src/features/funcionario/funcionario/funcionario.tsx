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
import { useEffect, useMemo, useState } from "react";
import { funcionarioBaseSchema, funcionarioCreateSchema } from "./schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { FuncionarioDto } from "../../../model/funcionario/funcionarioDto";
import localStorageService from "../../../services/app/localStorageService";
import { useAppDispatch, useAppSelector } from "../../../app/store/hooks";
import { actions } from "../../../app/store/rootReducer";

import { z } from "zod";
import { CircularProgress, useTheme } from "@mui/material";
import { LoadingContainer } from "../../../components/boardPanel/styled";
import { FormInput as Input } from "../../../components/inputForm/inputForm";
import { ApiError } from "../../../services/app/types.ts/error";
import { FiEyeOff, FiEye } from "react-icons/fi";

export function Funcionario() {
  const { id } = useParams<{ id: string }>();
  const funcionarios = useAppSelector((state) => state.funcionario.list);

  const funcionarioEscolhido = funcionarios.find((f) => f.id == id);
  const theme = useTheme();
  const loading = useAppSelector((state) => state.funcionario.loading);
  // const [loading, setLoading] = useState<boolean>(false);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [acceptNotifications, setAcceptNotifications] =
    useState<boolean>(false);

  const funcionarioSchemaFinal = useMemo(() => {
    return id == "0" ? funcionarioCreateSchema : funcionarioBaseSchema;
  }, [id]);

  type funcionarioTypeFinal = z.infer<typeof funcionarioSchemaFinal>;

  const {
    handleSubmit,
    reset,
    control,
    formState: {},
  } = useForm<funcionarioTypeFinal>({
    resolver: zodResolver(funcionarioSchemaFinal),
    defaultValues: {
      cpf: "",
      email: "",
      nome: "",
      password: "",
      sobrenome: "",
      telefone: "",
    },
  });

  useEffect(() => {
    if (funcionarioEscolhido) {
      reset({
        cpf: funcionarioEscolhido.cpf,
        email: funcionarioEscolhido.email,
        nome: funcionarioEscolhido.nome,
        sobrenome: funcionarioEscolhido.sobrenome,
        telefone: funcionarioEscolhido.telefone,
      });

      setAcceptNotifications(!funcionarioEscolhido.aceitaMsgWhastApp);
    }
  }, [funcionarioEscolhido]);

  //Funções que aplicam máscara de CPF E TELEFONE
  const applyCpfMask = (value: string) => {
    if (value.length > 14) return value.substring(0, 14);
    return value
      .replace(/\D/g, "")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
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
    navigate("/funcionario");
  };

  //OnSubmit
  const onSubmit = async (data: funcionarioTypeFinal) => {
    // setLoading(true);
    try {
      const cleanedPayload: FuncionarioDto = {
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
        response = await dispatch(actions.funcionario.create(cleanedPayload));
      } else {
        response = await dispatch(actions.funcionario.update(cleanedPayload));
      }
      if (!(response.payload instanceof ApiError)) {
        dispatch(actions.funcionario.clear());
        if (id !== "0") {
          GoBack();
        } else {
          reset();
          setAcceptNotifications(false);
        }
      }
    } catch (Error: any) {
      console.log("Ocorreu um erro: ", Error);
    } finally {
      // setLoading(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <FormContainer>
          <h1 style={{ marginBottom: "10px" }}>
            {id === "0" ? "Criar" : "Atualizar"} Funcionário
          </h1>

          <FormField>
            <FormInputSplitContainer>
              <Controller
                render={({ field, fieldState }) => (
                  <Input
                    id="nome"
                    inputWidth="100%"
                    label="Nome"
                    maxLength={50}
                    autoFocus={true}
                    errors={fieldState.error?.message}
                    {...field}
                  />
                )}
                name="nome"
                control={control}
              />

              <Controller
                render={({ field, fieldState }) => (
                  <Input
                    id="sobrenome"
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
                  id="email"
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
                  id="cpf"
                  inputWidth="100%"
                  label="CPF"
                  value={applyCpfMask(field.value || "")}
                  disabled={id !== "0"}
                  maxLength={50}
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
                  id="telefone"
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
              <SwitchSlider id="checkbox" />
            </label>
            <SwitchLabel theme={theme}>
              Aceita notificações no Whatsapp?
            </SwitchLabel>
          </SwitchContainer>
        </FormContainer>

        <ButtonsContainer>
          <CloseButton
            id="closeBtn"
            theme={theme}
            type="button"
            onClick={GoBack}
          >
            Fechar
          </CloseButton>
          <SubmitButton id="submitBtn" theme={theme} type="submit">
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
    </>
  );
}
