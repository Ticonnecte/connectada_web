import { useNavigate, useParams } from "react-router-dom";
import {
  ButtonsContainer,
  CloseButton,
  FormContainer,
  SubmitButton,
} from "./styled";
import { useEffect, useMemo, useState } from "react";

import { Box, CircularProgress, Tab, Tabs, useTheme } from "@mui/material";
import { prefeituraCreateSchema, prefeituraEditSchema } from "./schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useAppDispatch, useAppSelector } from "../../../app/store/hooks";
import { actions } from "../../../app/store/rootReducer";

import { PlaceAutoCompleteRequestDto } from "../../../model/endereco/PlaceAutoCompleteRequestDto";
import { useLocation } from "../../../util/hooks/useLocation";
import { generateSessionToken } from "../../../util/hooks/generateSessionStore";
import { Prediction } from "../../../model/endereco/PredictionDto";
import { EnderecoDto } from "../../../model/location/enderecoDto";
import { LoadingContainer } from "../../../components/boardPanel/styled";
import { z } from "zod";

import { AdminPrefeituraForm } from "./components/adminForm/adminForm";
import { PrefeituraForm } from "./components/prefeituraForm/prefeituraForm";
import localStorageService from "../../../services/app/localStorageService";
import { ApiError } from "../../../services/app/types.ts/error";
import { ThemeForm } from "./components/themeForm/themeForm";
import { ApisForm } from "./components/apisForm/apisForm";
import { AwsForm } from "./components/awsForm/awsForm";
import { IPiLookupModel } from "../../../model/pi/search";
import { PrefeituraDto } from "../../../model/organograma/prefeitura/prefeituraDto";
import { applyTelMask } from "../../../util/cellphoneMask";

