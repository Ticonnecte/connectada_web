import {
  ButtonsContainer,
  CloseButton,
  FormContainer,
  SubmitButton,
} from "./styled";

import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../app/store/hooks";
import { actions } from "../../app/store/rootReducer";
import { Box, CircularProgress, Tab, Tabs, useTheme } from "@mui/material";
import { LoadingContainer } from "../../components/boardPanel/styled";

import { AdministracaoForm } from "./components/administracaoForm/administracaoForm";
import { UbsDadosGerais } from "./components/dadosGerais/ubsGerais";
import { UbsSchema, UbsType } from "./schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Prediction } from "../../model/endereco/PredictionDto";
import { PlaceAutoCompleteRequestDto } from "../../model/endereco/PlaceAutoCompleteRequestDto";
import { generateSessionToken } from "../../util/hooks/generateSessionStore";
import { useLocation } from "../../util/hooks/useLocation";
import { UbsDadosDetalhados } from "./components/dadosDetalhados/ubsDetalhados";
import { UbsServicos } from "./components/ubsServicos/ubsServicos";
import { UbsEspecialidades } from "./components/ubsEspecialidades/ubsEspecialidades";
import { UbsDto } from "../../model/ubs/ubsDto";
import { ApiError } from "../../services/app/types.ts/error";
import { EnderecoDto } from "../../model/location/enderecoDto";

