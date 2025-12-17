import React, { useEffect, useState } from "react";
import {
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../app/store/hooks";
import { actions } from "../../app/store/rootReducer";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Banner } from "../../model/noticia/bannerDto";
import { RotaInternaDto } from "../../model/banner/rotaInternaDto";
import {
  BannerFormContainer,
  BannerFormField,
  BannerSubmitButton,
  BannerImagePreview,
  BannerImagePreviewContainer,
  BannerRemoveImageButton,
  BannerButtonProgress,
  ButtonsContainer,
  CloseButton,
  // BannerPreviewSection,
  // BannerPreviewContainer
} from "./styled";
import { useTheme } from "@mui/material/styles";
import { FormInput as Input } from "../../components/inputForm/inputForm";
import { ApiError } from "../../services/app/types.ts/error";
import Fallback from "../../components/fallback/styled";

const bannerSchema = z.object({
  nome: z.string().min(1, "Nome é obrigatório"),
  descricao: z.string().min(1, "Descrição é obrigatória"),
  estaNaHome: z.boolean(),
  rotaTipoEnum: z.number().min(1).max(2),
  path: z.string().min(1, "Path é obrigatório"),
  extensaoImg: z.string().optional(),
  base64Img: z.string().optional(),
  rotaInternaId: z.number().optional(),
});

