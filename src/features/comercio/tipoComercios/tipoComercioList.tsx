import { ComponentType, Suspense, useEffect, useRef } from "react";
import Fallback from "../../../components/fallback/styled";
import { useNavigate } from "react-router-dom";
import { CardboardPanel } from "../../../components/boardPanel";
import { useAppDispatch, useAppSelector } from "../../../app/store/hooks";
import { actions } from "../../../app/store/rootReducer";
import { ContainsFilter } from "../../../model/pi/search";
import { TipoComercioDto } from "../../../model/tipoComercio/tipoComercioDto";
import { getOrderDto } from "../../../util/boardPanel";
import * as LucideIcons from "lucide-react";
import { useTheme } from "@mui/material";

const TOP = 5;

export function TipoComercioList() {
  const theme = useTheme();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const list = useAppSelector((state) => state.tipoComercio.list);
  const loading = useAppSelector(
    (state) => state.tipoComercio.loading || state.tipoComercio.setOrderLoading
  );
  const totalCount = useAppSelector((state) => state.tipoComercio.totalRows);
  const noMore = useAppSelector((state) => state.tipoComercio.noMore);

  const setOrderStatusCode = useAppSelector(
    (state) => state.tipoComercio.setOrderStatus
  );

  const defaultFilter: ContainsFilter = useRef({
    paths: ["Nome"],
    value: undefined,
    page: 1,
    pageSize: 50,
    sortFieldsSet: [{ Key: "OrdemHome", Value: 0 }],
  }).current;

  const gridColumns = [
    { label: "Nome", dataIndex: ["nome"] },
    { label: "Categorias", dataIndex: ["categorias"] },
    {
      label: "Ícone",
      dataIndex: ["iconeNome"],
      render: (value: any) => {
        const iconName = value.iconeNome;
        return loadLucideIcon(iconName) || "Ícone não encontrado";
      },
    },
  ];

  const loadLucideIcon = (iconName: string) => {
    if (!iconName) return null;

    const Icon = LucideIcons[
      iconName as keyof typeof LucideIcons
    ] as ComponentType<{ size?: number; color?: string }>;

    if (!Icon) return "Ícone não encontrado";

    return <Icon size={30} color={theme.palette.primary.dark} />;
  };

  const onItemDrop = (
    startIndex: number,
    endIndex: number,
    item: TipoComercioDto
  ) => {
    const dto = getOrderDto<TipoComercioDto, number>(
      startIndex,
      endIndex,
      item,
      list,
      TOP
    );
    dispatch(actions.tipoComercio.setOrder({ data: dto }));
  };

  useEffect(() => {
    if (setOrderStatusCode === 200) {
      dispatch(actions.tipoComercio.getFiltered(defaultFilter));
    }
  }, [setOrderStatusCode]);

  useEffect(() => {
    return () => {
      dispatch(actions.tipoComercio.clear());
    };
  }, []);

  function addHandle() {
    navigate(`/tipoComercio/edit/0`);
  }

  function onDoubleClick(id: string) {
    navigate(`/tipoComercio/edit/${id}`);
  }

  return (
    <Suspense fallback={<Fallback />}>
      <CardboardPanel<TipoComercioDto>
        defaultFilter={defaultFilter}
        action={actions.tipoComercio.getFiltered}
        actionRemove={actions.tipoComercio.delete}
        data={(list ?? []).map((item) => ({
          ...item,
          categorias: item.categorias.map((c) => c.nome).join(", "),
        }))}
        onItemDrop={onItemDrop}
        columns={gridColumns}
        placeholder="Filtrar Tipos de Comércio..."
        listCount={list.length}
        loading={loading}
        pageTitle="Tipos de Comércio"
        totalCount={totalCount}
        getMoreButton={true}
        noMore={noMore}
        type="grid"
        deletePermission={true}
        onClickAdd={addHandle}
        addPermission={true}
        onDoubleClickEdit={onDoubleClick}
        topEmphasis={TOP}
      />
    </Suspense>
  );
}
