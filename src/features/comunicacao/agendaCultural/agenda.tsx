import { useNavigate, useParams } from "react-router-dom";
import {
  ButtonsContainer,
  CloseButton,
  FormContainer,
  FormField,
  ImagePreview,
  ImagePreviewContainer,
  RemoveImageButton,
  SubmitButton,
} from "./styled";
import { useEffect, useState } from "react";

import { agendaSchema, agendaType } from "./schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { DatePicker, TimePicker } from "@mui/x-date-pickers";

import { AgendaCulturalDto } from "../../../model/comunicacao/agenda/agendaDto";
import { useAppDispatch, useAppSelector } from "../../../app/store/hooks";
import { actions } from "../../../app/store/rootReducer";
import dayjs from "../../../util/dayjs";
import { CircularProgress, InputLabel, useTheme } from "@mui/material";
import { LoadingContainer } from "../../../components/boardPanel/styled";
import { FormInput as Input } from "../../../components/inputForm/inputForm";
import { ApiError } from "../../../services/app/types.ts/error";
import Fallback from "../../../components/fallback/styled";

export function AgendaCultural() {
  const { id } = useParams<{ id: string }>();
  const theme = useTheme();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const agendas = useAppSelector((state) => state.agendaCultural.list);
  const agendaEscolhida = agendas.find((a) => a.id === id);
  const loading = useAppSelector((state) => state.agendaCultural.loading);
  // const [loading, setLoading] = useState<boolean>(false);
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  // UseEffect para renderizar os dados
  useEffect(() => {
    if (agendaEscolhida) {
      const inicioUTC = dayjs.utc(agendaEscolhida.dhEventoInicio);
      const finalUTC = dayjs.utc(agendaEscolhida.dhEventoFinal);

      // Converte para horário de Brasília
      const inicioLocal = inicioUTC.tz("America/Sao_Paulo");
      const finalLocal = finalUTC.tz("America/Sao_Paulo");

      // Data completa local
      const dataIni = inicioLocal.toDate();
      const dataFim = finalLocal.toDate();

      // Hora isolada (mas como Date, para o TimePicker)
      const horaIni = inicioLocal
        .hour(inicioLocal.hour())
        .minute(inicioLocal.minute())
        .second(0)
        .millisecond(0)
        .toDate();

      const horaFim = finalLocal
        .hour(finalLocal.hour())
        .minute(finalLocal.minute())
        .second(0)
        .millisecond(0)
        .toDate();

      reset({
        descricao: agendaEscolhida.descricao,
        link: agendaEscolhida.link ?? undefined,
        titulo: agendaEscolhida.titulo,
        dataFim: dataFim,
        dataIni: dataIni,
        horaIni: horaIni,
        horaFim: horaFim,
      });

      if (agendaEscolhida.imagemUrl && !imagePreview && !image) {
        setImagePreview(agendaEscolhida.imagemUrl);
      }
    }
  }, [agendaEscolhida, id]);

  console.log("selecionada: ", agendaEscolhida);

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

  const onSubmit = async (data: agendaType) => {
    type dataImage = {
      extensaoImg: string;
      base64Img: string;
    };

    // setLoading(true);

    try {
      let dataImage: dataImage = {
        base64Img: "",
        extensaoImg: "",
      };

      if (image && imagePreview) {
        const fileExtension = image.name.split(".").pop() || "";
        const base64img = imagePreview.split(",")[1];
        dataImage = {
          extensaoImg: fileExtension,
          base64Img: base64img,
        };
      }

      const horarioInicial = data.horaIni
        ? data.dataIni?.toISOString().split("T")[0] +
          "T" +
          data.horaIni?.toISOString().split("T")[1]
        : data.dataIni.toISOString();

      const horarioFinal = data.horaFim
        ? data.dataFim?.toISOString().split("T")[0] +
          "T" +
          data.horaFim?.toISOString().split("T")[1]
        : data.dataFim.toISOString();

      const payload: AgendaCulturalDto = {
        titulo: data.titulo,
        descricao: data.descricao,
        link: data.link,
        base64Img: dataImage.base64Img,
        extensaoImg: dataImage.extensaoImg,
        dhEventoFinal: horarioFinal,
        dhEventoInicio: horarioInicial,
        key: id == "0" ? undefined : id,
      };

      let response = undefined;
      console.log("payload: ", payload);
      if (id === "0") {
        response = await dispatch(actions.agendaCultural.create(payload));
      } else {
        response = await dispatch(actions.agendaCultural.update(payload));
      }
      if (!(response.payload instanceof ApiError)) {
        dispatch(actions.agendaCultural.clear());
        if (id !== "0") {
          goBack();
        } else {
          reset();
          handleRemoveImage();
        }
      }
    } catch (Error: any) {
    } finally {
      // setLoading(false);
    }
  };

  const goBack = () => {
    navigate("/comunicacao/agenda");
  };

  const {
    handleSubmit,
    reset,
    control,
    // watch,
    formState: { errors },
  } = useForm<agendaType>({
    resolver: zodResolver(agendaSchema),
    defaultValues: {
      titulo: "",
      descricao: "",
      dataIni: undefined,
      dataFim: undefined,
      link: "",
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <FormContainer>
        <h1 style={{ marginBottom: "10px" }}>
          {id === "0" ? "Criar" : "Editar"} Agenda Cultural
        </h1>

        <FormField>
          <Controller
            render={({ field, fieldState }) => (
              <Input
                inputWidth="100%"
                label="Titulo"
                maxLength={80}
                autoFocus={true}
                errors={fieldState.error?.message}
                {...field}
              />
            )}
            name="titulo"
            control={control}
          />
        </FormField>

        <FormField>
          <InputLabel>Imagem</InputLabel>
          <Input
            type="file"
            accept="image/png, image/jpeg"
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
                // disabled={loading}
              >
                ×
              </RemoveImageButton>
            </ImagePreviewContainer>
          )}
        </FormField>

        <FormField>
          <Controller
            render={({ field, fieldState }) => (
              <Input
                inputWidth="100%"
                label="Descrição"
                isMultiline={true}
                rows={10}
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
            name="dataIni"
            render={({ field }) => (
              <DatePicker
                sx={{ width: "100%" }}
                label="Data de Início"
                value={field.value ? dayjs(field.value) : null}
                onChange={(date) => field.onChange(date ? date.toDate() : null)}
              />
            )}
          />
          {errors.dataIni && (
            <span style={{ color: "red", fontSize: "12px" }}>
              {errors.dataIni.message}
            </span>
          )}
        </FormField>

        <FormField>
          <Controller
            control={control}
            name="dataFim"
            render={({ field }) => (
              <DatePicker
                sx={{ width: "100%" }}
                label="Data Final"
                value={field.value ? dayjs(field.value) : null}
                onChange={(date) => field.onChange(date ? date.toDate() : null)}
              />
            )}
          />
          {errors.dataFim && (
            <span style={{ color: "red", fontSize: "12px" }}>
              {errors.dataFim.message}
            </span>
          )}
        </FormField>

        {/*  */}

        <FormField>
          <Controller
            control={control}
            name="horaIni"
            render={({ field }) => (
              <TimePicker
                sx={{ width: "100%" }}
                label="Hora Inicial (opcional)"
                value={field.value ? dayjs(field.value) : null}
                onChange={(date) => field.onChange(date ? date.toDate() : null)}
              />
            )}
          />
          {errors.horaIni && (
            <span style={{ color: "red", fontSize: "12px" }}>
              {errors.horaIni.message}
            </span>
          )}
        </FormField>

        <FormField>
          <Controller
            control={control}
            name="horaFim"
            render={({ field }) => (
              <TimePicker
                sx={{ width: "100%" }}
                label="Hora Final (opcional)"
                value={field.value ? dayjs(field.value) : null}
                onChange={(date) => field.onChange(date ? date.toDate() : null)}
              />
            )}
          />
          {errors.horaFim && (
            <span style={{ color: "red", fontSize: "12px" }}>
              {errors.horaFim.message}
            </span>
          )}
        </FormField>

        <FormField>
          <Controller
            render={({ field, fieldState }) => (
              <Input
                inputWidth="100%"
                label="Link (opcional)"
                errors={fieldState.error?.message}
                {...field}
              />
            )}
            name="link"
            control={control}
          />
        </FormField>
      </FormContainer>

      <ButtonsContainer>
        <CloseButton theme={theme} onClick={() => goBack()} type="button">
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
