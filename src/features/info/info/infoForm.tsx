import { useNavigate, useParams } from "react-router-dom";
import {
  ButtonsContainer,
  CloseButton,
  EditorContainer,
  FormContainer,
  FormField,
  ImagePreview,
  ImagePreviewContainer,
  RemoveImageButton,
  SubmitButton,
} from "../styled";
import { FormInput as Input } from "../../../components/inputForm/inputForm";
import { Controller, useForm } from "react-hook-form";
import { infoSchema, infoType } from "./schema";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Checkbox,
  CircularProgress,
  FormControl,
  FormControlLabel,
  InputLabel,
  MenuItem,
  Select,
  useTheme,
} from "@mui/material";
import { useEffect, useRef, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../app/store/hooks";
import { actions } from "../../../app/store/rootReducer";
import { LoadingContainer } from "../../../components/boardPanel/styled";
import { IPiLookupModel } from "../../../model/pi/search";
import { InfoDto } from "../../../model/info/infoDto";

import { ApiError } from "../../../services/app/types.ts/error";
import Fallback from "../../../components/fallback/styled";

export function InformacoesForm() {
  const { id } = useParams<{ id: string }>();
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  // const informacoes = useAppSelector((state) => state.info.list);
  // const informacaoEscolhida = informacoes.find((i) => i.id == id);

  const loading = useAppSelector((state) => state.info.loading);
  const [categorias, setCategorias] = useState<IPiLookupModel<number>[]>([]); //Quando tiver o GetOptions

  const [isAtivo, setIsAtivo] = useState<boolean>(false);

  //Sessão da Imagem

  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  //Função para renderização da Imagem
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];

      if (!["image/png", "image/jpeg"].includes(file.type)) {
        dispatch(
          actions.notification.show({
            message: "Adicione uma imagem PNG, JPG ou JPEG",
            type: "error",
          })
        );
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target) {
          const preview = event.target.result as string;
          setImagePreview(preview);
          setImage(file);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  //Função para remover da Imagem
  const handleRemoveImage = () => {
    setImagePreview(null);
    setImage(null);
  };

  //REACT HOOK FORM
  const {
    handleSubmit,
    reset,
    watch,
    setValue,
    control,
    formState: {},
  } = useForm<infoType>({
    resolver: zodResolver(infoSchema),
    defaultValues: {
      conteudo: "",
      lead: "",
      categoriaId: undefined,
    },
  });

  //Sessão do Quill Editor
  const QUILL_SCRIPT_ID = "quill-script";
  const QUILL_STYLES_ID = "quill-styles";
  const quillRef = useRef<HTMLDivElement>(null);
  const quillInstanceRef = useRef<any>(null);

  // Quill init
  const initQuill = () => {
    if (!quillRef.current || quillInstanceRef.current || !(window as any).Quill)
      return;

    quillRef.current.innerHTML = `
      <div id="quill-editor-container">
        <div class="ql-container ql-snow"></div>
      </div>
    `;

    const editorContainer = quillRef.current.querySelector(
      "#quill-editor-container"
    );

    if (!editorContainer) return;

    const quill = new (window as any).Quill(editorContainer, {
      theme: "snow",
      modules: {
        toolbar: [
          [{ header: [1, 2, 3, false] }],
          ["bold", "italic", "underline"],
          [{ list: "ordered" }, { list: "bullet" }],
          ["link", "image"],
          ["clean"],
        ],
      },
      placeholder: "Digite o conteúdo da informação...",
    });

    quill.on("text-change", () => {
      const html = quill.root.innerHTML;
      setValue("conteudo", html, { shouldValidate: true });
    });

    // Preencher conteúdo salvo
    const existing = watch("conteudo");
    if (existing) {
      quill.root.innerHTML = existing;
    }

    quillInstanceRef.current = quill;
  };

  const cleanupQuill = () => {
    if (quillInstanceRef.current) {
      quillInstanceRef.current.off("text-change");
      quillInstanceRef.current = null;
    }
    if (quillRef.current) {
      quillRef.current.innerHTML = "";
    }
  };

  useEffect(() => {
    if (!document.getElementById(QUILL_STYLES_ID)) {
      const styles = document.createElement("link");
      styles.href = "https://cdn.quilljs.com/1.3.6/quill.snow.css";
      styles.rel = "stylesheet";
      styles.id = QUILL_STYLES_ID;
      document.head.appendChild(styles);
    }

    if ((window as any).Quill) {
      initQuill();
    } else if (!document.getElementById(QUILL_SCRIPT_ID)) {
      const script = document.createElement("script");
      script.src = "https://cdn.quilljs.com/1.3.6/quill.js";
      script.id = QUILL_SCRIPT_ID;
      script.async = true;
      script.onload = initQuill;
      document.body.appendChild(script);
    }

    return () => cleanupQuill();
  }, []);

  //UseEffect para renderizar dados no caso de Edição e para povoar o Categorias
  useEffect(() => {
    //Função para renderizar os dados da Informação
    async function renderInformações(id: string) {
      let response = await dispatch(actions.info.get(id));
      const informacao = response.payload as InfoDto;

      reset({
        lead: informacao.lead,
        conteudo: informacao.conteudo,
        categoriaId: informacao.categoriaId,
      });

      // ⚠️ Atualiza o conteúdo no Quill manualmente
      setTimeout(() => {
        if (quillInstanceRef.current) {
          quillInstanceRef.current.root.innerHTML = informacao.conteudo;
        }
      }, 0);

      setIsAtivo(informacao.ativa);

      if (informacao.fotoCapa && !imagePreview && !image) {
        setImagePreview(informacao.fotoCapa);
      }
    }

    //Função utilizando o GetOptions
    async function renderCategorias() {
      const response = await dispatch(actions.categoriaInfo.getOptions({}));
      setCategorias(response.payload as IPiLookupModel<number>[]);
    }

    if (id !== "0") {
      renderCategorias().then(() => {
        renderInformações(id!);
      });
    } else {
      renderCategorias();
    }
  }, [id]);

  //Funções para fechar a página e de Submit
  const GoBack = () => {
    navigate("/info");
  };

  const onSubmit = async (data: infoType) => {
    let fileExtension;
    let base64img;
    if (image && imagePreview) {
      fileExtension = image.name.split(".").pop() || "";
      base64img = imagePreview.split(",")[1];
    } else {
      base64img = "";
      fileExtension = "";
    }

    const categoriaNome =
      categorias.find((c) => c.value == data.categoriaId)?.text ?? "";

    const payload: InfoDto = {
      lead: data.lead,
      conteudo: data.conteudo,
      ativa: isAtivo,
      extensaoCapa: fileExtension,
      key: id !== "0" ? id : undefined,
      fotoCapa: base64img,
      categoriaId: data.categoriaId,
      categoriaNome: categoriaNome,
    };

    console.log(payload);

    try {
      let response;
      if (id !== "0") {
        response = await dispatch(actions.info.update(payload));
      } else {
        response = await dispatch(actions.info.create(payload));
      }
      if (!(response.payload instanceof ApiError)) {
        dispatch(actions.info.clear());
        if (id !== "0") {
          GoBack();
        } else {
          reset();
          cleanupQuill();
          setIsAtivo(false);
          handleRemoveImage();
          initQuill();
        }
      }
    } catch (Error: any) {
      console.log("Ocorreu um erro: ", Error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <FormContainer>
        <h1 style={{ marginBottom: 10 }}>
          {id !== "0" ? "Atualizar" : "Criar"} Informações
        </h1>

        <FormField>
          <Controller
            render={({ field, fieldState }) => (
              <Input
                label="Lead"
                autoFocus={true}
                errors={fieldState.error?.message}
                {...field}
              />
            )}
            name="lead"
            control={control}
          />
        </FormField>

        <FormField>
          <Controller
            control={control}
            name="categoriaId"
            render={({ field, fieldState }) => (
              <FormControl fullWidth error={!!fieldState.error}>
                <InputLabel id="categoria-label">
                  Escolha a categoria
                </InputLabel>
                <Select
                  {...field}
                  labelId="categoria-label"
                  label="Escolha a categoria"
                  id="categoria-select"
                  value={field.value ?? ""}
                  onChange={(e) => field.onChange(Number(e.target.value))}
                  displayEmpty
                >
                  <MenuItem value={undefined} disabled>
                    Selecione a categoria da informação
                  </MenuItem>
                  {categorias.map((categoria) => (
                    <MenuItem key={categoria.value} value={categoria.value}>
                      {categoria.text}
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
          <InputLabel>Capa</InputLabel>
          <Input
            type="file"
            accept="image/*"
            onChange={(e) => handleFileChange(e)}
            required={id === "0"}
          />
          {!imagePreview && id != "0" && <Fallback />}
          {imagePreview && (
            <ImagePreviewContainer>
              <ImagePreview src={imagePreview} alt="Preview Capa" />
              <RemoveImageButton
                onClick={() => handleRemoveImage()}
                title="Remover imagem"
              >
                ×
              </RemoveImageButton>
            </ImagePreviewContainer>
          )}
        </FormField>

        <Controller
          name="conteudo"
          control={control}
          render={({ fieldState }) => (
            <FormField>
              <InputLabel>Corpo da Informação</InputLabel>
              <EditorContainer ref={quillRef} />
              {fieldState.error && (
                <span style={{ color: "red", fontSize: 12 }}>
                  {fieldState.error.message}
                </span>
              )}
            </FormField>
          )}
        />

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
    </form>
  );
}
