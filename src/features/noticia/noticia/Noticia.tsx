import React, { useEffect, useRef, useState } from "react";
import {
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Checkbox,
  FormControlLabel,
  CircularProgress,
} from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "../../../app/store/hooks";
import { actions } from "../../../app/store/rootReducer";

// import { Check, ErrorOutline } from "@mui/icons-material";
import {
  ButtonsContainer,
  CloseButton,
  EditorContainer,
  FormContainer,
  FormField,
  ImagePreview,
  ImagePreviewContainer,
  RemoveImageButton,
  // StatusMessage,
  SubmitButton,
} from "./styled";
import { useTheme } from "@mui/material/styles";
import { FormInput as Input } from "../../../components/inputForm/inputForm";
import Fallback from "../../../components/fallback/styled";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, Controller } from "react-hook-form";
import { ApiError } from "../../../services/app/types.ts/error";
import { NoticiaFormType, noticiaSchema } from "./schema";

interface NoticiaResponse {
  lead: string;
  conteudo: string;
  fotoCapa: string;
  categorias: Array<{ key: number }>;
  enviarWhatsApp: boolean;
  autor: string;
  editor: string;
  dhCriacao: string;
  dhUltimoUpdate: string;
  id: string;
  extensaoCapa: string;
  ativa: boolean;
}

const QUILL_SCRIPT_ID = "quill-script";
const QUILL_STYLES_ID = "quill-styles";

