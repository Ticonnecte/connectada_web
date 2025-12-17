import { useEffect, useState, useRef, Suspense } from "react";
import { useAppDispatch, useAppSelector } from "../../../app/store/hooks";
import { actions } from "../../../app/store/rootReducer";
import { useParams, useNavigate } from "react-router-dom";
import styled from "styled-components";
import { CardboardPanel } from "../../../components/boardPanel";
import { CategoriaNoticia } from "../../../model/noticia/categoriaDto";
import { ContainsFilter } from "../../../model/pi/search";
import Fallback from "../../../components/fallback/styled";
import * as MaterialIcons from "@mui/icons-material";
import { Check, ErrorOutline } from "@mui/icons-material";

const loadIcon = (iconName: string) => {
  if (!iconName) return null;

  const isMaterialUI = iconName in MaterialIcons;

  if (isMaterialUI) {
    const Icon = MaterialIcons[iconName as keyof typeof MaterialIcons];
    return <Icon fontSize="large" />;
  }

  return null;
};

const StatusMessage = styled.div<{ $error?: boolean }>`
  margin-top: 15px;
  padding: 10px;
  border-radius: 4px;
  background: ${({ $error }) => ($error ? "#ffebee" : "#e8f5e9")};
  color: ${({ $error }) => ($error ? "#c62828" : "#2e7d32")};
  display: flex;
  align-items: center;
  gap: 8px;
`;

export default function NoticiaCategoriaList() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const categorias = useAppSelector((state) => state.categoria.list);
  const totalCount = useAppSelector((state) => state.categoria.totalRows);
  const getMoreLoading = useAppSelector(
    (state) => state.categoria.getMoreLoading
  );
  const noMore = useAppSelector((state) => state.categoria.noMore);
  const loading = useAppSelector((state) => state.categoria.loading);
  const [notification, setNotification] = useState<{
    show: boolean;
    message: string;
    error: boolean;
  }>({ show: false, message: "", error: false });

  const defaultFilter: ContainsFilter = useRef({
    paths: ["nome"],
    value: undefined,
    page: 1,
    pageSize: 10,
    sortFieldsSet: [{ Key: "Nome", Value: 0 }],
  }).current;

  useEffect(() => {
    if (!id) return;
    dispatch(actions.categoria.get(id));

    return () => {
      dispatch(actions.categoria.clear());
    };
  }, [id, dispatch]);

  useEffect(() => {
    if (notification.show) {
      const timer = setTimeout(() => {
        setNotification({ show: false, message: "", error: false });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const gridColumns = [
    {
      label: "Nome da Categoria",
      dataIndex: ["nome"],
    },
    {
      label: "Ícone",
      dataIndex: ["iconeNome"],
      render: (value: any) => {
        const iconName = value.iconeNome;
        return loadIcon(iconName) || "Ícone não encontrado";
      },
    },
  ];

  async function onRemove(id: any): Promise<void> {
    try {
      await dispatch(actions.categoria.delete(id));

      // Atualiza a lista após a exclusão
      dispatch(actions.categoria.getFiltered(defaultFilter));

      // Mostra notificação local
      setNotification({
        show: true,
        message: "Categoria deletada com sucesso!",
        error: false,
      });

      // Dispara notificação global via Redux
      dispatch(
        actions.notification.show({
          message: "Categoria deletada com sucesso!",
          type: "success",
          duration: 5000,
        })
      );
    } catch (error) {
      console.error("Erro ao deletar categoria:", error);

      // Mostra notificação local de erro
      setNotification({
        show: true,
        message: "Não foi possível deletar a categoria.",
        error: true,
      });

      // Dispara notificação global via Redux
      dispatch(
        actions.notification.show({
          message: "Não foi possível deletar a categoria.",
          type: "error",
        })
      );
    }
  }

  const onDoubleClickEdit = (id: number, _item: CategoriaNoticia) => {
    navigate(`/noticia/categoria/edit/${id}`);
  };

  const onClickAdd = () => navigate("/noticia/categoria/edit/0");

  return (
    <Suspense fallback={<Fallback />}>
      {/* Notificação local */}
      {notification.show && (
        <StatusMessage $error={notification.error}>
          {notification.error ? <ErrorOutline /> : <Check />}
          {notification.message}
        </StatusMessage>
      )}

      <CardboardPanel<CategoriaNoticia>
        action={actions.categoria.getFiltered}
        pageTitle="Categorias"
        listCount={(categorias ?? []).length ?? 0}
        loading={loading}
        totalCount={totalCount}
        placeholder="Filtrar Categorias"
        type="grid"
        getMoreButton={true}
        noMore={noMore}
        hideSearch={false}
        showDownload={false}
        defaultFilter={defaultFilter}
        getMoreLoading={getMoreLoading}
        columns={gridColumns}
        data={categorias ?? []}
        onDoubleClickEdit={onDoubleClickEdit}
        deletePermission={true}
        onClickAdd={onClickAdd}
        addPermission={true}
        onRemove={onRemove}
      />
    </Suspense>
  );
}
