import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../app/store/hooks";
import {
  ButtonsContainer,
  CloseButton,
  FormContainer,
  FormField,
  SelectIconButton,
  SubmitButton,
  IconButton,
} from "./styled";
import {
  CircularProgress,
  Dialog,
  DialogContent,
  DialogTitle,
  FormControl,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  useTheme,
} from "@mui/material";

import { iconOptions } from "../../../util/iconOptions";
import { useNavigate, useParams } from "react-router-dom";
import { actions } from "../../../app/store/rootReducer";
import { DialogoPreConfigDto } from "../../../model/relacionamento/dialogo/dialogoPreConfigDto";
import { toast, ToastContainer } from "react-toastify";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { LoadingContainer } from "../../../components/boardPanel/styled";
import { FormInput as Input } from "../../../components/inputForm/inputForm";
import { ApiError } from "../../../services/app/types.ts/error";

export function PreConfig() {
  const theme = useTheme();
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const loading = useAppSelector((state) => state.dialogoPreConfig.loading);
  // const [loading, setLoading] = useState<boolean>(false);
  const secretarias = useAppSelector((state) => state.secretaria.list);
  // const [nome, setNome] = useState<string>("");
  // const [secretariaId, setSecretariaId] = useState<string>("");
  // const [assunto, setAssunto] = useState<number>();
  const [iconModalOpen, setIconModalOpen] = useState<boolean>(false);
  const [selectedIcon, setSelectedIcon] = useState<string | null>(null);

  const [preConfigList, setPreConfigList] = useState<DialogoPreConfigDto[]>([]);
  const [preconfig, setPreConfig] = useState<DialogoPreConfigDto>();
  const preConfigEscolhido = preConfigList.find((p) => p.id == id);

  const preConfigSchema = z.object({
    nome: z.string().min(1, "O nome é obrigatório"),
    assuntoDialogoEnum: z.preprocess(
      (val) => (val !== "" ? Number(val) : undefined),
      z.number({ message: "Escolha o tipo da preconfig" })
    ),
    secretariaId: z.string().min(1, "Escolha a secretaria responsável"),
  });

  type preConfigSchemaType = z.infer<typeof preConfigSchema>;

  const {
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<preConfigSchemaType>({
    resolver: zodResolver(preConfigSchema),
    defaultValues: {
      assuntoDialogoEnum: undefined,
      secretariaId: "",
      nome: "",
    },
  });

  const SelectedIconComponent = iconOptions.find(
    (icon) => icon.name === selectedIcon
  )?.Icon;

  const handleIconClick = (iconName: string) => {
    setSelectedIcon(iconName);
    setIconModalOpen(false);
  };

  // UseEffect para pegar a lista de preconfigs
  useEffect(() => {
    async function renderPreConfigs() {
      const response = await dispatch(actions.dialogoPreConfig.getAll({}));
      const data = response.payload as DialogoPreConfigDto[];
      setPreConfigList(data);
    }

    renderPreConfigs();
  }, []);

  //  GetOne para capturar os dados
  useEffect(() => {
    if (preConfigEscolhido) {
      async function renderPreConfig() {
        const response = await dispatch(
          actions.dialogoPreConfig.get(preConfigEscolhido?.id)
        );
        const data = response.payload as DialogoPreConfigDto;
        setPreConfig(data);
      }

      renderPreConfig();
    }
  }, [preConfigEscolhido]);

  useEffect(() => {
    if (preconfig) {
      reset({
        nome: preconfig.nome,
        assuntoDialogoEnum: preconfig.assuntoDialogoEnum,
        secretariaId: preconfig.secretariaId,
      });
      setSelectedIcon(preconfig.iconeNome);
    }
  }, [preconfig]);

  const sendGoBack = () => {
    navigate("/dialogo/preconfig");
  };

  async function createEditPreConfig(data: preConfigSchemaType) {
    if (!selectedIcon) {
      toast.error("O ícone é obrigatório");
      return;
    }

    // setLoading(true);

    const payload: DialogoPreConfigDto = {
      nome: data.nome,
      assuntoDialogoEnum: data.assuntoDialogoEnum,
      iconeNome: selectedIcon,
      secretariaId: data.secretariaId,
      tituloPadrao: data.nome,
      key: id !== "0" ? Number(id) : undefined,
    };

    try {
      let response;
      if (id !== "0") {
        response = await dispatch(actions.dialogoPreConfig.update(payload));
      } else {
        response = await dispatch(actions.dialogoPreConfig.create(payload));
      }

      if (!(response.payload instanceof ApiError)) {
        if (id !== "0") {
          sendGoBack();
        } else {
          reset();
          setSelectedIcon(null);
        }
      }
    } catch (Error: any) {
      console.log("Ocorreu um erro: ", Error);
    } finally {
      // setLoading(false);
    }
  }

  return (
    <FormContainer>
      <form onSubmit={handleSubmit(createEditPreConfig)}>
        <h1 style={{ marginBottom: "10px" }}>
          {" "}
          {id !== "0" ? "Editar Pre-Config" : "Criar Pre-Config"}{" "}
        </h1>
        <FormField>
          <Controller
            render={({ field, fieldState }) => (
              <Input
                inputWidth="100%"
                label="Nome"
                errors={fieldState.error?.message}
                autoFocus={true}
                {...field}
              />
            )}
            name="nome"
            control={control}
          />
        </FormField>

        <FormField>
          <Controller
            name="assuntoDialogoEnum"
            control={control}
            defaultValue={undefined}
            render={({ field }) => (
              <FormControl fullWidth error={!!errors.assuntoDialogoEnum}>
                <InputLabel id="assunto-label">Tipo</InputLabel>
                <Select
                  {...field}
                  value={field.value ?? ""}
                  labelId="assunto-label"
                  id="assunto-select"
                  label="Tipo"
                  displayEmpty
                >
                  <MenuItem value={undefined} disabled>
                    Selecione o tipo que deseja
                  </MenuItem>
                  <MenuItem value={1}>Denúncia</MenuItem>
                  <MenuItem value={2}>Reclamação</MenuItem>
                  <MenuItem value={3}>Solicitação</MenuItem>
                  <MenuItem value={4}>Sugestão</MenuItem>
                  <MenuItem value={5}>Elogio</MenuItem>
                </Select>
                {errors.assuntoDialogoEnum && (
                  <FormHelperText>
                    {errors.assuntoDialogoEnum.message}
                  </FormHelperText>
                )}
              </FormControl>
            )}
          />
        </FormField>

        <FormField>
          <Controller
            name="secretariaId"
            control={control}
            defaultValue={""}
            render={({ field }) => (
              <FormControl fullWidth error={!!errors.secretariaId}>
                <InputLabel id="secretaria-label">Secretaria</InputLabel>
                <Select
                  {...field}
                  labelId="secretaria-label"
                  id="secretaria-select"
                  label="Secretaria"
                  displayEmpty
                >
                  <MenuItem value={undefined} disabled>
                    Selecione a secretaria desejada
                  </MenuItem>
                  {secretarias.map((s) => (
                    <MenuItem key={s.id} value={s.id}>
                      {s.nome}
                    </MenuItem>
                  ))}
                </Select>
                {errors.secretariaId && (
                  <FormHelperText>{errors.secretariaId.message}</FormHelperText>
                )}
              </FormControl>
            )}
          />
        </FormField>

        <FormField>
          <InputLabel>Ícone:</InputLabel>

          {SelectedIconComponent && (
            <IconButton type="button" theme={theme}>
              <SelectedIconComponent
                color={theme.palette.primary.dark}
                size={30}
              />
            </IconButton>
          )}
          <FormField>
            <SelectIconButton
              theme={theme}
              onClick={() => setIconModalOpen(true)}
            >
              Selecionar icone
            </SelectIconButton>
          </FormField>
        </FormField>

        {/* Modal de seleção de ícone */}
        <Dialog
          open={iconModalOpen}
          onClose={() => setIconModalOpen(false)}
          maxWidth="lg"
          fullWidth
        >
          <DialogTitle>Selecionar Ícone</DialogTitle>
          <DialogContent>
            <Grid container spacing={1}>
              {iconOptions.map(({ name, Icon }) => (
                <Grid item xs={1} key={name}>
                  <IconButton onClick={() => handleIconClick(name)}>
                    <Icon color={theme.palette.primary.dark} size={30} />
                  </IconButton>
                </Grid>
              ))}
            </Grid>
          </DialogContent>
        </Dialog>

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
      <ToastContainer position="top-center" autoClose={2000} />
    </FormContainer>
  );
}
