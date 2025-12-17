import {
  FormContainer,
  FormField,
  InputGroup,
  IconButtonForm,
  ButtonsContainer,
  CloseButton,
  IconButton,
  SubmitButton,
} from "../styled";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Grid,
  Checkbox,
  FormControlLabel,
  CircularProgress,
  InputLabel,
} from "@mui/material";
import { iconOptions } from "../../../util/iconOptions";
import { SelectIconButton } from "../../organograma/secretaria/styled";
import { useEffect, useState } from "react";
import { Plus, X } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { TipoComercioDto } from "../../../model/tipoComercio/tipoComercioDto";
import { useAppDispatch, useAppSelector } from "../../../app/store/hooks";
import { actions } from "../../../app/store/rootReducer";
import { useTheme } from "@mui/material/styles";
import { LoadingContainer } from "../../../components/boardPanel/styled";
import { FormInput as Input } from "../../../components/inputForm/inputForm";
import { ApiError } from "../../../services/app/types.ts/error";

export function TipoComercio() {
  const { id } = useParams<{ id: string }>();
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const loading = useAppSelector((state) => state.tipoComercio.loading);
  // const [loading, setLoading] = useState<boolean>(false);
  const [isAtivo, setIsAtivo] = useState<boolean>(true);
  const [categoria, setCategoria] = useState<string>("");
  const list = useAppSelector((state) => state.tipoComercio.list);
  const comercioSelecionado = list.find((c) => id == c.id);

  //Seleção do ícone
  const [iconModalOpen, setIconModalOpen] = useState<boolean>(false);
  const [selectedIcon, setSelectedIcon] = useState<string | null>(null);
  const SelectedIconComponent = iconOptions.find(
    (icon) => icon.name === selectedIcon
  )?.Icon;

  //Schema
  const tipoComercioSchema = z.object({
    nome: z.string().min(1, "O nome do comércio é obrigatório!"),
    isAtivo: z.boolean().optional(),
    categorias: z
      .array(z.string())
      .min(1, "Adicione pelo menos uma categoria!"),
  });

  type tipoComercioType = z.infer<typeof tipoComercioSchema>;

  const {
    handleSubmit,
    setValue,
    getValues,
    watch,
    reset,
    control,
    formState: { errors },
  } = useForm<tipoComercioType>({
    resolver: zodResolver(tipoComercioSchema),
    defaultValues: {
      nome: "",
      isAtivo: false,
      categorias: [],
    },
  });

  //Render dos dados
  useEffect(() => {
    if (comercioSelecionado) {
      reset({
        nome: comercioSelecionado?.nome,
        categorias: comercioSelecionado.categorias.map((c) => c.nome),
      });
      setSelectedIcon(comercioSelecionado.iconeNome);
      setIsAtivo(comercioSelecionado.isActive);
    }
  }, [comercioSelecionado, reset]);

  const categoriasWatch = watch("categorias") || [];

  const handleIconClick = (iconName: string) => {
    setSelectedIcon(iconName);
    setIconModalOpen(false);
  };

  //Função para salvar categoria
  function savecategoria() {
    if (categoria.trim() === "") return;

    const atual = getValues("categorias") || [];
    const atualizado = [...atual, categoria];

    setValue("categorias", atualizado);
    setCategoria("");
  }

  //Função para deletar categoria
  function deletecategoria(text: string) {
    const atual = getValues("categorias") || [];
    const atualizado = atual.filter((item) => item !== text);
    setValue("categorias", atualizado);
  }

  function sendGoBack() {
    navigate("/tipoComercio");
  }

  async function createTipoCategoria(data: tipoComercioType) {
    if (!selectedIcon) {
      toast.error("O ícone deve ser obrigatório");
      return;
    }
    // setLoading(true);
    try {
      const categoriasSelecionadas = data.categorias.map((categoria) => ({
        nome: categoria,
      }));

      const payload: TipoComercioDto = {
        nome: data.nome,
        iconeNome: selectedIcon ?? "",
        isActive: isAtivo,
        categorias: categoriasSelecionadas,
        key: id !== "0" ? Number(id) : undefined,
      };

      let response;
      if (id !== "0") {
        response = await dispatch(actions.tipoComercio.update(payload));
      } else {
        response = await dispatch(actions.tipoComercio.create(payload));
      }

      if (!(response.payload instanceof ApiError)) {
        dispatch(actions.tipoComercio.clear());
        if (id !== "0") {
          sendGoBack();
        } else {
          reset();
          setIsAtivo(true);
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
    <>
      <form onSubmit={handleSubmit(createTipoCategoria)}>
        <FormContainer>
          <h1 style={{ marginBottom: "10px" }}>
            {id !== "0"
              ? "Atualizar Tipo de Comércio"
              : "Criar Tipo de Comércio"}
          </h1>
          <FormField>
            <Controller
              render={({ field, fieldState }) => (
                <Input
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
          </FormField>

          <FormField>
            <InputGroup>
              <Input
                label="Categorias"
                type="text"
                value={categoria}
                onChange={(e) => setCategoria(e.target.value)}
                inputWidth="90%"
                errors={errors.categorias?.message}
              />
              <IconButtonForm
                theme={theme}
                type="button"
                onClick={savecategoria}
              >
                <Plus />
              </IconButtonForm>
            </InputGroup>
          </FormField>

          <FormField>
            {categoriasWatch.map((categoria, index) => (
              <FormField key={index}>
                <InputGroup>
                  <Input value={categoria} disabled inputWidth="90%" />
                  <IconButtonForm
                    theme={theme}
                    type="button"
                    onClick={() => {
                      deletecategoria(categoria);
                    }}
                  >
                    <X />
                  </IconButtonForm>
                </InputGroup>
              </FormField>
            ))}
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
                      color: theme.palette.primary.main, // Valor personalizado de primaryColorHover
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
                    <IconButton
                      theme={theme}
                      style={{}}
                      onClick={() => handleIconClick(name)}
                    >
                      <Icon color={theme.palette.primary.dark} size={30} />
                    </IconButton>
                  </Grid>
                ))}
              </Grid>
            </DialogContent>
          </Dialog>

          <ButtonsContainer>
            <CloseButton theme={theme} onClick={sendGoBack}>
              FECHAR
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
        </FormContainer>
        <ToastContainer position="top-center" autoClose={2000} />
      </form>
    </>
  );
}
