import { useNavigate, useParams } from "react-router-dom";
import {
  FormContainer,
  SubmitButton,
  ButtonsContainer,
  CloseButton,
} from "./styled";
import { useEffect, useState } from "react";

import { Box, CircularProgress, Tab, Tabs, useTheme } from "@mui/material";
import { SecretariaForm } from "./components/secretariaForm";
import { SubMenuForm } from "./components/subMenuForm";
import { useAppDispatch, useAppSelector } from "../../../app/store/hooks";
import { actions } from "../../../app/store/rootReducer";
import {
  SecretariaDto,
  SecretariaMenuList,
} from "../../../model/organograma/secretaria/secretariaDto";
import { RotaInternaDto } from "../../../model/organograma/secretaria/getRotasInternasDto";
import { toast, ToastContainer } from "react-toastify";
import { iconOptions } from "../../../util/iconOptions";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { secretariaType, secretariaSchema } from "./schema.ts";
import { LoadingContainer } from "../../../components/boardPanel/styled.tsx";
import { ApiError } from "../../../services/app/types.ts/error.ts";

export function Secretaria() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const theme = useTheme();
  const loading = useAppSelector((state) => state.secretaria.loading);
  // const [loading, setLoading] = useState<boolean>(false);

  //Sessão para capturar o ID e não dá erro no redux
  const secretarias = useAppSelector((state) => state.secretaria.list);
  const secretariaEscolhida = secretarias.find((s) => s.id === id);

  // UseStates utilizados
  const [secretaria, setSecretaria] = useState<SecretariaDto>();
  const [menuPathList, setMenuPathList] = useState<SecretariaMenuList[]>([]);
  const [rotasInternas, setRotasInternas] = useState<RotaInternaDto[]>([]);

  const [nomeSecretaria, setNomeSecretaria] = useState<string>("");
  const [nomeSecretario, setNomeSecretario] = useState<string>("");
  const [isAtivo, setIsAtivo] = useState<boolean>(false);
  const [iconModalOpen, setIconModalOpen] = useState<boolean>(false);
  const [menuModalOpen, setMenuModalOpen] = useState<boolean>(false);
  const [selectedIcon, setSelectedIcon] = useState<string | null>(null);
  const [tabIndex, setTabIndex] = useState(0);

  const [nomeSubMenu, setNomeSubMenu] = useState<string>("");
  const [isMenuAtivo, setIsMenuAtivo] = useState<boolean>(false);
  const [menuSelectedIcon, setMenuSelectedIcon] = useState<string | null>(null);
  const [menuIconModalOpen, setMenuIconModalOpen] = useState<boolean>(false);
  const [menuTypePath, setMenuTypePath] = useState<number>();
  const [menuPathLink, setMenuPathLink] = useState<string>("");
  const [menuPath, setMenuPath] = useState<number>();

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<secretariaType>({
    resolver: zodResolver(secretariaSchema),
    defaultValues: {
      nome: "",
      nomeSecretario: "",
    },
  });

  //Sessão para configuração dos Icons para o Modal

  const handleIconClick = (iconName: string) => {
    setSelectedIcon(iconName);
    setIconModalOpen(false);
  };

  const handleMenuIconClick = (iconName: string) => {
    setMenuSelectedIcon(iconName);
    setMenuIconModalOpen(false);
  };

  //UseEffect para buscar os dados da secretaria
  useEffect(() => {
    async function renderSecretaria() {
      if (secretariaEscolhida) {
        const response = await dispatch(
          actions.secretaria.get(secretariaEscolhida.id)
        );
        const data = response.payload as SecretariaDto;
        setSecretaria(data);
      }
    }

    async function renderRotasInternas() {
      const response = await dispatch(actions.secretaria.getRotasInternas({}));
      const data = response.payload as RotaInternaDto[];
      setRotasInternas(data);
    }

    renderRotasInternas();
    renderSecretaria();
  }, []);

  //UseEffect para preencher os dados
  useEffect(() => {
    if (secretaria) {
      reset({
        nome: secretaria.nome,
        nomeSecretario: secretaria.nomeSecretario,
      });
      setSelectedIcon(secretaria.iconeNome);
      setIsAtivo(secretaria.isActive);
      setMenuPathList(secretaria.secretariaMenuList);
    }
  }, [secretaria, reset]);

  function sendGoBack() {
    navigate("/organograma/secretaria");
  }

  async function addSecretaria(data: secretariaType) {
    if (selectedIcon === null) {
      toast.error("O ícone é obrigatório!");
      return;
    }
    // setLoading(true);
    try {
      const payload: SecretariaDto = {
        nome: data.nome,
        nomeSecretario: data.nomeSecretario,
        iconeNome: selectedIcon,
        isActive: isAtivo,
        secretariaMenuList: menuPathList.map(
          (s): SecretariaMenuList => ({
            ordemIdx: s.ordemIdx,
            iconeNome: s.iconeNome,
            titulo: s.titulo,
            isActive: s.isActive,
            rotaTipoEnum: s.rotaTipoEnum,
            rotaInternaId: s.rotaInternaId,
            path: s.path,
            secretariaId: id,
          })
        ),
        key: id !== "0" ? id : undefined,
      };

      let response;
      if (id !== "0") {
        response = await dispatch(actions.secretaria.update(payload));
      } else {
        response = await dispatch(actions.secretaria.create(payload));
      }

      if (!(response.payload instanceof ApiError)) {
        dispatch(actions.secretaria.clear());
        if (id !== "0") {
          sendGoBack();
        } else {
          reset();
          setSelectedIcon(null);
          setMenuPathList([]);
        }
      }
    } catch (Error: any) {
      console.log("Ocorreu um erro: ", Error);
    } finally {
      // setLoading(false);
    }
  }

  return (
    <FormContainer>
      <form onSubmit={handleSubmit(addSecretaria)}>
        <h1>
          {secretaria && secretaria.id !== "0"
            ? `Editar Secretaria de ${secretaria.nome}`
            : `Criar Secretaria`}
        </h1>

        <Tabs
          value={tabIndex}
          onChange={(_, newValue) => setTabIndex(newValue)}
        >
          <Tab label="Secretaria" />
          <Tab label="SubMenu" />
        </Tabs>

        <Box hidden={tabIndex !== 0}>
          <SecretariaForm
            iconModalOpen={iconModalOpen}
            nomeSecretaria={nomeSecretaria}
            setNomeSecretaria={setNomeSecretaria}
            nomeSecretario={nomeSecretario}
            setNomeSecretario={setNomeSecretario}
            isAtivo={isAtivo}
            setIsAtivo={setIsAtivo}
            selectedIcon={selectedIcon}
            setIconModalOpen={setIconModalOpen}
            iconOptions={iconOptions}
            handleIconClick={handleIconClick}
            {...{ register, control, errors }}
          />
        </Box>

        <Box hidden={tabIndex !== 1}>
          <SubMenuForm
            iconOptions={iconOptions}
            nomeSecretaria={nomeSecretaria}
            menuModalOpen={menuModalOpen}
            setMenuModalOpen={setMenuModalOpen}
            setNomeSubMenu={setNomeSubMenu}
            setIsMenuAtivo={setIsMenuAtivo}
            setMenuPath={setMenuPath}
            isMenuAtivo={isMenuAtivo}
            menuPath={menuPath ?? 0}
            nomeSubMenu={nomeSubMenu}
            setMenuSelectedIcon={setMenuSelectedIcon}
            menuSelectedIcon={menuSelectedIcon}
            setMenuIconModalOpen={setMenuIconModalOpen}
            menuIconModalOpen={menuIconModalOpen}
            handleMenuIconClick={handleMenuIconClick}
            setMenuTypePath={setMenuTypePath}
            menuTypePath={menuTypePath ?? 0}
            setMenuPathList={setMenuPathList}
            menuPathList={menuPathList}
            rotasInternas={rotasInternas}
            setMenuPathLink={setMenuPathLink}
            menuPathLink={menuPathLink}
            {...{ register, control, errors }}
          />
        </Box>

        <ButtonsContainer>
          <CloseButton theme={theme} type="button" onClick={sendGoBack}>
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
      <ToastContainer position="top-center" autoClose={2000} />
    </FormContainer>
  );
}
