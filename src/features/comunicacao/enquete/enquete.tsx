import { useEffect, useState } from "react";

import {
  IconButton,
  InputGroup,
  SwitchContainer,
  SwitchInput,
  SwitchLabel,
  SwitchSlider,
  Container,
  ButtonsContainer,
  FormContainer,
  FormField,
  SubmitButton,
  CloseButton,
  ResultContainer,
} from "./styled";
import dayjs from "dayjs";
import { toast, ToastContainer } from "react-toastify";
import { useAppDispatch, useAppSelector } from "../../../app/store/hooks";
import { actions } from "../../../app/store/rootReducer";
import {
  EnqueteDto,
  EnqueteOpcaoList,
} from "../../../model/comunicacao/enquete/enqueteDto";
import { useNavigate, useParams } from "react-router-dom";
import { DatePicker } from "@mui/x-date-pickers";
import { Plus, X } from "lucide-react";
import { EnqueteResultadoDto } from "../../../model/comunicacao/enquete/enqueteResultadoDto";
import { EnqueteResultado } from "./components/enqueteResultado";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { enqueteSchemaType, enqueteSchema } from "./schema";
import { CircularProgress, useTheme } from "@mui/material";
import { LoadingContainer } from "../../../components/boardPanel/styled";
import { FormInput as Input } from "../../../components/inputForm/inputForm";
import { ApiError } from "../../../services/app/types.ts/error";

