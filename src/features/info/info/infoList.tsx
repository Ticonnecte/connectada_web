import { Suspense, useEffect, useRef } from "react";
import Fallback from "../../../components/fallback/styled";
import { CardboardPanel } from "../../../components/boardPanel";
import { useNavigate } from "react-router-dom";

import { actions } from "../../../app/store/rootReducer";
import { useAppDispatch, useAppSelector } from "../../../app/store/hooks";
import { ContainsFilter } from "../../../model/pi/search";
import { Image } from "../styled";
import { useTheme } from "@mui/material";

export function InfoList() {
  const dispatch = useAppDispatch();
  const theme = useTheme();
  const navigate = useNavigate();
  const informacoes = useAppSelector((state) => state.info.list);
  const loading = useAppSelector((state) => state.info.loading);
  const totalCount = useAppSelector((state) => state.info.totalRows);
  const noMore = useAppSelector((state) => state.info.noMore);
  const getMoreLoading = useAppSelector((state) => state.info.getMoreLoading);

  const onClickAdd = () => {
    navigate("/info/edit/0");
  };
  const onDoubleClickEdit = (id: string) => {
    navigate(`/info/edit/${id}`);
  };

  const defaultFilter: ContainsFilter = useRef({
    paths: ["Lead", "Categoria.Nome"],
    value: undefined,
    page: 1,
    pageSize: 25,
    sortFieldsSet: [{ Key: "Lead", Value: 0 }],
  }).current;

  const gridColumns = [
    {
      label: "Lead",
      dataIndex: ["lead"],
    },
    { label: "Categoria", dataIndex: ["categoriaNome"] },
    { label: "Foto de Capa", dataIndex: ["fotoCapa"] },
  ];

  useEffect(() => {
    return () => {
      dispatch(actions.info.clear());
    };
  }, []);

  return (
    <Suspense fallback={<Fallback />}>
      <CardboardPanel
        action={actions.info.getFiltered}
        actionRemove={actions.info.delete}
        pageTitle="Informações"
        listCount={informacoes.length ?? 0}
        loading={loading}
        totalCount={totalCount}
        placeholder="Filtrar Informações"
        type="card"
        getMoreButton={true}
        noMore={noMore}
        hideSearch={false}
        showDownload={false}
        getMoreLoading={getMoreLoading}
        defaultFilter={defaultFilter}
        columns={gridColumns}
        onDoubleClickEdit={onDoubleClickEdit}
        deletePermission={true}
        onClickAdd={onClickAdd}
        addPermission={true}
        data={informacoes.map((informacao) => ({
          id: informacao.id,
          title: informacao.lead,
          subTitle: null,
          titleHoverContent: undefined,
          fields: [
            {
              label: "Foto de Capa",
              value: informacao.fotoCapa ? (
                <Image
                  theme={theme}
                  src={`${informacao.fotoCapa}?v=${Date.now()}`}
                  alt="Foto da Informação"
                />
              ) : (
                "Sem foto de capa"
              ),
              showLabel: false,
            },
            {
              label: "Categoria",
              value: informacao.categoriaNome,
              showLabel: true,
            },
          ],
          showRemoveField: false,
        }))}
      />
    </Suspense>
  );
}
