import {
  Box,
  Button,
  CircularProgress,
  Modal,
  Typography,
  useTheme,
} from "@mui/material";
import { useAppDispatch, useAppSelector } from "../../../app/store/hooks";
import { useEffect, useRef, useState } from "react";
import { meusDadosSchema, meusDadosType } from "./schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { FormInput as Input } from "../../../components/inputForm/inputForm";
import { UsuarioDto } from "../../../model/usuarios/usuarioDto";
import localStorageService from "../../../services/app/localStorageService";

import {
  SwitchContainer,
  SwitchInput,
  SwitchSlider,
  SwitchLabel,
} from "../../comunicacao/enquete/styled";
import { actions } from "../../../app/store/rootReducer";
import { toast, ToastContainer } from "react-toastify";
import { ApiError } from "../../../services/app/types.ts/error";
import { LoadingContainer } from "../../../components/boardPanel/styled";
import { ContainsFilter, SearchResultDto } from "../../../model/pi/search";

interface Props {
  open: boolean;
  onClose: () => void;
}

export function MeusDadosModal({ onClose, open }: Props) {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const style = {
    position: "absolute" as const,
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 600,
    bgcolor: "background.paper",
    p: 4,
    borderRadius: 2,
    display: "flex", // <== Adicionado
    flexDirection: "column", // <== Adicionado
    gap: 3, // use 'theme.spacing' unit (2 = 16px se spacing = 8px)
  };
  const [loading, setLoading] = useState<boolean>(false);
  const user = useAppSelector((state) => state.auth);
  const [administradores, setAdmins] = useState<SearchResultDto<UsuarioDto>>();
  const [funcionarios, setfuncionarios] =
    useState<SearchResultDto<UsuarioDto>>();
  // const funcionarios = useAppSelector((state) => state.funcionario.list);
  const [id, setId] = useState<number>();
  const [acceptNotifications, setAcceptNotifications] = useState<
    boolean | undefined
  >(false);
  const roleText = user?.roles?.[0]?.text;

  const {
    handleSubmit,
    reset,
    control,
    formState: {},
  } = useForm<meusDadosType>({
    resolver: zodResolver(meusDadosSchema),
    defaultValues: {
      cpf: "",
      email: "",
      nome: "",
      sobrenome: "",
      telefone: "",
    },
  });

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
  const defaultFilter: ContainsFilter = useRef({
    paths: ["Nome"],
    value: undefined,
    page: 1,
    pageSize: 25,
    sortFieldsSet: [{ Key: "nome", Value: 0 }],
  }).current;

  // Buscagem de Admins ou Funcionarios
  useEffect(() => {
    if (!open || !user || !user.roles || user.roles.length === 0) return;

    if (roleText === "ADMIN") {
      dispatch(actions.admin.getFilteredAdmin({ params: defaultFilter }))
        .unwrap()
        .then((res) => setAdmins(res));
    } else if (roleText === "FUNCIONARIO") {
      dispatch(actions.funcionario.getFiltered(defaultFilter))
        .unwrap()
        .then((res) => setfuncionarios(res));
    }
  }, [open, user]);

  // Renderização dos dados no input
  useEffect(() => {
    if (!open || !user || !user.roles || user.roles.length === 0) return;

    if (roleText === "ADMIN" && administradores?.data) {
      const adminSelecionado = administradores.data.find(
        (a) => a.id == user.id
      );
      if (adminSelecionado) {
        reset({
          nome: adminSelecionado.nome,
          sobrenome: adminSelecionado.sobrenome,
          cpf: adminSelecionado.cpf,
          email: adminSelecionado.email,
          telefone: adminSelecionado.telefone,
        });
        setAcceptNotifications(adminSelecionado.aceitaMsgWhastApp);
        setId(adminSelecionado.id);
      }
    } else if (roleText === "FUNCIONARIO" && funcionarios?.data) {
      const funcionarioSelecionado = funcionarios.data.find(
        (f) => f.id == user.id
      );
      if (funcionarioSelecionado) {
        reset({
          nome: funcionarioSelecionado.nome,
          sobrenome: funcionarioSelecionado.sobrenome,
          cpf: funcionarioSelecionado.cpf,
          email: funcionarioSelecionado.email,
          telefone: funcionarioSelecionado.telefone,
        });
        setAcceptNotifications(funcionarioSelecionado.aceitaMsgWhastApp);
        setId(funcionarioSelecionado.id);
      }
    } else if (roleText === "SA") {
      reset({
        nome: user.nome,
        sobrenome: user.sobrenome,
        email: user.email,
      });
    }
  }, [administradores, funcionarios, open]);

  const onSubmit = async (data: meusDadosType) => {
    setLoading(true);
    const cleanedPayload: UsuarioDto = {
      aceitaMsgWhastApp: acceptNotifications,
      nome: data.nome,
      sobrenome: data.sobrenome,
      cpf: data.cpf.replace(/\D/g, ""),
      telefone: data.telefone.replace(/\D/g, ""),
      email: data.email,
      tenantId: localStorageService.getItem("tenant"),
      key: id,
    };

    try {
      let response;
      if (roleText == "ADMIN") {
        response = await dispatch(
          actions.admin.updateAdmin({ data: cleanedPayload })
        );
      } else if (roleText == "FUNCIONARIO") {
        response = await dispatch(actions.funcionario.update(cleanedPayload));
      }

      if (!(response?.payload instanceof ApiError)) {
        dispatch(
          actions.auth.updateNomeCompleto(
            `${cleanedPayload.nome} ${cleanedPayload.sobrenome}`
          )
        );
        toast.success("Dados atualizados com sucesso");
        setTimeout(() => {
          onClose();
        }, 2500);
      }
    } catch (Error) {
      console.log("Ocorreu um erro: ", Error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={style}>
        <Typography variant="h6" gutterBottom>
          Meus Dados
        </Typography>

        <Controller
          control={control}
          name="nome"
          disabled={roleText === "SA"}
          render={({ field, fieldState }) => (
            <Input label="Nome" errors={fieldState.error?.message} {...field} />
          )}
        />

        <Controller
          control={control}
          name="sobrenome"
          disabled={roleText === "SA"}
          render={({ field, fieldState }) => (
            <Input
              label="Sobrenome"
              errors={fieldState.error?.message}
              {...field}
            />
          )}
        />

        <Controller
          control={control}
          name="email"
          disabled
          render={({ field, fieldState }) => (
            <Input
              label="E-mail"
              errors={fieldState.error?.message}
              {...field}
            />
          )}
        />

        <Controller
          control={control}
          name="cpf"
          disabled
          render={({ field, fieldState }) => (
            <Input label="CPF" errors={fieldState.error?.message} {...field} />
          )}
        />

        <Controller
          control={control}
          name="telefone"
          render={({ field, fieldState }) => (
            <Input
              label="Telefone"
              disabled={roleText === "SA"}
              value={applyTelMask(field.value ?? "")}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                field.onChange(applyTelMask(e.target.value))
              }
              errors={fieldState.error?.message}
            />
          )}
        />

        <SwitchContainer>
          <label>
            <SwitchInput
              disabled={roleText == "SA"}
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

        {roleText !== "SA" && (
          <Button
            variant="contained"
            onClick={handleSubmit(onSubmit)}
            sx={{ mt: 2 }}
          >
            {loading && (
              <LoadingContainer>
                <CircularProgress
                  sx={{ color: theme.palette.primary.contrastText }}
                  size={20}
                />
              </LoadingContainer>
            )}

            {!loading && "Alterar"}
          </Button>
        )}

        <ToastContainer autoClose={2500} position="top-center" />
      </Box>
    </Modal>
  );
}
