import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Grid, InputLabel } from "@mui/material";
import { api } from "../../../services/API";
import { useAppDispatch } from "../../../app/store/hooks";
import { actions } from "../../../app/store/rootReducer";
import {
  Article,
  Category,
  NewReleases,
  Public,
  Poll,
  TrendingUp,
  SportsSoccer,
  Computer,
  Movie,
  MusicNote,
  Business,
  School,
  LocalHospital,
  EmojiEvents,
  People,
  Flag,
  Star,
  ThumbUp,
  Comment,
  Share,
  Search,
  // Check,
  // ErrorOutline,
  Science,
  LocalFireDepartment,
  EmojiObjects,
  Gavel,
  Forum,
  SelfImprovement,
  TheaterComedy,
  WbSunny,
  HomeWork,
  Balance,
  Language,
  Devices,
  CardTravel,
  Psychology,
  Build,
} from "@mui/icons-material";
import {
  FormContainer,
  FormField,
  SubmitButton,
  IconGrid,
  IconButtonStyled,
  // StatusMessage,
  ButtonProgress,
  ButtonsContainer,
  CloseButton,
} from "./styled";
import { useTheme } from "@mui/material/styles";
import { FormInput as Input } from "../../../components/inputForm/inputForm";

interface Categoria {
  nome: string;
  cor: number;
  descricao: string;
  iconeNome: string;
}

interface FormStatus {
  loading: boolean;
  error: string | null;
  success: boolean;
}

const icons = [
  { name: "Article", component: <Article />, label: "Notícias" },
  { name: "Category", component: <Category />, label: "Categorias" },
  { name: "NewReleases", component: <NewReleases />, label: "Destaques" },
  { name: "Public", component: <Public />, label: "Mundo" },
  { name: "Poll", component: <Poll />, label: "Enquetes" },
  { name: "TrendingUp", component: <TrendingUp />, label: "Tendências" },
  { name: "SportsSoccer", component: <SportsSoccer />, label: "Esportes" },
  { name: "Computer", component: <Computer />, label: "Tecnologia" },
  { name: "Movie", component: <Movie />, label: "Entretenimento" },
  { name: "MusicNote", component: <MusicNote />, label: "Música" },
  { name: "Business", component: <Business />, label: "Negócios" },
  { name: "School", component: <School />, label: "Educação" },
  { name: "LocalHospital", component: <LocalHospital />, label: "Saúde" },
  { name: "EmojiEvents", component: <EmojiEvents />, label: "Premiações" },
  { name: "People", component: <People />, label: "Sociedade" },
  { name: "Flag", component: <Flag />, label: "Política" },
  { name: "Star", component: <Star />, label: "Favoritos" },
  { name: "ThumbUp", component: <ThumbUp />, label: "Curtir" },
  { name: "Comment", component: <Comment />, label: "Comentários" },
  { name: "Share", component: <Share />, label: "Compartilhar" },
  { name: "Search", component: <Search />, label: "Pesquisa" },
  { name: "Science", component: <Science />, label: "Ciência" },
  {
    name: "LocalFireDepartment",
    component: <LocalFireDepartment />,
    label: "Ocorrências",
  },
  { name: "EmojiObjects", component: <EmojiObjects />, label: "Ideias" },
  { name: "Gavel", component: <Gavel />, label: "Justiça" },
  { name: "Forum", component: <Forum />, label: "Opinião" },
  { name: "TheaterComedy", component: <TheaterComedy />, label: "Cultura" },
  { name: "WbSunny", component: <WbSunny />, label: "Clima" },
  { name: "HomeWork", component: <HomeWork />, label: "Comunidade" },
  { name: "Balance", component: <Balance />, label: "Economia" },
  { name: "Language", component: <Language />, label: "Mundo" },
  { name: "Devices", component: <Devices />, label: "Tecnologia" },
  { name: "CardTravel", component: <CardTravel />, label: "Viagem" },
  { name: "Psychology", component: <Psychology />, label: "Psicologia" },
  { name: "Build", component: <Build />, label: "Infraestrutura" },
  {
    name: "SelfImprovement",
    component: <SelfImprovement />,
    label: "Bem-Estar",
  },
];

