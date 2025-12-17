// import { Checkbox } from "antd";
import {
  ButtonsContainer,
  CloseButton,
  FormContainer,
  FormField,
  SubmitButton,
} from "./styled";
import { useEffect, useState } from "react";
// import dayjs, { Dayjs } from "dayjs";
// import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
// import { FormControlLabel } from "@mui/material";
import { useAppDispatch, useAppSelector } from "../../app/store/hooks";
import { actions } from "../../app/store/rootReducer";
import { NotificationBroadcastDto } from "../../model/notification/notificationBroadcastDto";
import { NotificationUnicastDto } from "../../model/notification/notificationUnicastDto";
import { IPiLookupModel } from "../../model/pi/search";

import { useNavigate, useParams } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { useTheme } from "@mui/material/styles";
import {
  CircularProgress,
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
} from "@mui/material";
import { LoadingContainer } from "../../components/boardPanel/styled";
import { FormInput as Input } from "../../components/inputForm/inputForm";
import { ApiError } from "../../services/app/types.ts/error";

export function Notificacao() {
  const theme = useTheme();
  const [target, setTarget] = useState<number>();
  const [user, setUser] = useState<number>();
  const [group, setGroup] = useState<string>("");
  const loading = useAppSelector(
    (state) =>
      state.notificacao.loading ||
      state.notificacaoBroadcast.loading ||
      state.notificacaoUnicast.loading
  );
  // const [loading, setLoading] = useState<boolean>(false);
  const [prioridade, setPrioridade] = useState<number | undefined>(undefined);
  const [clientes, setClientes] = useState<IPiLookupModel<number>[]>([]);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { id } = useParams<{ id: string }>();
  const [notification, setNotification] = useState<
    NotificationUnicastDto | NotificationBroadcastDto
  >();
  // const [dateAgendamento, setDateAgendamento] = useState<Dayjs | null>(null);

  //Pegando o notification compatível com o ID para buscar todos os dados dele no useEffect
  const notificationState = useAppSelector((state) => state.notificacao.list);
  const notificationEscolhida = notificationState.find((n) => n.id == id);

  const notificacaoSchema = z.object({
    title: z.string().min(1, "O nome é obrigatório"),
    body: z.string().min(1, "O corpo da mensagem é obrigatória"),
    tipo: z.preprocess(
      (val) => (val !== "" ? Number(val) : undefined),
      z.number({ message: "Escolha o tipo da notificação" })
    ),
    // prioridade: z.preprocess(
    //   (val) => (val !== "" ? Number(val) : undefined),
    //   z.number({ message: "Escolha a prioridade da notificação" })
    // ),
  });

  type notificacaoSchemaType = z.infer<typeof notificacaoSchema>;

  const {
    handleSubmit,
    reset,
    watch,
    control,
    formState: { errors },
  } = useForm<notificacaoSchemaType>({
    resolver: zodResolver(notificacaoSchema),
    defaultValues: {
      title: "",
      body: "",
      tipo: undefined,
      // prioridade: undefined,
    },
  });

  const whatsappCheck = watch("tipo");

  //UseEffect para renderizar os clientes para o select e o Notification escolhido
  useEffect(() => {
    async function renderClientes() {
      const response = await dispatch(actions.wa.GetUsersWhastappEnabled({}));
      setClientes(response.payload as IPiLookupModel<number>[]);
    }

    async function renderNotification() {
      try {
        // Caso o tipoEnum for 1, ele renderizará o getOne do Unicast:
        if (notificationEscolhida?.tipoEnum == 1) {
          const response = await dispatch(actions.notificacaoUnicast.get(id));
          const data = response.payload as NotificationUnicastDto;
          setNotification(data);
        } else if (notificationEscolhida?.tipoEnum == 3) {
          const response = await dispatch(actions.notificacaoBroadcast.get(id));
          const data = response.payload as NotificationBroadcastDto;
          setNotification(data);
        }
      } catch (Error: any) {
        console.log("Ocorreu um erro: ", Error);
      }
    }

    renderNotification();
    renderClientes();
  }, []);

  //UseEffect para aplicar os dados nos inputs
  useEffect(() => {
    if (notification) {
      reset({
        title: notification.title,
        body: notification.body,
        // prioridade: notification.prioridadeEnum,
        tipo: notification.destinoEnum,
      });
      // setDateAgendamento(dayjs(notification.dhAgendamento));
      setTarget(notification.tipoEnum);
      setPrioridade(notification.prioridadeEnum);
      if ("usuarioId" in notification) {
        setUser(notification.usuarioId);
      }
    }
  }, [notification, reset]);

  function sendGoBack() {
    navigate("/notificacao");
  }

  async function handleCreateNotification(data: notificacaoSchemaType) {
    // setLoading(true);

    const payload = {
      title: data.title,
      body: data.body,
      destinoEnum: data.tipo,
      prioridadeEnum: data.tipo == 2 ? undefined : prioridade,
      dhAgendamento: undefined,
      // dateAgendamento && dayjs(dateAgendamento).isValid()
      //   ? dateAgendamento.toISOString()
      //   : undefined,
      usuarioId: target == 1 ? user : undefined,
      key: id !== "0" ? Number(id) : undefined,
    };

    try {
      //
      // SESSÃO PARA EDITAR
      //
      let response;
      if (id !== "0") {
        if (target == 1 && user) {
          response = await dispatch(actions.notificacaoUnicast.update(payload));
        } else if (target == 2) {
          //TODO está para ser criado
          console.log("Está para ser criado");
        } else if (target == 3) {
          response = await dispatch(
            actions.notificacaoBroadcast.update(payload)
          );
        }
      }

      //SESSÃO PARA CRIAR
      else {
        if (target === 1 && user) {
          response = await dispatch(actions.notificacaoUnicast.create(payload));
        } else if (target === 2) {
          //TODO está para ser criado
          console.log("Está para ser criado");
        } else if (target === 3) {
          response = await dispatch(
            actions.notificacaoBroadcast.create(payload)
          );
        }
      }

      if (!(response?.payload instanceof ApiError)) {
        dispatch(actions.notificacaoUnicast.clear());
        dispatch(actions.notificacaoBroadcast.clear());
        if (id !== "0") {
          sendGoBack();
        } else {
          reset({
            tipo: undefined,
          });
          setTarget(undefined);
          setUser(undefined);
          setPrioridade(undefined);
          setGroup("");
        }
      }
    } catch (erro: any) {
      console.log("Ocorreu um erro: ", erro);
    } finally {
      // setLoading(false);
    }
  }

  return (
    <FormContainer>
      <form onSubmit={handleSubmit(handleCreateNotification)}>
        <h1 style={{ marginBottom: "10px" }}>
          {id !== "0" ? `Editar notificação` : `Criar notificação`}
        </h1>

        <FormField>
          <Controller
            render={({ field, fieldState }) => (
              <Input
                label="Titulo"
                maxLength={50}
                autoFocus={true}
                errors={fieldState.error?.message}
                {...field}
              />
            )}
            name="title"
            control={control}
          />
        </FormField>

        <FormField>
          <Controller
            name="tipo"
            control={control}
            defaultValue={undefined}
            render={({ field }) => (
              <FormControl fullWidth error={!!errors.tipo}>
                <InputLabel id="tipo-label">Tipo:</InputLabel>
                <Select
                  {...field}
                  label="Tipo"
                  value={field.value ?? ""}
                  labelId="tipo-label"
                  id="tipo-select"
                  displayEmpty
                >
                  <MenuItem value={undefined} disabled>
                    Selecione o tipo
                  </MenuItem>
                  <MenuItem value={1}>Push</MenuItem>
                  <MenuItem value={2}>Whatsapp</MenuItem>
                  <MenuItem value={3}>Ambos</MenuItem>
                </Select>
                {errors.tipo && (
                  <FormHelperText>{errors.tipo.message}</FormHelperText>
                )}
              </FormControl>
            )}
          />
        </FormField>

        <FormField>
          <FormControl fullWidth required>
            <InputLabel id="target-label">Alvo</InputLabel>
            <Select
              labelId="target-label"
              id="target-select"
              value={target ?? ""}
              label="Alvo"
              onChange={(e) => setTarget(Number(e.target.value))}
              displayEmpty
            >
              <MenuItem value={undefined} disabled>
                Selecione o público-alvo da notificação
              </MenuItem>
              <MenuItem value={1}>Um Usuário</MenuItem>
              {/* <MenuItem value={2}>Grupo</MenuItem> */}
              <MenuItem value={3}>Todos</MenuItem>
            </Select>
          </FormControl>
        </FormField>

        {target === 1 ? (
          <FormField>
            <FormControl fullWidth required>
              <InputLabel id="user-label">Escolha o usuário</InputLabel>
              <Select
                labelId="user-label"
                id="user-select"
                value={user}
                onChange={(e) => setUser(Number(e.target.value))}
                label="Escolha o usuário"
                displayEmpty
              >
                <MenuItem value="" disabled>
                  Selecione o usuário alvo da notificação
                </MenuItem>
                {clientes.map((cliente) => (
                  <MenuItem key={cliente.value} value={cliente.value}>
                    {cliente.text}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </FormField>
        ) : (
          <></>
        )}
        {target == 2 ? (
          <FormField>
            <Input
              label="Insira o grupo de usuários"
              name="group"
              value={group ?? ""}
              onChange={(e) => {
                setGroup(e.target.value);
              }}
              required
            />
          </FormField>
        ) : (
          <></>
        )}

        {whatsappCheck != 2 ? (
          <FormField>
            <FormControl fullWidth required>
              <InputLabel id="prioridade-label">Prioridade</InputLabel>
              <Select
                labelId="prioridade-label"
                id="prioridade-select"
                value={prioridade ?? ""}
                onChange={(e) => setPrioridade(Number(e.target.value))}
                label="Prioridade"
                displayEmpty
              >
                <MenuItem value={undefined} disabled>
                  Selecione a prioridade
                </MenuItem>
                <MenuItem value={1}>Default</MenuItem>
                <MenuItem value={2}>Normal</MenuItem>
                <MenuItem value={3}>High</MenuItem>
              </Select>
            </FormControl>
          </FormField>
        ) : (
          <></>
        )}

        <FormField>
          <Controller
            render={({ field, fieldState }) => (
              <Input
                isMultiline={true}
                rows={10}
                label="Mensagem"
                errors={fieldState.error?.message}
                {...field}
              />
            )}
            name="body"
            control={control}
          />
        </FormField>

        {/* <FormField
          style={{ display: "flex", flexDirection: "column", gap: 40 }}
        >
          <FormControlLabel
            control={
              <Checkbox
                style={{ transform: "scale(1.15)" }}
                value={isChecked}
                onChange={(e) => {
                  setIsChecked(e.target.checked);
                }}
              />
            }
            style={{ gap: 10, width: 300 }}
            label="Agendar envio da notificação?"
            sx={{ paddingLeft: 1.5, marginBottom: -3 }}
          />

          <DateTimePicker
            sx={{ width: "50%" }}
            value={dateAgendamento}
            onChange={setDateAgendamento}
            disabled={!isChecked}
          />
        </FormField> */}
        <ButtonsContainer>
          <CloseButton theme={theme} type="button" onClick={sendGoBack}>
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
    </FormContainer>
  );
}