export function Enquete() {
  const theme = useTheme();
  const loading = useAppSelector((state) => state.enquete.loading);
  // const [loading, setLoading] = useState<boolean>(false);
  const [option, setOption] = useState<string>("");
  const [multipleAnswers, setMultipleAnswers] = useState<boolean>(false);
  // const [othersAnswers, setOthersAnswers] = useState<boolean>(false);
  const [resultado, setResultado] = useState<EnqueteResultadoDto>();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const enquetes = useAppSelector((state) => state.enquete.list);

  const { id } = useParams<{ id: string }>();

  const enqueteEscolhida = enquetes.find((e) => e.id == id);

  const {
    handleSubmit,
    setValue,
    reset,
    getValues,
    watch,
    control,
    formState: { errors },
  } = useForm<enqueteSchemaType>({
    resolver: zodResolver(enqueteSchema),
    defaultValues: {
      nome: "",
      pergunta: "",
      vigenciaInicio: undefined,
      vigenciaFinal: undefined,
      enqueteOpcaoList: [],
    },
  });

  useEffect(() => {
    if (enqueteEscolhida) {
      reset({
        nome: enqueteEscolhida.nome,
        pergunta: enqueteEscolhida.pergunta,
        vigenciaInicio: dayjs(enqueteEscolhida.vigenciaInicio).toDate(),
        vigenciaFinal: dayjs(enqueteEscolhida.vigenciaFinal).toDate(),
        enqueteOpcaoList: enqueteEscolhida.enqueteOpcaoList.map(
          (enquete) => enquete.texto
        ),
      });
      setMultipleAnswers(enqueteEscolhida.isMultiVal);
      renderRespostas();
    }

    async function renderRespostas() {
      if (enqueteEscolhida) {
        const response = await dispatch(
          actions.enquete.getResultado({ params: { id: enqueteEscolhida.id } })
        );
        setResultado(response.payload as EnqueteResultadoDto);
      }
    }
  }, [enqueteEscolhida]);

  //Função para salvar opção
  function saveOption() {
    if (option.trim() === "") return;

    const atual = getValues("enqueteOpcaoList") || [];
    const atualizado = [...atual, option];

    setValue("enqueteOpcaoList", atualizado);
    setOption("");
  }

  //Função para deletar opção
  function deleteOption(text: string) {
    const atual = getValues("enqueteOpcaoList") || [];
    const atualizado = atual.filter((item) => item !== text);
    setValue("enqueteOpcaoList", atualizado);
  }

  const opcoesWatch = watch("enqueteOpcaoList") || [];

  function sendGoBack() {
    navigate("/comunicacao/enquete");
  }

  async function handleCreateEnquete(data: enqueteSchemaType) {
    if (resultado?.totalVotos! > 0) {
      toast.error("Não é possível editar uma enquete já respondida!");
      return;
    }

    // setLoading(true);

    try {
      const enqueteOpcoes: EnqueteOpcaoList[] = opcoesWatch.map(
        (option, index) => ({
          texto: option,
          opcaoIdx: index + 1,
        })
      );

      const payload: EnqueteDto = {
        nome: data.nome,
        pergunta: data.pergunta,
        vigenciaInicio: data.vigenciaInicio?.toISOString() ?? "",
        vigenciaFinal: data.vigenciaFinal?.toISOString() ?? "",
        enqueteOpcaoList: enqueteOpcoes,
        isMultiVal: multipleAnswers,
        key: id !== "0" ? Number(id) : undefined,
      };

      let response;
      if (id !== "0") {
        response = await dispatch(actions.enquete.update(payload));
      } else {
        response = await dispatch(actions.enquete.create(payload));
      }
      if (!(response.payload instanceof ApiError)) {
        dispatch(actions.enquete.clear());
        if (id !== "0") {
          sendGoBack();
        } else {
          reset();
          setMultipleAnswers(false);
        }
      }
    } catch (Error: any) {
      console.log("Ocorreu um erro: ", Error);
    } finally {
      // setLoading(false);
    }
  }

  return (
    <Container>
      <form onSubmit={handleSubmit(handleCreateEnquete)}>
        <FormContainer>
          <h1 style={{ marginBottom: 10 }}>
            {id == "0" ? "Criar Enquete" : "Editar Enquete"}
          </h1>

          <FormField>
            <Controller
              render={({ field, fieldState }) => (
                <Input
                  inputWidth="100%"
                  label="Nome da Enquete"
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
            <Controller
              render={({ field, fieldState }) => (
                <Input
                  inputWidth="100%"
                  label="Pergunta"
                  errors={fieldState.error?.message}
                  {...field}
                />
              )}
              name="pergunta"
              control={control}
            />
          </FormField>

          <FormField>
            <Controller
              control={control}
              name="vigenciaInicio"
              render={({ field }) => (
                <DatePicker
                  sx={{ width: "100%" }}
                  label="Data de Início"
                  value={field.value ? dayjs(field.value) : null}
                  onChange={(date) =>
                    field.onChange(date ? date.toDate() : null)
                  }
                />
              )}
            />
            {errors.vigenciaInicio && (
              <span style={{ color: "red", fontSize: "12px" }}>
                {errors.vigenciaInicio.message}
              </span>
            )}
          </FormField>

          <FormField>
            <Controller
              control={control}
              name="vigenciaFinal"
              render={({ field }) => (
                <DatePicker
                  sx={{ width: "100%" }}
                  label="Data Final"
                  value={field.value ? dayjs(field.value) : null}
                  onChange={(date) =>
                    field.onChange(date ? date.toDate() : null)
                  }
                />
              )}
            />
            {errors.vigenciaFinal && (
              <span style={{ color: "red", fontSize: "12px" }}>
                {errors.vigenciaFinal.message}
              </span>
            )}
          </FormField>

          <FormField>
            <InputGroup>
              <Input
                label="Opções"
                value={option}
                onChange={(e) => setOption(e.target.value)}
                inputWidth="90%"
              />
              <IconButton theme={theme} type="button" onClick={saveOption}>
                <Plus />
              </IconButton>
            </InputGroup>
            {errors.enqueteOpcaoList && (
              <span style={{ color: "red", fontSize: 14 }}>
                {errors.enqueteOpcaoList.message}
              </span>
            )}
          </FormField>

          <FormField>
            {opcoesWatch.map((option, index) => (
              <FormField key={index}>
                <InputGroup>
                  <Input value={option} inputWidth="90%" disabled />
                  <IconButton
                    style={{
                      background: theme.palette.primary.main,
                    }}
                    theme={theme}
                    type="button"
                    onClick={() => {
                      deleteOption(option);
                    }}
                  >
                    <X />
                  </IconButton>
                </InputGroup>
              </FormField>
            ))}
          </FormField>

          <SwitchContainer>
            <label>
              <SwitchInput
                theme={theme}
                type="checkbox"
                checked={multipleAnswers}
                onChange={() => setMultipleAnswers(!multipleAnswers)}
              />
              <SwitchSlider />
            </label>
            <SwitchLabel theme={theme}>Permitir várias respostas</SwitchLabel>
          </SwitchContainer>

          {/*
          <SwitchContainer>
            <label>
              <SwitchInput
                type="checkbox"
                checked={othersAnswers}
                onChange={() => setOthersAnswers(!othersAnswers)}
              />
              <SwitchSlider />
            </label>
            <SwitchLabel>Permitir outro(s)</SwitchLabel>
          </SwitchContainer> */}

          <ButtonsContainer>
            <CloseButton theme={theme} type="button" onClick={sendGoBack}>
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

          <ToastContainer position="top-center" autoClose={2000} />
        </FormContainer>
      </form>

      {resultado && (
        <ResultContainer>
          <EnqueteResultado data={resultado} />
        </ResultContainer>
      )}
    </Container>
  );
}
