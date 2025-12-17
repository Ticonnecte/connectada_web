import { DatePicker } from "@mui/x-date-pickers";
import { useAppDispatch, useAppSelector } from "../../../app/store/hooks";
import { actions } from "../../../app/store/rootReducer";
import {
  ButtonsContainer,
  CloseButton,
  FormContainer,
  FormField,
  SubmitButton,
} from "./styled";
import dayjs from "dayjs";

import { useEffect } from "react";
import { PesquisaDto } from "../../../model/comunicacao/pesquisa/pesquisaDto";
import { useNavigate, useParams } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { FormInput as Input } from "../../../components/inputForm/inputForm";
import { pesquisaType, pesquisaSchema } from "./schema";
import { CircularProgress, useTheme } from "@mui/material";
import { LoadingContainer } from "../../../components/boardPanel/styled";
import { ApiError } from "../../../services/app/types.ts/error";
// import { PerguntaOpcoes } from "./components/perguntasOpcoes/perguntaOpcoes";

export function Pesquisa() {
  const dispatch = useAppDispatch();
  const theme = useTheme();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const pesquisas = useAppSelector((state) => state.pesquisa.list);
  const loading = useAppSelector((state) => state.pesquisa.loading);
  // const [loading, setLoading] = useState<boolean>(false);
  // const [userOpinion, setUserOpinion] = useState<boolean>(false);

  const pesquisaEscolhida = pesquisas.find((p) => p.id == id);

  //Área do HookForm

  const {
    handleSubmit,
    reset,
    control,
    // watch,
    // getValues,
    // setValue,
    formState: { errors },
  } = useForm<pesquisaType>({
    resolver: zodResolver(pesquisaSchema),
    defaultValues: {
      nome: "",
      googleFormsUrl: "",
      vigenciaInicio: undefined,
      vigenciaFinal: undefined,
      // tipo: undefined,
    },
  });

  // const { fields, append, remove } = useFieldArray({
  //   control,
  //   name: "perguntas",
  // });

  // const tipo = watch("tipo");

  useEffect(() => {
    if (pesquisaEscolhida) {
      reset({
        nome: pesquisaEscolhida.nome,
        googleFormsUrl: pesquisaEscolhida.googleFormsUrl,
        vigenciaInicio: dayjs(pesquisaEscolhida.vigenciaInicio).toDate(),
        vigenciaFinal: dayjs(pesquisaEscolhida.vigenciaFinal).toDate(),
      });
    }
  }, [pesquisaEscolhida, reset]);

  async function handleCreatePesquisa(data: pesquisaType) {
    // setLoading(true);

    try {
      const payload: PesquisaDto = {
        nome: data.nome,
        googleFormsUrl: data.googleFormsUrl,
        vigenciaInicio: data.vigenciaInicio?.toISOString() ?? "",
        vigenciaFinal: data.vigenciaFinal?.toISOString() ?? "",
        key: id !== "0" ? Number(id) : undefined,
      };

      let response;
      if (id === "0") {
        response = await dispatch(actions.pesquisa.create(payload));
      } else {
        response = await dispatch(actions.pesquisa.update(payload));
      }
      if (!(response.payload instanceof ApiError)) {
        dispatch(actions.pesquisa.clear());
        if (id !== "0") {
          sendGoBack();
        } else {
          reset();
        }
      }
    } catch (Error: any) {
    } finally {
      // setLoading(false);
    }
  }

  function sendGoBack() {
    navigate("/comunicacao/pesquisa");
  }

  return (
    <>
      <form onSubmit={handleSubmit(handleCreatePesquisa)}>
        <FormContainer>
          <h1 style={{ marginBottom: 10 }}>
            {id == "0" ? "Adicionar Pesquisa" : "Editar pesquisa"}
          </h1>

          <FormField>
            <Controller
              render={({ field, fieldState }) => (
                <Input
                  autoFocus={true}
                  inputWidth="100%"
                  label="Nome"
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
              control={control}
              name="vigenciaInicio"
              render={({ field }) => (
                <DatePicker
                  label="Data de Início"
                  sx={{ width: "100%" }}
                  value={field.value ? dayjs(field.value) : null}
                  onChange={(date) => field.onChange(date?.toDate())}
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
                  onChange={(date) => field.onChange(date?.toDate())}
                />
              )}
            />
            {errors.vigenciaFinal && (
              <span style={{ color: "red", fontSize: "12px" }}>
                {errors.vigenciaFinal.message}
              </span>
            )}
          </FormField>

          {/*TODO Área do Tipo da Pesquisa*/}
          {/* <FormField>
            <Label>Tipo:</Label>
            <select
              className="input-lead"
              {...register("tipo")}
              required
              defaultValue={""}
            >
              <option value={""} disabled>
                {" "}
                Selecione o tipo da pesquisa
              </option>
              <option value={1}> Interno</option>
              <option value={2}> Externo</option>
            </select>
          </FormField> */}

          {/* {tipo == 2 && (
            <FormField>
              <Label>Link:</Label>
              <input
                className="input-lead"
                type="text"
                {...register("googleFormsUrl")}
              />
              {errors.googleFormsUrl && (
                <span style={{ color: "red", fontSize: "12px" }}>
                  {errors.googleFormsUrl.message}
                </span>
              )}
            </FormField>
          )} */}

          {/* {tipo == 1 && (
            <>
              <AddButton
                type="button"
                onClick={() => append({ pergunta: "", opcoes: [] })}
              >
                Adicionar pergunta
              </AddButton>

              {fields.map((item, index) => (
                <div key={item.id}>
                  <FormField>
                    <Label>Pergunta {index + 1}:</Label>
                    <input
                      {...register(`perguntas.${index}.pergunta`)}
                      className="input-lead"
                      type="text"
                    />
                    {errors.perguntas?.[index]?.pergunta && (
                      <span style={{ color: "red", fontSize: "12px" }}>
                        {errors.perguntas[index].pergunta?.message}
                      </span>
                    )}
                  </FormField> */}

          {/* Componente que adicionar e remove opções */}
          {/* <PerguntaOpcoes
                    control={control}
                    register={register}
                    index={index}
                    getValues={getValues}
                    setValue={setValue}
                    watch={watch}
                    errors={errors}
                  />

                  <RemoveButton type="button" onClick={() => remove(index)}>
                    Remover pergunta
                  </RemoveButton>
                </div>
              ))} */}

          {/* <SwitchContainer>
                <label>
                  <SwitchInput
                    type="checkbox"
                    checked={userOpinion}
                    onChange={() => setUserOpinion(!userOpinion)}
                  />
                  <SwitchSlider />
                </label>
                <SwitchLabel>Permitir opinião do usuário?</SwitchLabel>
              </SwitchContainer>
            </>
          )} */}

          <FormField>
            <Controller
              render={({ field, fieldState }) => (
                <Input
                  label="Link"
                  errors={fieldState.error?.message}
                  {...field}
                />
              )}
              name="googleFormsUrl"
              control={control}
            />
          </FormField>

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
      </form>
    </>
  );
}