export function UbsForm() {
  const theme = useTheme();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const servicos = useAppSelector((state) => state.ubs.servicoSaude);
  const loading = useAppSelector((state) => state.ubs.loading);
  const dispatch = useAppDispatch();
  const especialidades = useAppSelector(
    (state) => state.ubs.especialidadeMedica
  );

  const entity = useAppSelector((state) => state.ubs.entity);

  console.log("Entidade: ", entity);

  const { location } = useLocation();
  //UseStates
  const [tabIndex, setTabIndex] = useState(0);
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isAcessivel, setIsAcessivel] = useState<boolean>(false);

  //UseState de Endereço
  const [searchAutoCompleteAddress, setSearchAutoCompleteAddress] =
    useState<string>("");
  const [token, setToken] = useState<string>("");
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [endereco, setEndereco] = useState<string>("");
  const [showPredictions, setShowPredictions] = useState(false);
  const [newUserEnter, setNewUserEnter] = useState<boolean>(false);
  const [searchAddressLen, setSearchAddressLen] = useState<number>(0);

  const [enderecoCompleto, setEnderecoCompleto] = useState<string>("");
  const [enderecoId, setEnderecoId] = useState<number>();

  const [loadingPlaceByIdData, setLoadingPlaceByIdData] =
    useState<boolean>(false);

  //RHF
  const {
    handleSubmit,
    reset,
    control,
    formState: {},
  } = useForm<UbsType>({
    resolver: zodResolver(UbsSchema),
    defaultValues: {
      areaTotal: undefined,
      capacidadeAtendimentoDia: undefined,
      codigoCNES: "",
      especialidadeMedicaList: [],
      nome: "",
      nomeResponsavel: "",
      whatsappResponsavel: "",
      numEquipeSaudeFamilia: undefined,
      numeroSalas: undefined,
      numProfissionais: undefined,
      servicoSaudeList: [],
      vinculacaoAdmnistrativa: "",
      porteEnum: undefined,
      regiaoAbrangenciaEnum: undefined,
      situacaoEnum: undefined,
      tipoUnidadeEnum: undefined,
    },
  });

  //Renderização de Serviços e Especialidades
  useEffect(() => {
    async function renderGetAlls() {
      await dispatch(actions.ubs.getAllEspecialidadeMedica({}));
      await dispatch(actions.ubs.getAllServicoSaude({}));
    }

    renderGetAlls();
  }, []);

  //Renderização dos dados de uma unidade já existente
  useEffect(() => {
    if (id !== "0") {
      dispatch(actions.ubs.get(id));
      setNewUserEnter(false);
    }

    return () => {
      dispatch(actions.ubs.clear());
    };
  }, [id]);

  // Preencher formulário quando a entity mudar
  useEffect(() => {
    if (!entity) return;

    const parseTime = (timeStr?: string) => {
      if (!timeStr) return undefined;
      const [hours, minutes] = timeStr.split(":").map(Number);
      return new Date(1970, 0, 1, hours, minutes);
    };

    reset({
      areaTotal: entity.areaTotal ?? undefined,
      capacidadeAtendimentoDia: entity.capacidadeAtendimentoDia ?? undefined,
      codigoCNES: entity.codigoCNES,
      especialidadeMedicaList: entity.especialidadeMedicaList,
      nome: entity.nome ?? "",
      nomeResponsavel: entity.responsavelNome ?? "",
      whatsappResponsavel: entity.responsavelWhatsApp ?? "",
      numEquipeSaudeFamilia: entity.numEquipeSaudeFamilia ?? undefined,
      numeroSalas: entity.numeroSalas ?? undefined,
      numProfissionais: entity.numProfissionais ?? undefined,
      servicoSaudeList: entity.servicoSaudeList,
      vinculacaoAdmnistrativa: entity.vinculacaoAdmnistrativa ?? "",
      horarioFuncionamentoFinal: parseTime(entity.horarioFuncionamentoFinal),
      horarioFuncionamentoInicio: parseTime(entity.horarioFuncionamentoInicio),
      porteEnum: entity.porteEnum ?? undefined,
      regiaoAbrangenciaEnum: entity.regiaoAbrangenciaEnum ?? undefined,
      situacaoEnum: entity.situacaoEnum ?? undefined,
      tipoUnidadeEnum: entity.tipoUnidadeEnum ?? undefined,
    });

    setIsAcessivel(entity.acessibilidade ?? false);
    // setEndereco(entity.enderecoCompleto ?? "");
    setEnderecoCompleto(entity.enderecoCompleto ?? "");
    setEnderecoId(entity.enderecoId);
    setSearchAutoCompleteAddress("");

    if (entity.imagemUrl && !image && !imagePreview) {
      setImagePreview(entity.imagemUrl);
    }
  }, [entity]);

  //AutoComplete
  useEffect(() => {
    const token = generateSessionToken();
    setToken(token);

    const debounceTimeout = setTimeout(async () => {
      if (
        !searchAutoCompleteAddress ||
        searchAutoCompleteAddress.trim() === ""
      ) {
        setPredictions([]);
        setShowPredictions(false);
        return;
      }

      const lat = location?.lat ?? 0;
      const lng = location?.lng ?? 0;

      const data: PlaceAutoCompleteRequestDto = {
        input: searchAutoCompleteAddress,
        locationBias: {
          radius: 500,
          center: { lat: lat, lng: lng },
        },
        sessionToken: token,
      };

      if (
        searchAutoCompleteAddress.length != searchAddressLen &&
        ((id !== "0" &&
          searchAutoCompleteAddress !== entity?.enderecoCompleto) ||
          id === "0")
      ) {
        if (searchAutoCompleteAddress.length > 4 && newUserEnter) {
          const response = await dispatch(
            actions.endereco.placeAutoComplete({ data })
          );
          if (!(response.payload instanceof ApiError)) {
            const addressLists = response.payload as any;
            setShowPredictions(true);
            setPredictions(addressLists?.predictions || []);
          }
        }
        setSearchAddressLen(searchAutoCompleteAddress.length);
      }
    }, 500); // <-- debounce de 500ms

    return () => clearTimeout(debounceTimeout);
  }, [searchAutoCompleteAddress]);

  //Obtenção do EnderecoID e EndereçoCompleto
  useEffect(() => {
    const placePayload = {
      placeId: endereco,
      sessionToken: token,
    };

    async function SelectPlace() {
      try {
        setLoadingPlaceByIdData(true);
        const responsePlace = await dispatch(
          actions.endereco.selectPlaceByGPlaceId({ data: placePayload })
        );

        const placeByIdData = responsePlace.payload as EnderecoDto;
        setEnderecoCompleto(placeByIdData.enderecoCompleto);
        setEnderecoId(placeByIdData.id);
      } catch (Error: any) {
        console.log("Ocorreu um erro no SelectPlace: ", Error);
      } finally {
        setLoadingPlaceByIdData(false);
      }
    }

    SelectPlace();
  }, [endereco]);

  const onSubmit = async (data: UbsType) => {
    let extensaoImg;
    let base64Img;
    if (image && imagePreview) {
      extensaoImg = image.name.split(".").pop() || "";
      base64Img = imagePreview.split(",")[1];
    } else {
      base64Img = "";
      extensaoImg = "";
    }

    const payload: UbsDto = {
      nome: data.nome,
      responsavelNome: data.nomeResponsavel,
      responsavelWhatsApp: data.whatsappResponsavel
        ? data.whatsappResponsavel.replace(/\D/g, "")
        : undefined,
      areaTotal: data.areaTotal,
      capacidadeAtendimentoDia: data.capacidadeAtendimentoDia,
      codigoCNES: data.codigoCNES,
      especialidadeMedicaList: data.especialidadeMedicaList,
      horarioFuncionamentoFinal: data.horarioFuncionamentoFinal
        ? data.horarioFuncionamentoFinal.toTimeString().split(" ")[0]
        : undefined,
      horarioFuncionamentoInicio: data.horarioFuncionamentoInicio
        ? data.horarioFuncionamentoInicio.toTimeString().split(" ")[0]
        : undefined,
      numeroSalas: data.numeroSalas,
      numProfissionais: data.numProfissionais,
      servicoSaudeList: data.servicoSaudeList,
      acessibilidade: isAcessivel,
      base64Img: base64Img,
      extensaoImg: extensaoImg,
      numEquipeSaudeFamilia: data.numEquipeSaudeFamilia,
      vinculacaoAdmnistrativa: data.vinculacaoAdmnistrativa,
      porteEnum: data.porteEnum,
      regiaoAbrangenciaEnum: data.regiaoAbrangenciaEnum,
      situacaoEnum: data.situacaoEnum,
      tipoUnidadeEnum: data.tipoUnidadeEnum,
      key: id !== "0" ? id : undefined,
      // Campos de endereço:
      enderecoCompleto: enderecoCompleto,
      enderecoId: enderecoId,
    };

    console.log("Payload: ", payload);

    try {
      let response;
      if (id === "0") {
        response = await dispatch(actions.ubs.create(payload));
      } else {
        response = await dispatch(actions.ubs.update(payload));
      }
      if (!(response.payload instanceof ApiError)) {
        dispatch(actions.ubs.clear());
        if (id !== "0") {
          goBack();
        } else {
          reset({
            areaTotal: undefined,
            capacidadeAtendimentoDia: undefined,
            codigoCNES: "",
            especialidadeMedicaList: [],
            nome: "",
            nomeResponsavel: "",
            whatsappResponsavel: "",
            numEquipeSaudeFamilia: undefined,
            numeroSalas: undefined,
            numProfissionais: undefined,
            servicoSaudeList: [],
            vinculacaoAdmnistrativa: "",
            porteEnum: undefined,
            regiaoAbrangenciaEnum: undefined,
            situacaoEnum: undefined,
            tipoUnidadeEnum: undefined,
          });
          setSearchAutoCompleteAddress("");
          setIsAcessivel(false);
          setImage(null);
          setImagePreview(null);
        }
      }
    } catch (error: any) {
      console.log("Ocorreu um erro: ", error);
    }
  };

  const goBack = () => {
    navigate("/ubs");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <FormContainer>
        <h1 style={{ marginBottom: 16 }}>
          {id !== "0" ? "Atualizar" : "Criar"} UBS
        </h1>

        <Tabs
          value={tabIndex}
          onChange={(_, newValue) => setTabIndex(newValue)}
        >
          <Tab label="Dados Gerais" />
          {/* NOME, ENDEREÇO, IMAGEM, HORARIO e ACESSIBILIDADE*/}
          <Tab label="Dados Detalhados" /> {/* OUTROS DADOS*/}
          <Tab label="Serviços de Saúde" /> {/* NOME JA DIZ KKKKK*/}
          <Tab label="Especialidade Médica " /> {/* NOME JA DIZ KKKKK*/}
          <Tab label="Administração" /> {/* DADOS DO RESPONSÁVEL */}
        </Tabs>

        <Box hidden={tabIndex !== 0}>
          <UbsDadosGerais
            id={id}
            control={control}
            image={image}
            imagePreview={imagePreview}
            setImage={setImage}
            setImagePreview={setImagePreview}
            endereco={endereco}
            predictions={predictions}
            searchAutoCompleteAddress={searchAutoCompleteAddress}
            setEndereco={setEndereco}
            setPredictions={setPredictions}
            setSearchAutoCompleteAddress={setSearchAutoCompleteAddress}
            setShowPredictions={setShowPredictions}
            showPredictions={showPredictions}
            setNewUserEnter={setNewUserEnter}
            isAtivo={isAcessivel}
            setIsAtivo={setIsAcessivel}
            loadingPlaceByIdData={loadingPlaceByIdData}
            enderecoCompleto={enderecoCompleto}
            enderecoId={enderecoId}
          />
        </Box>

        <Box hidden={tabIndex !== 1}>
          <UbsDadosDetalhados control={control} />
        </Box>
        <Box hidden={tabIndex !== 2}>
          <UbsServicos control={control} servicos={servicos} />
        </Box>
        <Box hidden={tabIndex !== 3}>
          <UbsEspecialidades
            control={control}
            especialidades={especialidades}
          />
        </Box>

        <Box hidden={tabIndex !== 4}>
          <AdministracaoForm control={control} />
        </Box>
      </FormContainer>

      <ButtonsContainer>
        <CloseButton theme={theme} type="button" onClick={() => goBack()}>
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