export default function Prefeitura() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { id } = useParams<{ id: string }>();
  const theme = useTheme();
  const { location } = useLocation();
  const [regions, setRegions] = useState<IPiLookupModel<string>[]>([]);
  const [selectedRegion, setSelectedRegion] = useState<string>("");

  const prefeituraEscolhida = useAppSelector((state) => state.wa.entity);
  const loading = useAppSelector((state) => state.wa.loading);
  // const [loading, setLoading] = useState<boolean>(false);
  const [acceptNotifications, setAcceptNotifications] =
    useState<boolean>(false);

  //Sessão dos Endereço
  const [searchAutoCompleteAddress, setSearchAutoCompleteAddress] =
    useState<string>("");
  const [token, setToken] = useState<string>("");
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [endereco, setEndereco] = useState<string>("");
  const [showPredictions, setShowPredictions] = useState(false);

  //UseStates das Cores
  const defaultColor = "#eaeaea";
  const [primaryMain, setPrimaryMain] = useState<string>(defaultColor);
  const [primaryDark, setPrimaryDark] = useState<string>(defaultColor);
  const [primaryLight, setPrimaryLight] = useState<string>(defaultColor);
  const [secondaryMain, setSecondaryMain] = useState<string>(defaultColor);
  const [secondaryLight, setSecondaryLight] = useState<string>(defaultColor);
  const [secondaryDark, setSecondaryDark] = useState<string>(defaultColor);
  //UseState das Logos
  const [logoHeader, setLogoHeader] = useState<File | null>(null);
  const [logoHeaderPreview, setLogoHeaderPreview] = useState<string | null>(
    null
  );

  const [logoHorizontal, setLogoHorizontal] = useState<File | null>(null);
  const [logoHorizontalPreview, setLogoHorizontalPreview] = useState<
    string | null
  >(null);

  const [logoVertical, setLogoVertical] = useState<File | null>(null);
  const [logoVerticalPreview, setLogoVerticalPreview] = useState<string | null>(
    null
  );

  const prefeituraSchemaFinal = useMemo(() => {
    return id == "new" ? prefeituraCreateSchema : prefeituraEditSchema;
  }, [id]);

  type prefeituraTypeFinal = z.infer<typeof prefeituraSchemaFinal>;

  //ReacHookForm
  const {
    handleSubmit,
    reset,
    control,
    formState: {},
  } = useForm<prefeituraTypeFinal>({
    resolver: zodResolver(prefeituraSchemaFinal),
    defaultValues: {
      dominio: "",
      googleMapsApiKey: "",
      nome: "",
      zApiClientToken: "",
      zApiIdInstancia: "",
      zApiToken: "",
    },
  });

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

      const response = await dispatch(
        actions.endereco.placeAutoComplete({ data })
      );
      const addressLists = response.payload as any;
      setShowPredictions(true);
      setPredictions(addressLists?.predictions || []);
    }, 500); // <-- debounce de 500ms

    return () => clearTimeout(debounceTimeout);
  }, [searchAutoCompleteAddress]);

  //Carregamento de um entidade já existente
  useEffect(() => {
    if (id !== "new") {
      dispatch(actions.wa.get(id));
    }

    return () => {
      dispatch(actions.wa.clear());
    };
  }, [id]);

  //Renderização dos Dados já existentes e das Regiões da AWS
  useEffect(() => {
    if (prefeituraEscolhida) {
      reset({
        dominio: prefeituraEscolhida.dominio,
        googleMapsApiKey: prefeituraEscolhida.googleMapsApiKey,
        nome: prefeituraEscolhida.nome,
        zApiClientToken: prefeituraEscolhida.zApiClientToken,
        zApiIdInstancia: prefeituraEscolhida.zApiIdInstancia,
        zApiToken: prefeituraEscolhida.zApiToken,
        cpf: prefeituraEscolhida.admin?.cpf ?? "",
        email: prefeituraEscolhida.admin?.email ?? "",
        nomeAdmin: prefeituraEscolhida.admin?.nome ?? "",
        sobrenomeAdmin: prefeituraEscolhida.admin?.sobrenome ?? "",
        telefone: applyTelMask(prefeituraEscolhida.admin?.telefone ?? ""),
      });

      setSearchAutoCompleteAddress(prefeituraEscolhida.enderecoCompleto ?? "");

      setPrimaryMain(prefeituraEscolhida.primaryMainColor);
      setPrimaryDark(prefeituraEscolhida.primaryDarkColor);
      setPrimaryLight(prefeituraEscolhida.primaryLightColor);

      setSecondaryMain(prefeituraEscolhida.secondaryMainColor);
      setSecondaryDark(prefeituraEscolhida.secondaryDarkColor);
      setSecondaryLight(prefeituraEscolhida.secondaryLightColor);
      setSelectedRegion(prefeituraEscolhida.s3Region);
      if (
        prefeituraEscolhida.logoHeaderUrl &&
        !logoHeaderPreview &&
        !logoHeader
      ) {
        setLogoHeaderPreview(prefeituraEscolhida.logoHeaderUrl);
      }

      if (
        prefeituraEscolhida.logoHorizontalUrl &&
        !logoHorizontalPreview &&
        !logoHorizontal
      ) {
        setLogoHorizontalPreview(prefeituraEscolhida.logoHorizontalUrl);
      }

      if (
        prefeituraEscolhida.logoVerticalUrl &&
        !logoVerticalPreview &&
        !logoVertical
      ) {
        setLogoVerticalPreview(prefeituraEscolhida.logoVerticalUrl);
      }
    }

    async function RenderRegions() {
      const response = await dispatch(actions.wa.getS3Regions({}));
      setRegions(response.payload as IPiLookupModel<string>[]);
    }

    RenderRegions();
  }, [prefeituraEscolhida]);

  //Function para voltar para prefeituralist
  const goBack = () => {
    navigate("/organograma/prefeitura");
  };

  //Function do Submit
  const onSubmit = async (data: prefeituraTypeFinal) => {
    // setLoading(true);

    type dataLogoHeader = {
      logoHeaderExtension: string;
      logoHeader64: string;
    };
    type dataLogoHorizontal = {
      logoHorizontalExtension: string;
      logoHorizontal64: string;
    };
    type dataLogoVertical = {
      logoVerticalExtension: string;
      logoVertical64: string;
    };

    try {
      //Captura das Base64 das Logos
      let dataLogoHeader: dataLogoHeader = {
        logoHeader64: "",
        logoHeaderExtension: "",
      };
      let dataLogoVertical: dataLogoVertical = {
        logoVertical64: "",
        logoVerticalExtension: "",
      };
      let dataLogoHorizontal: dataLogoHorizontal = {
        logoHorizontal64: "",
        logoHorizontalExtension: "",
      };

      //Obtenção do PlaceId
      const placePayload = {
        placeId: endereco,
        sessionToken: token,
      };
      const responsePlace = await dispatch(
        actions.endereco.selectPlaceByGPlaceId({ data: placePayload })
      );
      const placeByIdData = responsePlace.payload as EnderecoDto;

      //Captura da B64 do Header
      if (logoHeader && logoHeaderPreview) {
        const fileExtension = logoHeader.name.split(".").pop() || "";
        const base64img = logoHeaderPreview.split(",")[1];
        dataLogoHeader = {
          logoHeaderExtension: fileExtension,
          logoHeader64: base64img,
        };
      }

      //Captura da B64 do Horizontal
      if (logoHorizontal && logoHorizontalPreview) {
        const fileExtension = logoHorizontal.name.split(".").pop() || "";
        const base64img = logoHorizontalPreview.split(",")[1];
        dataLogoHorizontal = {
          logoHorizontalExtension: fileExtension,
          logoHorizontal64: base64img,
        };
      }

      //Captura da B64 do Vertical
      if (logoVertical && logoVerticalPreview) {
        const fileExtension = logoVertical.name.split(".").pop() || "";
        const base64img = logoVerticalPreview.split(",")[1];
        dataLogoVertical = {
          logoVerticalExtension: fileExtension,
          logoVertical64: base64img,
        };
      }

      //Criação do Payload
      const payload: PrefeituraDto = {
        nome: data.nome,
        dominio: data.dominio,
        googleMapsApiKey: data.googleMapsApiKey,
        zApiClientToken: data.zApiClientToken,
        zApiIdInstancia: data.zApiIdInstancia,
        zApiToken: data.zApiToken,

        s3Region: selectedRegion,
        admin: {
          aceitaMsgWhastApp: acceptNotifications,
          cpf: data.cpf,
          email: data.email,
          nome: data.nomeAdmin,
          sobrenome: data.sobrenomeAdmin,
          telefone: data.telefone,
          tenantId: Number(localStorageService.getItem("tenant")),
        },
        primaryMainColor: primaryMain,
        primaryDarkColor: primaryDark,
        primaryLightColor: primaryLight,
        secondaryMainColor: secondaryMain,
        secondaryDarkColor: secondaryDark,
        secondaryLightColor: secondaryLight,
        base64LogoHeader: dataLogoHeader.logoHeader64,
        base64LogoHorizontal: dataLogoHorizontal.logoHorizontal64,
        base64LogoVertical: dataLogoVertical.logoVertical64,
        extensaoLogoHeader: dataLogoHeader.logoHeaderExtension,
        extensaoLogoHorizontal: dataLogoHorizontal.logoHorizontalExtension,
        extensaoLogoVertical: dataLogoVertical.logoVerticalExtension,
        enderecoId: placeByIdData.id,

        key: id === "new" ? undefined : Number(id),
      };

      let response;

      if (id !== "new") {
        response = await dispatch(actions.wa.update(payload));
      } else {
        response = await dispatch(actions.wa.create(payload));
      }

      if (!(response.payload instanceof ApiError)) {
        dispatch(actions.wa.clear());
        goBack();
      }
    } catch (Erro: any) {
      console.log("Ocorreu um erro: ", Erro);
    } finally {
      // setLoading(false);
    }
  };

  const [tabIndex, setTabIndex] = useState(0);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <FormContainer>
        <h1 style={{ marginBottom: "10px" }}>
          {id === "new" ? "Criar" : "Atualizar"} Prefeitura
        </h1>

        <Tabs
          value={tabIndex}
          onChange={(_, newValue) => setTabIndex(newValue)}
        >
          <Tab label="Dados Gerais" />
          <Tab label="Tema" />
          <Tab label="AWS S3" />
          <Tab label="Outras APIs" />
          <Tab label="Admin" />
        </Tabs>

        <Box hidden={tabIndex !== 0}>
          <PrefeituraForm
            id={id}
            control={control}
            endereco={endereco}
            logoHeader={logoHeader}
            logoHeaderPreview={logoHeaderPreview}
            logoHorizontal={logoHorizontal}
            logoHorizontalPreview={logoHorizontalPreview}
            logoVertical={logoVertical}
            logoVerticalPreview={logoVerticalPreview}
            predictions={predictions}
            setEndereco={setEndereco}
            setLogoHeader={setLogoHeader}
            setLogoHeaderPreview={setLogoHeaderPreview}
            setLogoHorizontal={setLogoHorizontal}
            setLogoHorizontalPreview={setLogoHorizontalPreview}
            setLogoVertical={setLogoVertical}
            setLogoVerticalPreview={setLogoVerticalPreview}
            setPredictions={setPredictions}
            setSearchAutoCompleteAddress={setSearchAutoCompleteAddress}
            setShowPredictions={setShowPredictions}
            showPredictions={showPredictions}
            searchAutoCompleteAddress={searchAutoCompleteAddress}
          />
        </Box>

        <Box hidden={tabIndex !== 1}>
          <ThemeForm
            primaryDark={primaryDark}
            primaryLight={primaryLight}
            primaryMain={primaryMain}
            secondaryDark={secondaryDark}
            secondaryLight={secondaryLight}
            secondaryMain={secondaryMain}
            setPrimaryDark={setPrimaryDark}
            setPrimaryLight={setPrimaryLight}
            setPrimaryMain={setPrimaryMain}
            setSecondaryDark={setSecondaryDark}
            setSecondaryMain={setSecondaryMain}
            setSecondaryLight={setSecondaryLight}
          />
        </Box>

        <Box hidden={tabIndex !== 2}>
          <AwsForm
            id={id}
            control={control}
            regions={regions}
            selectedRegion={selectedRegion}
            setSelectedRegion={setSelectedRegion}
          />
        </Box>

        <Box hidden={tabIndex !== 3}>
          <ApisForm control={control} />
        </Box>

        <Box hidden={tabIndex !== 4}>
          <AdminPrefeituraForm
            id={id}
            control={control}
            acceptNotifications={acceptNotifications}
            setAcceptNotifications={setAcceptNotifications}
          />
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
