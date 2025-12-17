import {
  ButtonsContainer,
  CloseButton,
  FormContainer,
  FormField,
  IconButton,
  SelectIconButton,
  SubmitButton,
} from "../styled";
import { FormInput as Input } from "../../../components/inputForm/inputForm";
import { categoriaInfoSchema, categoriaInfoType } from "./schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import {
  Checkbox,
  CircularProgress,
  Dialog,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  useTheme,
} from "@mui/material";
import { useEffect, useState } from "react";
import { getColorIcon, iconOptions } from "../../../util/iconOptions";
import { ToastContainer, toast } from "react-toastify";

import { useAppDispatch, useAppSelector } from "../../../app/store/hooks";
import { actions } from "../../../app/store/rootReducer";
import { ApiError } from "../../../services/app/types.ts/error";
import { LoadingContainer } from "../../../components/boardPanel/styled";
import { CorEnum } from "../../../model/enum/corEnum";
import { CategoriaInfoDto } from "../../../model/info/categoriaInfoDto";

export function CategoriaInfoForm() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const loading = useAppSelector((state) => state.categoriaInfo.loading);

  const [isAtivo, setIsAtivo] = useState<boolean>(false);

  const categorias = useAppSelector((state) => state.categoriaInfo.list);
  const categoriaEscolhida = categorias.find((c) => c.id == id);

  //Sessão Ícone
  const [iconModalOpen, setIconModalOpen] = useState<boolean>(false);
  const [selectedIcon, setSelectedIcon] = useState<string | null>(null);
  const SelectedIconComponent = iconOptions.find(
    (icon) => icon.name === selectedIcon
  )?.Icon;

  const handleIconClick = (iconName: string) => {
    setSelectedIcon(iconName);
    setIconModalOpen(false);
  };

  //RHF
  const {
    handleSubmit,
    reset,
    watch,
    control,
    formState: {},
  } = useForm<categoriaInfoType>({
    resolver: zodResolver(categoriaInfoSchema),
    defaultValues: {
      descricao: "",
      nome: "",
    },
  });

  useEffect(() => {
    if (categoriaEscolhida) {
      reset({
        descricao: categoriaEscolhida.descricao,
        nome: categoriaEscolhida.nome,
        cor: categoriaEscolhida.cor,
      });
      setIsAtivo(categoriaEscolhida.ativa);
      setSelectedIcon(categoriaEscolhida.iconeNome);
    }
  }, [categoriaEscolhida]);

  const cor = watch("cor");

  const OnSubmit = async (data: categoriaInfoType) => {
    if (!selectedIcon) {
      toast.error("O ícone é obrigatório");
      return;
    }

    let corNome;
    if (data.cor) {
      corNome = Object.entries(CorEnum).find(
        ([, value]) => data.cor == value
      )?.[0];
    }

    const payload: CategoriaInfoDto = {
      descricao: data.descricao,
      nome: data.nome,
      iconeNome: selectedIcon,
      key: id !== "0" ? Number(id) : undefined,
      ativa: isAtivo,
      cor: data.cor,
      corNome: corNome,
    };
    try {
      let response;
      if (id !== "0") {
        response = await dispatch(actions.categoriaInfo.update(payload));
      } else {
        response = await dispatch(actions.categoriaInfo.create(payload));
      }
      if (!(response.payload instanceof ApiError)) {
        dispatch(actions.categoriaInfo.clear());
        if (id !== "0") {
          GoBack();
        } else {
          reset();
          setSelectedIcon(null);
          setIsAtivo(false);
        }
      }
    } catch (Error: any) {
      console.log("Ocorreu um erro: ", Error);
    }
  };

  const GoBack = () => {
    navigate("/info/categorias");
  };

  return (
    <form onSubmit={handleSubmit(OnSubmit)}>
      <FormContainer>
        <h1 style={{ marginBottom: 10 }}>
          {id !== "0" ? "Atualizar" : "Criar"} Categoria
        </h1>

        <FormField>
          <Controller
            render={({ field, fieldState }) => (
              <Input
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
            render={({ field, fieldState }) => (
              <Input
                label="Descrição"
                isMultiline={true}
                rows={8}
                errors={fieldState.error?.message}
                {...field}
              />
            )}
            name="descricao"
            control={control}
          />
        </FormField>

        <FormField>
          <Controller
            control={control}
            name="cor"
            render={({ field, fieldState }) => (
              <FormControl fullWidth error={!!fieldState.error}>
                <InputLabel id="cor-label">Cor do Ícone</InputLabel>
                <Select
                  {...field}
                  labelId="cor-label"
                  label="Cor do Ícone"
                  id="cor-select"
                  value={field.value ?? ""}
                  onChange={(e) => field.onChange(Number(e.target.value))}
                  displayEmpty
                >
                  <MenuItem value={undefined} disabled>
                    Escolha a cor do ícone
                  </MenuItem>

                  {Object.entries(CorEnum)
                    .filter(([, value]) => typeof value === "number")
                    .map(([key, value]) => (
                      <MenuItem key={value} value={value}>
                        {key}
                      </MenuItem>
                    ))}
                </Select>
                {fieldState.error && (
                  <span style={{ color: "red", fontSize: 12 }}>
                    {fieldState.error.message}
                  </span>
                )}
              </FormControl>
            )}
          />
        </FormField>

        <FormField>
          <FormControlLabel
            control={
              <Checkbox
                checked={isAtivo}
                onChange={(e) => setIsAtivo(e.target.checked)}
                sx={{
                  strokeWidth: "0.4",
                  transform: "scale(1.4)",
                  color: theme.palette.primary.dark,
                  "&.Mui-checked": {
                    color: theme.palette.primary.main,
                  },
                }}
              />
            }
            label="Ativo"
          />
        </FormField>

        <FormField>
          <InputLabel>Ícone:</InputLabel>

          {SelectedIconComponent && (
            <IconButton
              theme={theme}
              type="button"
              style={{ marginBottom: 10 }}
            >
              <SelectedIconComponent color={getColorIcon(cor ?? 0)} size={30} />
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
                  <IconButton
                    theme={theme}
                    style={{}}
                    onClick={() => handleIconClick(name)}
                  >
                    <Icon color={getColorIcon(cor ?? 0)} size={30} />
                  </IconButton>
                </Grid>
              ))}
            </Grid>
          </DialogContent>
        </Dialog>
      </FormContainer>

      <ButtonsContainer>
        <CloseButton
          theme={theme}
          type="button"
          onClick={() => {
            GoBack();
          }}
        >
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

      <ToastContainer autoClose={2000} position="top-center" />
    </form>
  );
}
