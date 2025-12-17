import Fallback from "../../../components/fallback/styled";
import { CardboardPanel } from "../../../components/boardPanel";
import { ComponentType, Suspense, useEffect } from "react";

import { useAppDispatch, useAppSelector } from "../../../app/store/hooks";
//import { useNavigate } from "react-router-dom";
import { useRef } from "react";
import { ContainsFilter } from "../../../model/pi/search";
import * as LucideIcons from "lucide-react";
import { actions } from "../../../app/store/rootReducer";
import { getColorIcon } from "../../../util/iconOptions";
import { useNavigate } from "react-router-dom";
import { useTheme } from "@mui/material";
import { CategoriaInfoDto } from "../../../model/info/categoriaInfoDto";

export function CategoriaInfoList() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const categorias = useAppSelector((state) => state.categoriaInfo.list) || [];
  const loading = useAppSelector((state) => state.categoriaInfo.loading);
  const totalCount = useAppSelector((state) => state.categoriaInfo.totalRows);
  const getMoreLoading = useAppSelector(
    (state) => state.categoriaInfo.getMoreLoading
  );
  const noMore = useAppSelector((state) => state.categoriaInfo.noMore);

  const defaultFilter: ContainsFilter = useRef({
    paths: ["Nome", "Descricao"],
    value: undefined,
    page: 1,
    pageSize: 25,
    sortFieldsSet: [{ Key: "Nome", Value: 0 }],
  }).current;

  const gridColumns = [
    {
      label: "Nome",
      dataIndex: ["nome"],
    },
    {
      label: "Descricão",
      dataIndex: ["descricao"],
    },
    {
      label: "Ícone",
      dataIndex: ["iconeNome"],
      render: (c: CategoriaInfoDto) => {
        const iconName = c.iconeNome;
        const iconColor = getColorIcon(c.cor ?? 0);

        return loadLucideIcon(iconName, iconColor) || "Ícone não encontrado";
      },
    },
    {
      label: "Cor do Ícone",
      dataIndex: ["corNome"],
    },
  ];

  // Função para carregar o ícone do Lucide
  const loadLucideIcon = (iconName: string, color?: string) => {
    if (!iconName) return null;

    const Icon = LucideIcons[
      iconName as keyof typeof LucideIcons
    ] as ComponentType<{ size?: number; color?: string }>;

    if (!Icon) return "Ícone não encontrado";

    return <Icon size={34} color={color || theme.palette.primary.dark} />;
  };

  const orderbyOptions = [
    {
      label: "Nome",
      name: "Nome",
    },
    {
      label: "Descrição",
      name: "Descricao",
    },
  ];

  const onClickAdd = () => {
    navigate("/info/categorias/edit/0");
  };

  const onDoubleClickEdit = (id: number) => {
    navigate(`/info/categorias/edit/${id}`);
  };

  useEffect(() => {
    return () => {
      dispatch(actions.categoriaInfo.clear());
    };
  }, []);

  return (
    <Suspense fallback={<Fallback />}>
      <CardboardPanel<CategoriaInfoDto>
        action={actions.categoriaInfo.getFiltered}
        actionRemove={actions.categoriaInfo.delete}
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
        orderbyOptions={orderbyOptions}
        columns={gridColumns}
        data={categorias ?? []}
        onDoubleClickEdit={onDoubleClickEdit}
        deletePermission={true}
        onClickAdd={onClickAdd}
        addPermission={true}
      />
    </Suspense>
  );
}
