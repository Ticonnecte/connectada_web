import { useRef, Suspense, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../../app/store/hooks";
import { actions } from "../../../app/store/rootReducer";
// import styled from "styled-components";
import { CardboardPanel } from "../../../components/boardPanel";
import { ContainsFilter } from "../../../model/pi/search";
import Fallback from "../../../components/fallback/styled";
import { useNavigate } from "react-router-dom";
import { getOrderDto } from "../../../util/boardPanel";
import { SecretariaDto } from "../../../model/organograma/secretaria/secretariaDto";
import * as LucideIcons from "lucide-react";
import { ComponentType } from "react";
import { useTheme } from "@mui/material";

const TOP = 5;

export default function SecretariaList() {
  const navigate = useNavigate();
  const theme = useTheme();
  const secretarias = useAppSelector((state) => state.secretaria.list);
  const totalCount = useAppSelector((state) => state.secretaria.totalRows);
  const getMoreLoading = useAppSelector(
    (state) => state.secretaria.getMoreLoading
  );
  const noMore = useAppSelector((state) => state.secretaria.noMore);
  const loading = useAppSelector(
    (state) => state.secretaria.loading || state.secretaria.setOrderLoading
  );
  const setOrderStatusCode = useAppSelector(
    (state) => state.secretaria.setOrderStatus
  );

  const dispatch = useAppDispatch();

  function addSecretaria() {
    navigate(`/organograma/secretaria/edit/0`);
  }

  function onDoubleClick(id: string) {
    navigate(`/organograma/secretaria/edit/${id}`);
  }

  const onItemDrop = (
    startIndex: number,
    endIndex: number,
    item: SecretariaDto
  ) => {
    const dto = getOrderDto<SecretariaDto, string>(
      startIndex,
      endIndex,
      item,
      secretarias,
      TOP
    );
    dispatch(actions.secretaria.setOrder({ data: dto }));
  };

  useEffect(() => {
    if (setOrderStatusCode === 200) {
      dispatch(actions.secretaria.getFiltered(defaultFilter));
    }
  }, [setOrderStatusCode]);

  // useEffect(() => {
  //   return () => {
  //     dispatch(actions.secretaria.clear());
  //   };
  // }, []);

  const defaultFilter: ContainsFilter = useRef({
    paths: ["Nome", "NomeSecretario"],
    value: undefined,
    page: 1,
    pageSize: 25,
    sortFieldsSet: [{ Key: "OrdemHome", Value: 0 }],
  }).current;

  const gridColumns = [
    {
      label: "Nome",
      dataIndex: ["nome"],
    },
    {
      label: "Secretário(a)",
      dataIndex: ["nomeSecretario"],
    },
    {
      label: "Ícone",
      dataIndex: ["iconeNome"],
      render: (value: any) => {
        const iconName = value.iconeNome;
        return loadLucideIcon(iconName) || "Ícone não encontrado";
      },
    },
  ];

  // Função para carregar o ícone do Lucide
  const loadLucideIcon = (iconName: string) => {
    if (!iconName) return null;

    const Icon = LucideIcons[
      iconName as keyof typeof LucideIcons
    ] as ComponentType<{ size?: number; color?: string }>;

    if (!Icon) return "Ícone não encontrado";

    return <Icon size={34} color={theme.palette.primary.dark} />;
  };

  return (
    <Suspense fallback={<Fallback />}>
      <CardboardPanel<SecretariaDto>
        onDoubleClickEdit={onDoubleClick}
        action={actions.secretaria.getFiltered}
        onItemDrop={onItemDrop}
        actionRemove={actions.secretaria.delete}
        pageTitle="Secretarias"
        listCount={(secretarias ?? []).length ?? 0}
        loading={loading}
        totalCount={totalCount}
        getMoreButton={true}
        noMore={noMore}
        placeholder="Filtrar secretarias"
        type="grid"
        hideSearch={false}
        showDownload={false}
        defaultFilter={defaultFilter}
        getMoreLoading={getMoreLoading}
        columns={gridColumns}
        data={secretarias}
        deletePermission={true}
        onClickAdd={addSecretaria}
        addPermission={true}
        topEmphasis={TOP}
      />
    </Suspense>
  );
}
