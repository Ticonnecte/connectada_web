import { Suspense, useEffect, useRef } from "react";
import { useAppDispatch, useAppSelector } from "../../../app/store/hooks";
import { actions } from "../../../app/store/rootReducer";
import { useNavigate } from "react-router-dom";
import { CardboardPanel } from "../../../components/boardPanel";
import { Noticia } from "../../../model/noticia/noticiaDto";
import { ContainsFilter } from "../../../model/pi/search";
import {
  Article,
  Category as CategoryIcon,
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
} from "@mui/icons-material";
import { Image, Category, Description } from "./styled";
import Fallback from "../../../components/fallback/styled";

export function NoticiaList() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const noticias = useAppSelector((state) => state.noticia.list) || [];
  const totalCount = useAppSelector((state) => state.noticia.totalRows);
  const loading = useAppSelector((state) => state.noticia.loading);
  const getMoreLoading = useAppSelector(
    (state) => state.noticia.getMoreLoading
  );
  const noMore = useAppSelector((state) => state.noticia.noMore);

  const defaultFilter: ContainsFilter = useRef({
    paths: ["Lead"],
    value: undefined,
    page: 1,
    pageSize: 10,
    sortFieldsSet: [{ Key: "Lead", Value: 0 }],
  }).current;

  const handleEditNoticia = (id: number) => {
    navigate(`/noticia/edit/${id}`);
  };

  const handleAddNoticia = () => {
    navigate("/noticia/edit/0");
  };

  // Mapeamento de nomes de categorias para ícones
  const categoryIcons: { [key: string]: React.ReactElement } = {
    Article: <Article />,
    Category: <CategoryIcon />,
    NewReleases: <NewReleases />,
    Public: <Public />,
    Poll: <Poll />,
    TrendingUp: <TrendingUp />,
    SportsSoccer: <SportsSoccer />,
    Computer: <Computer />,
    Movie: <Movie />,
    MusicNote: <MusicNote />,
    Business: <Business />,
    School: <School />,
    LocalHospital: <LocalHospital />,
    EmojiEvents: <EmojiEvents />,
    People: <People />,
    Flag: <Flag />,
    Star: <Star />,
    ThumbUp: <ThumbUp />,
    Comment: <Comment />,
    Share: <Share />,
    Search: <Search />,
  };

  const renderCategory = (categoryName: string, categoryIconName: string) => {
    if (categoryIcons[categoryIconName]) {
      return (
        <span title={categoryName}>{categoryIcons[categoryIconName]}</span>
      );
    }
    return <span title={categoryName}>{categoryName}</span>;
  };

  const columns = [
    { label: "Categoria", dataIndex: ["categorias"] },
    { label: "Lead", dataIndex: ["lead"] },
    { label: "Foto de Capa", dataIndex: ["fotoCapa"] },
  ];

  useEffect(() => {
    return () => {
      dispatch(actions.noticia.clear());
    };
  }, []);

  return (
    <Suspense fallback={<Fallback />}>
      <CardboardPanel<Noticia>
        action={actions.noticia.getFiltered}
        actionRemove={actions.noticia.delete}
        pageTitle="Notícias"
        listCount={noticias.length}
        loading={loading}
        totalCount={totalCount}
        placeholder="Filtrar Notícias"
        type="card"
        getMoreButton={true}
        noMore={noMore}
        hideSearch={false}
        showDownload={false}
        getMoreLoading={getMoreLoading}
        defaultFilter={defaultFilter}
        columns={columns}
        onDoubleClickEdit={handleEditNoticia}
        deletePermission={true}
        onClickAdd={handleAddNoticia}
        addPermission={true}
        data={noticias.map((noticia) => ({
          id: noticia.id,
          title: noticia.lead,
          subTitle: null,
          titleHoverContent: undefined,
          fields: [
            {
              label: "Foto de Capa",
              value: noticia.fotoCapa ? (
                <Image
                  src={`${noticia.fotoCapa}?v=${
                    noticia.dhUltimoUpdate || Date.now()
                  }`}
                  alt="Foto da Notícia"
                />
              ) : (
                "Sem foto de capa"
              ),
              showLabel: false,
            },
            {
              label: "Categoria",
              value: (
                <Category>
                  {noticia.categorias && Array.isArray(noticia.categorias)
                    ? noticia.categorias.map((cat) =>
                        renderCategory(cat.nome, cat.iconeNome)
                      )
                    : renderCategory(
                        noticia.categorias?.nome || "Sem Categoria",
                        noticia.categorias?.nome || "Sem Categoria"
                      )}
                </Category>
              ),
              showLabel: false,
            },
            {
              label: "autor",
              value: (
                <Description>
                  <strong>Criado por</strong>: {noticia.autor}
                  <br />
                  <strong>Editado por</strong>: {noticia.editor}
                </Description>
              ),
              showLabel: false,
            },
          ],
          showRemoveField: true,
        }))}
      />
    </Suspense>
  );
}
