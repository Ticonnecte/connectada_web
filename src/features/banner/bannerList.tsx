import { useEffect, useRef, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../app/store/hooks";
import { actions } from "../../app/store/rootReducer";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { CardboardPanel } from "../../components/boardPanel";
import { ContainsFilter } from "../../model/pi/search";
import { useTheme } from "@mui/material";
import { BannerViewDto } from "../../model/banner/bannerViewDto";

// // Estilos
// const BannerContainer = styled.div`
//   margin-left: 10%;
//   min-height: 85vh;
// `;

// const StatusMessage = styled.div<{ $error?: boolean }>`
//   margin: 15px 0;
//   padding: 10px;
//   border-radius: 4px;
//   background: ${({ $error }) => $error ? '#ffebee' : '#e8f5e9'};
//   color: ${({ $error }) => $error ? '#c62828' : '#2e7d32'};
//   display: flex;
//   align-items: center;
//   gap: 8px;
// `;

const Image = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 10px;
`;

const Title = styled.div`
  margin: 10px 0;
  color: ${({ theme }) => theme.palette.primary.main};
  font-size: 18px;
  font-weight: bold;
`;

const Description = styled.p`
  margin: 10px 0;
  color: #333;
  font-size: 14px;
  text-align: center;
`;

export function BannerList() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const banners = useAppSelector((state) => state.banner.list) || [];
  const totalCount = useAppSelector((state) => state.banner.totalRows);
  const loading = useAppSelector((state) => state.banner.loading);
  const getMoreLoading = useAppSelector((state) => state.banner.getMoreLoading);
  const noMore = useAppSelector((state) => state.banner.noMore);

  const [notification, setNotification] = useState<{
    show: boolean;
    message: string;
    error: boolean;
  }>({ show: false, message: "", error: false });

  const defaultFilter: ContainsFilter = useRef({
    paths: ["Nome", "Descricao"],
    value: undefined,
    page: 1,
    pageSize: 10,
    sortFieldsSet: [{ Key: "nome", Value: 0 }],
  }).current;

  useEffect(() => {
    return () => {
      dispatch(actions.banner.clear());
    };
  }, [dispatch]);

  useEffect(() => {
    if (notification.show) {
      const timer = setTimeout(() => {
        setNotification({ show: false, message: "", error: false });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  async function onRemove(id: any): Promise<void> {
    try {
      await dispatch(actions.banner.delete(id));

      // Atualiza a lista após a exclusão
      dispatch(actions.banner.getFiltered(defaultFilter));

      // Notificação local
      setNotification({
        show: true,
        message: "Banner deletado com sucesso!",
        error: false,
      });

      // Notificação global via Redux
      dispatch(
        actions.notification.show({
          message: "Banner deletado com sucesso!",
          type: "success",
        })
      );
    } catch (error) {
      console.error("Erro ao deletar banner:", error);

      // Notificação local de erro
      setNotification({
        show: true,
        message: "Não foi possível deletar o banner.",
        error: true,
      });

      // Notificação global de erro via Redux
      dispatch(
        actions.notification.show({
          message: "Não foi possível deletar o banner.",
          type: "error",
        })
      );
    }
  }

  const handleEditBanner = (id: number) => {
    navigate(`/banner/edit/${id}`);
  };

  const handleAddBanner = () => {
    navigate("/banner/edit/0");
  };

  const columns = [
    { label: "Nome", dataIndex: ["nome"] },
    { label: "URL", dataIndex: ["imagemUrl"] },
    { label: "Descrição", dataIndex: ["descricao"] },
  ];

  return (
    <CardboardPanel<BannerViewDto>
      width={650}
      action={actions.banner.getFiltered}
      pageTitle="Banners"
      listCount={banners.length}
      loading={loading}
      placeholder="Filtrar Banners"
      type="card"
      totalCount={totalCount}
      getMoreButton={true}
      noMore={noMore}
      hideSearch={false}
      showDownload={false}
      defaultFilter={defaultFilter}
      getMoreLoading={getMoreLoading}
      data={banners.map((banner) => ({
        id: banner.id,
        title: banner.nome,
        subTitle: null,
        titleHoverContent: undefined,
        fields: [
          {
            label: "Imagem",
            value: banner.imagemUrl ? (
              <Image src={`${banner.imagemUrl}?v=${Date.now()}`} alt="Banner" />
            ) : (
              "Sem imagem"
            ),
            showLabel: false,
          },
          {
            label: "Nome",
            value: <Title theme={theme}>{banner.nome}</Title>,
            showLabel: false,
          },
          {
            label: "Descrição",
            value: <Description>{banner.descricao}</Description>,
            showLabel: false,
          },
        ],
        showRemoveField: true,
      }))}
      columns={columns}
      onDoubleClickEdit={handleEditBanner}
      addPermission={true}
      onClickAdd={handleAddBanner}
      deletePermission={true}
      onRemove={onRemove}
    />
  );
}