export default function EditarCategoria() {
  const theme = useTheme();

  const { id } = useParams<{ id: string }>();
  const categoriaId = id || "0";
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const [formData, setFormData] = useState<Categoria>({
    nome: "",
    cor: 0,
    descricao: "",
    iconeNome: "",
  });

  const [formStatus, setFormStatus] = useState<FormStatus>({
    loading: false,
    error: null,
    success: false,
  });

  useEffect(() => {
    if (categoriaId !== "0") {
      const fetchCategoria = async () => {
        setFormStatus((prev) => ({ ...prev, loading: true }));
        try {
          const response = await api.get<Categoria>(
            `/api/NoticiaCategoria/GetOne`,
            { id: categoriaId }
          );
          if (response) {
            setFormData({
              nome: response.nome || "",
              cor: response.cor || 0,
              descricao: response.descricao || "",
              iconeNome: response.iconeNome || "",
            });
          }
          setFormStatus((prev) => ({ ...prev, loading: false }));
        } catch (error) {
          console.error("Erro ao carregar a categoria:", error);
          setFormStatus({
            loading: false,
            error: "Erro ao carregar a categoria",
            success: false,
          });
          // Dispara notificação via Redux
          dispatch(
            actions.notification.show({
              message: "Erro ao carregar a categoria",
              type: "error",
            })
          );
        }
      };
      fetchCategoria();
    }
  }, [categoriaId, dispatch]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleIconSelect = (iconName: string) => {
    setFormData({ ...formData, iconeNome: iconName });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus({
      loading: true,
      error: null,
      success: false,
    });

    const payload = {
      key: categoriaId,
      id: categoriaId === "0" ? 0 : parseInt(categoriaId),
      isNew: categoriaId === "0",
      nome: formData.nome,
      cor: formData.cor,
      descricao: formData.descricao,
      iconeNome: formData.iconeNome,
    };

    try {
      if (categoriaId === "0") {
        await api.post("/api/NoticiaCategoria/post", payload);
      } else {
        await api.put(`/api/NoticiaCategoria/put`, payload);
      }

      setFormStatus({
        loading: false,
        error: null,
        success: true,
      });

      // Dispara notificação de sucesso via Redux
      dispatch(
        actions.notification.show({
          message:
            categoriaId === "0"
              ? "Categoria criada com sucesso!"
              : "Categoria atualizada com sucesso!",
          type: "success",
        })
      );

      dispatch(actions.categoria.clear());
      //Comportamento pós submit baseado no ID
      if (categoriaId !== "0") {
        sendGoBack();
      } else {
        setFormData({
          cor: 0,
          descricao: "",
          nome: "",
          iconeNome: "",
        });
      }
    } catch (error: any) {
      console.error("Erro ao salvar a categoria:", error);

      let errorMessage = "Ocorreu um erro ao salvar a categoria";
      if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message) {
        errorMessage = error.message;
      }

      setFormStatus({
        loading: false,
        error: errorMessage,
        success: false,
      });

      // Dispara notificação de erro via Redux
      dispatch(
        actions.notification.show({
          message: errorMessage,
          type: "error",
        })
      );
    }
  };

  const sendGoBack = () => {
    navigate("/noticia/categoria");
  };

  return (
    <FormContainer>
      <h1 style={{ marginBottom: "10px" }}>
        {categoriaId === "0" ? "Criar Categoria" : "Editar Categoria"}
      </h1>
      <form onSubmit={handleSubmit}>
        {/* Campo para o nome */}
        <FormField>
          <Input
            label="Nome"
            name="nome"
            autoFocus={true}
            value={formData.nome}
            onChange={handleInputChange}
            required
            disabled={formStatus.loading}
          />
        </FormField>

        {/* Campo para a descrição */}
        <FormField>
          <Input
            label="Descrição"
            name="descricao"
            value={formData.descricao}
            onChange={handleInputChange}
            required
            disabled={formStatus.loading}
          />
        </FormField>

        {/* Campo para o ícone */}
        <FormField>
          <InputLabel>Ícone:</InputLabel>
          <IconGrid container spacing={2}>
            {icons.map((icon) => (
              <Grid item key={icon.name} xs={4} sm={3} md={2}>
                <IconButtonStyled
                  theme={theme}
                  $selected={formData.iconeNome === icon.name}
                  onClick={() => handleIconSelect(icon.name)}
                  disabled={formStatus.loading}
                >
                  {icon.component}
                </IconButtonStyled>
              </Grid>
            ))}
          </IconGrid>
        </FormField>
        <ButtonsContainer>
          {/* Botão de envio */}
          <CloseButton theme={theme} type="button" onClick={sendGoBack}>
            Fechar
          </CloseButton>
          <SubmitButton
            type="submit"
            theme={theme}
            // disabled={formStatus.loading || formStatus.success}
          >
            {formStatus.loading ? (
              <ButtonProgress theme={theme} size={24} />
            ) : (
              "Salvar"
            )}
          </SubmitButton>
        </ButtonsContainer>
        {/* {formStatus.error && (
          <StatusMessage $error>
            <ErrorOutline />
            {formStatus.error}
          </StatusMessage>
        )}

        {formStatus.success && (
          <StatusMessage>
            <Check />
            {categoriaId === "0"
              ? "Categoria criada com sucesso!"
              : "Categoria atualizada com sucesso!"}{" "}
            Redirecionando...
          </StatusMessage>
        )} */}
      </form>
    </FormContainer>
  );
}
