import { useRef, Suspense, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../app/store/hooks";
import { actions } from "../../app/store/rootReducer";
// import styled from "styled-components";
import { CardboardPanel } from "../../components/boardPanel";
import { ContainsFilter } from "../../model/pi/search";
import Fallback from "../../components/fallback/styled";
import { CVViewDto } from "../../model/emprego/CVViewDto ";

export default function CVList() {
  //const navigate = useNavigate();
  const cvs = useAppSelector((state) => state.cv.list);
  const totalCount = useAppSelector((state) => state.cv.totalRows);
  const getMoreLoading = useAppSelector((state) => state.cv.getMoreLoading);
  const noMore = useAppSelector((state) => state.cv.noMore);
  const loading = useAppSelector((state) => state.cv.loading);
  const dispatch = useAppDispatch();
  const defaultFilter: ContainsFilter = useRef({
    paths: ["Cidadao.NomeCompleto", "Funcao.Nome", "SetorMercado.Nome"],
    value: undefined,
    page: 1,
    pageSize: 25,
    sortFieldsSet: [{ Key: "Cidadao.NomeCompleto", Value: 0 }],
  }).current;

  const gridColumns = [
    {
      label: "Nome",
      dataIndex: ["nome"],
    },
    {
      label: "Função",
      dataIndex: ["funcao"],
    },
    {
      label: "Experiência",
      dataIndex: ["experiencia"],
    },
    {
      label: "Setor",
      dataIndex: ["setorMercado"],
    },
  ];

  useEffect(() => {
    return () => {
      dispatch(actions.cv.clear());
    };
  }, []);

  return (
    <Suspense fallback={<Fallback />}>
      <CardboardPanel<CVViewDto>
        action={actions.cv.getFiltered}
        actionRemove={actions.cv.delete}
        pageTitle="Currículos"
        listCount={(cvs ?? []).length ?? 0}
        loading={loading}
        totalCount={totalCount}
        placeholder="Filtrar CVs"
        type="grid"
        getMoreButton={true}
        noMore={noMore}
        hideSearch={false}
        showDownload={false}
        defaultFilter={defaultFilter}
        getMoreLoading={getMoreLoading}
        columns={gridColumns}
        data={cvs ?? []}
        //onDoubleClickEdit={onDoubleClickEdit}
        deletePermission={true}
        //onClickAdd={onClickAdd}
        //addPermission={true}
      />
    </Suspense>
  );
}