export default function Noticia() {
  const theme = useTheme();
  const { id } = useParams<{ id: string }>();
  const noticiaId = id || "0";
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth);
  const categorias = useAppSelector((state) => state.categoria.list) || [];
  // const loadingCategorias = useAppSelector((state) => state.categoria.loading);
  const loading = useAppSelector((state) => state.noticia.loading);

  // refs para editor e input de arquivo
  const quillRef = useRef<HTMLDivElement>(null);
  const quillInstanceRef = useRef<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // estados auxiliares fora do RHF
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [isImagemModificada, setIsImagemModificada] = useState(false);
  const [fotoCapaOriginal, setFotoCapaOriginal] = useState<string>("");
  const [extensaoFoto, setExtensaoFoto] = useState<string>("");

  // RHF
  const {
    control,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<NoticiaFormType>({
    resolver: zodResolver(noticiaSchema),
    defaultValues: {
      lead: "",
      conteudo: "",
      categorias: [],
      enviarWhatsApp: false,
      ativa: false,
    },
  });

  // Quill init
  const initQuill = () => {
    if (!quillRef.current || quillInstanceRef.current || !(window as any).Quill)
      return;

    quillRef.current.innerHTML = `<div id="quill-editor-container"><div class="ql-container ql-snow"></div></div>`;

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
      placeholder: "Digite o conteúdo da notícia...",
    });

    quill.on("text-change", () => {
      setValue("conteudo", quill.root.innerHTML, { shouldValidate: true });
    });

    // conteúdo inicial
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

  // carregar Quill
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

  // carregar categorias
  useEffect(() => {
    dispatch(
      actions.categoria.getFiltered({
        paths: ["nome"],
        value: undefined,
        page: 1,
        pageSize: 10,
        sortFieldsSet: [{ Key: "Nome", Value: 0 }],
      })
    );
  }, [dispatch]);

  // carregar dados para edição
  useEffect(() => {
    if (noticiaId !== "0") {
      dispatch(actions.noticia.get(noticiaId)).then((res) => {
        const data = res.payload as NoticiaResponse;
        reset({
          lead: data.lead,
          conteudo: data.conteudo,
          categorias: data.categorias.map((c) => c.key),
          enviarWhatsApp: data.enviarWhatsApp,
          ativa: data.ativa,
        });

        setFotoCapaOriginal(data.fotoCapa);
        if (data.fotoCapa) {
          setFilePreview(
            data.fotoCapa.startsWith("http")
              ? data.fotoCapa
              : `data:image/${data.extensaoCapa || "jpeg"};base64,${
                  data.fotoCapa
                }`
          );
        }

        if (quillInstanceRef.current && data.conteudo) {
          quillInstanceRef.current.root.innerHTML = data.conteudo;
        }
      });
    }
  }, [noticiaId, dispatch, reset]);

  // manipulação de imagem
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";

      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target) {
          setFilePreview(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);

      const base64Reader = new FileReader();
      base64Reader.onload = () => {
        const base64String = (base64Reader.result as string).split(",")[1];
        setFotoCapaOriginal(base64String);
        setExtensaoFoto(ext);
        setIsImagemModificada(true);
      };
      base64Reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setFilePreview(null);
    setFotoCapaOriginal("");
    setIsImagemModificada(true);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const onSubmit = async (data: NoticiaFormType) => {
    let fotoCapaToSend = fotoCapaOriginal;
    let extensaoCapaToSend = extensaoFoto;

    if (noticiaId !== "0" && !isImagemModificada) {
      fotoCapaToSend = "";
      extensaoCapaToSend = "";
    }

    const now = new Date().toISOString();
    const payload = {
      ...data,
      ativa: data.ativa,
      fotoCapa: fotoCapaToSend,
      extensaoCapa: extensaoCapaToSend,
      categorias: data.categorias.map((c) => ({ key: c })),
      autor: user.userName || "",
      editor: user.userName || "",
      key: noticiaId !== "0" ? noticiaId : undefined,
      dhCriacao: noticiaId == "0" ? now : null,
      dhUltimoUpdate: now,
      isNew: noticiaId == "0" ? true : false,
    };
    console.log("payload: ", payload);

    try {
      const action =
        noticiaId !== "0"
          ? actions.noticia.update(payload)
          : actions.noticia.create(payload);

      const res = await dispatch(action);
      if (!(res.payload instanceof ApiError)) {
        dispatch(actions.noticia.clear());
        if (noticiaId !== "0") {
          navigate("/noticia");
        } else {
          reset();
          cleanupQuill();
          initQuill();
          handleRemoveImage();
          setIsImagemModificada(false);
        }
      }
    } catch (Error: any) {
      console.log("Ocorreu um erro: ", Error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <FormContainer>
        <h1>{noticiaId === "0" ? "Adicionar Notícia" : "Editar Notícia"}</h1>

        {/* Lead */}
        <FormField style={{ marginTop: 16 }}>
          <Controller
            name="lead"
            control={control}
            render={({ field }) => (
              <Input label="Lead" {...field} errors={errors.lead?.message} />
            )}
          />
        </FormField>

        {/* Foto de capa */}
        <FormField>
          <InputLabel>Foto de Capa</InputLabel>
          <Input
            type="file"
            accept="image/png, image/jpeg"
            onChange={handleFileChange}
            required={noticiaId === "0"}
          />
          {!filePreview && noticiaId !== "0" && <Fallback />}
          {filePreview && (
            <ImagePreviewContainer>
              <ImagePreview src={filePreview} />
              <RemoveImageButton onClick={handleRemoveImage}>
                ×
              </RemoveImageButton>
            </ImagePreviewContainer>
          )}
        </FormField>

        {/* Categorias */}
        <FormField>
          <Controller
            name="categorias"
            control={control}
            render={({ field }) => (
              <FormControl fullWidth error={!!errors.categorias}>
                <InputLabel id="categorias-label">Categorias</InputLabel>
                <Select
                  {...field}
                  multiple
                  labelId="categorias-label"
                  value={field.value || []}
                  onChange={(e) => field.onChange(e.target.value as number[])}
                >
                  {categorias.map((c) => (
                    <MenuItem key={c.id} value={c.id}>
                      {c.nome}
                    </MenuItem>
                  ))}
                </Select>
                {errors.categorias && (
                  <span style={{ color: "red" }}>
                    {errors.categorias.message}
                  </span>
                )}
              </FormControl>
            )}
          />
        </FormField>

        {/* Conteúdo */}
        <FormField>
          <Controller
            name="conteudo"
            control={control}
            render={({ fieldState }) => (
              <>
                <InputLabel>Corpo da Notícia</InputLabel>
                <EditorContainer ref={quillRef} />
                {fieldState.error && (
                  <span style={{ color: "red" }}>
                    {fieldState.error.message}
                  </span>
                )}
              </>
            )}
          />
        </FormField>

        {/* Ativo */}
        <FormField>
          <Controller
            name="ativa"
            control={control}
            render={({ field }) => (
              <FormControlLabel
                control={
                  <Checkbox
                    checked={field.value}
                    onChange={(e) => field.onChange(e.target.checked)}
                    sx={{
                      transform: "scale(1.4)",
                      color: theme.palette.primary.dark,
                      "&.Mui-checked": { color: theme.palette.primary.main },
                    }}
                  />
                }
                label="Ativo"
              />
            )}
          />
        </FormField>

        {/* WhatsApp */}
        <FormField>
          <Controller
            name="enviarWhatsApp"
            control={control}
            render={({ field }) => (
              <FormControlLabel
                control={
                  <Checkbox
                    checked={field.value}
                    onChange={(e) => field.onChange(e.target.checked)}
                    sx={{
                      transform: "scale(1.4)",
                      color: theme.palette.primary.dark,
                      "&.Mui-checked": { color: theme.palette.primary.main },
                    }}
                  />
                }
                label="Enviar para WhatsApp"
              />
            )}
          />
        </FormField>
      </FormContainer>

      <ButtonsContainer>
        <CloseButton
          theme={theme}
          type="button"
          onClick={() => navigate("/noticia")}
        >
          Fechar
        </CloseButton>
        <SubmitButton theme={theme} type="submit">
          {loading ? <CircularProgress size={20} /> : "Salvar"}
        </SubmitButton>
      </ButtonsContainer>
    </form>
  );
}