export default function BannerEdit() {
  const { id } = useParams<{ id: string }>();
  const bannerId = id || "";
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const theme = useTheme();

  const {
    handleSubmit,
    setValue,
    watch,
    reset,
    control,
    formState: {},
  } = useForm<Banner>({
    resolver: zodResolver(bannerSchema),
    defaultValues: {
      nome: "",
      descricao: "",
      estaNaHome: false,
      rotaTipoEnum: undefined,
      path: "",
    },
  });

  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const rotasInternas = useAppSelector((state) => state.banner.rotasInternas);
  const rotasInternasLoading = useAppSelector(
    (state) => state.banner.rotasInternasLoading
  );
  const loading = useAppSelector((state) => state.banner.loading);
  // const status = useAppSelector((state) => state.banner.status);
  const bannerList = useAppSelector((state) => state.banner.list);
  const currentBanner =
    bannerId !== "" ? bannerList.find((b) => b.id === bannerId) : null;

  const tipoEnum = watch("rotaTipoEnum");
  const rotaInternaId = watch("rotaInternaId");

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (bannerId !== "0") {
          dispatch(actions.banner.get(bannerId));
        }
        debugger;
        dispatch(actions.banner.getRotasInternas({}));
      } catch (error) {
        console.error("Error loading data:", error);
        dispatch(
          actions.notification.show({
            message: "Erro ao carregar dados do banner",
            type: "error",
          })
        );
      }
    };

    fetchData();
  }, [bannerId]);

  useEffect(() => {
    if (currentBanner && bannerId !== "") {
      console.log("Current Banner Data:", currentBanner);

      // Encontra a rota interna correspondente ao path do banner
      const rotaSelecionada = rotasInternas.find((rota: RotaInternaDto) =>
        currentBanner.path?.includes(rota.path)
      );

      setValue("nome", currentBanner.nome || "");
      setValue("descricao", currentBanner.descricao || "");
      setValue("estaNaHome", currentBanner.estaNaHome || false);
      setValue("rotaTipoEnum", currentBanner.rotaTipoEnum || 1);

      // Se for rota interna, usa o ID da rota, senão mantém o path completo
      if (rotaSelecionada) {
        setValue("rotaInternaId", rotaSelecionada.id);
        setValue("path", rotaSelecionada.path.replace("connectada://", ""));
      } else {
        setValue("path", currentBanner.path || "");
      }

      setFilePreview(currentBanner.imagemUrl || null);
    }
  }, [currentBanner, bannerId, rotasInternas, setValue]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];

      if (!file.type.match("image.*")) {
        dispatch(
          actions.notification.show({
            message: "Adicione uma imagem PNG, JPG ou JPEG",
            type: "error",
          })
        );
        return;
      }

      setSelectedFile(file);

      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target) {
          setFilePreview(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setFilePreview(null);
    setSelectedFile(null);
  };

  const onSubmit = async (data: Banner) => {
    if (data.rotaTipoEnum === 1 && !data.rotaInternaId) {
      dispatch(
        actions.notification.show({
          message: "Selecione uma rota!!",
          type: "error",
        })
      );
      return;
    }

    try {
      // Prepara o path corretamente baseado no tipo
      let finalPath = data.path;
      if (data.rotaTipoEnum === 1) {
        const rotaSelecionada = rotasInternas.find(
          (r: { id: number | undefined }) => r.id === data.rotaInternaId
        );
        finalPath = rotaSelecionada?.path || `connectada://${data.path}`;
      } else if (
        !data.path?.startsWith("http") &&
        !data.path?.startsWith("connectada://")
      ) {
        finalPath = `connectada://${data.path}`;
      }

      // Prepara os dados da imagem
      let imageData = {};
      if (filePreview && selectedFile) {
        const fileExtension = selectedFile.name.split(".").pop() || "";
        imageData = {
          extensaoImg: fileExtension,
          base64Img: filePreview.split(",")[1],
        };
      }

      const payload: Banner = {
        ...data,
        path: finalPath,
        id: bannerId,
        key: bannerId,
        isNew: bannerId === "0" ? true : false,
        ...imageData,
      };

      let result;
      if (bannerId === "0") {
        result = await dispatch(actions.banner.create(payload));
      } else {
        result = await dispatch(actions.banner.update(payload));
      }
      if (!(result.payload instanceof ApiError)) {
        dispatch(actions.banner.clear());
        if (bannerId !== "0") {
          sendGoBack();
        } else {
          reset();
          handleRemoveImage();
        }
      }
    } catch (error: any) {
      console.error("Error saving banner:", error);
    }
  };

  const sendGoBack = () => {
    navigate("/banner");
  };

  return (
    <BannerFormContainer>
      <h1 style={{ marginBottom: "10px" }}>
        {bannerId === "0" ? "Adicionar Banner" : "Editar Banner"}
      </h1>
      <form
        onSubmit={handleSubmit(onSubmit, (errors) =>
          console.log("Erros", errors)
        )}
      >
        <BannerFormField>
          <Controller
            render={({ field, fieldState }) => (
              <Input
                inputWidth="100%"
                label="Nome"
                maxLength={80}
                disabled={loading}
                errors={fieldState.error?.message}
                {...field}
              />
            )}
            name="nome"
            control={control}
          />
        </BannerFormField>

        <BannerFormField>
          <InputLabel>Imagem do Banner:</InputLabel>
          <Input
            type="file"
            accept="image/png, image/jpeg"
            onChange={handleFileChange}
            required={bannerId === "0"}
            disabled={loading}
          />
          {!filePreview && bannerId != "0" && <Fallback />}
          {filePreview && (
            <BannerImagePreviewContainer>
              <BannerImagePreview src={filePreview} alt="Preview do banner" />
              <BannerRemoveImageButton
                onClick={handleRemoveImage}
                title="Remover imagem"
                disabled={loading}
              >
                ×
              </BannerRemoveImageButton>
            </BannerImagePreviewContainer>
          )}
        </BannerFormField>

        <BannerFormField>
          <Controller
            render={({ field, fieldState }) => (
              <Input
                inputWidth="100%"
                label="Descrição"
                isMultiline={true}
                rows={10}
                errors={fieldState.error?.message}
                disabled={loading}
                {...field}
              />
            )}
            name="descricao"
            control={control}
          />
        </BannerFormField>

        <BannerFormField>
          <FormControl fullWidth>
            <InputLabel id="tipoEnum-label">
              Tipo de Redirecionamento
            </InputLabel>
            <Select
              defaultValue={undefined}
              labelId="tipoEnum-label"
              id="tipoEnum"
              value={tipoEnum ?? ""}
              onChange={(e) => setValue("rotaTipoEnum", Number(e.target.value))}
              label="Tipo de Redirecionamento"
              required
              disabled={loading}
            >
              <MenuItem value={undefined} disabled>
                Selecione o tipo de rota
              </MenuItem>
              <MenuItem value={1}>Rota Interna</MenuItem>
              <MenuItem value={2}>Rota Externa</MenuItem>
            </Select>
          </FormControl>
        </BannerFormField>

        {tipoEnum === 1 ? (
          <BannerFormField>
            <FormControl fullWidth>
              <InputLabel id="rotaInternaId-label">
                Selecione a Rota Interna
              </InputLabel>
              <Select
                labelId="rotaInternaId-label"
                id="rotaInternaId"
                value={rotaInternaId || ""}
                onChange={(e) => {
                  const selectedRota = rotasInternas.find(
                    (r: { id: number }) => r.id === Number(e.target.value)
                  );
                  setValue("rotaInternaId", Number(e.target.value));
                  setValue(
                    "path",
                    selectedRota?.path.replace("connectada://", "") || ""
                  );
                }}
                label="Selecione a Rota Interna"
                required
                disabled={rotasInternasLoading || loading}
              >
                {rotasInternas.map((rota: RotaInternaDto) => (
                  <MenuItem key={rota.id} value={rota.id}>
                    {rota.nome} ({rota.path})
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </BannerFormField>
        ) : (
          <BannerFormField>
            <Controller
              render={({ field, fieldState }) => (
                <Input
                  inputWidth="100%"
                  label="Link Externo"
                  disabled={loading}
                  errors={fieldState.error?.message}
                  {...field}
                />
              )}
              name="path"
              control={control}
            />
          </BannerFormField>
        )}

        <BannerFormField>
          <Controller
            name="estaNaHome"
            control={control}
            defaultValue={false}
            render={({ field }) => (
              <>
                <FormControlLabel
                  control={
                    <Checkbox
                      {...field}
                      checked={field.value}
                      disabled={loading}
                      sx={{
                        strokeWidth: "0.4",
                        transform: "scale(1.4)",
                        color: theme.palette.primary.dark, // Equivale a primaryColor
                        "&.Mui-checked": {
                          color: theme.palette.primary.main,
                        },
                      }}
                    />
                  }
                  label="Exibir na página inicial"
                />
              </>
            )}
          />
        </BannerFormField>

        <ButtonsContainer>
          <CloseButton theme={theme} type="button" onClick={sendGoBack}>
            Fechar
          </CloseButton>
          <BannerSubmitButton
            theme={theme}
            type="submit"
            // variant="contained"
            // $background={getSubmitButtonColor()}
            // disabled={loading}
          >
            {loading ? (
              <BannerButtonProgress theme={theme} size={24} />
            ) : (
              "Salvar"
            )}
          </BannerSubmitButton>
        </ButtonsContainer>
        {/* {status == 400 && (
          <BannerStatusMessage $error>
            <ErrorOutline />
            Ocorreu um erro ao salvar o banner
          </BannerStatusMessage>
        )} */}
      </form>
    </BannerFormContainer>
  );
}
