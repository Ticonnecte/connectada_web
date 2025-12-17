import { useNavigate } from "react-router-dom";
import { CardboardPanel } from "../../../components/boardPanel";
import { useAppDispatch, useAppSelector } from "../../../app/store/hooks";
import { PesquisaDto } from "../../../model/comunicacao/pesquisa/pesquisaDto";
import { actions } from "../../../app/store/rootReducer";
import { Suspense, useEffect, useRef } from "react";
import { ContainsFilter } from "../../../model/pi/search";
import { brazilianDateFormat } from "../../../util/date";
import Fallback from "../../../components/fallback/styled";

export function PesquisaList() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const pesquisas = useAppSelector((state) => state.pesquisa.list) || [];
  const loading = useAppSelector((state) => state.pesquisa.loading);
  const totalCount = useAppSelector((state) => state.pesquisa.totalRows);
  const getMoreLoading = useAppSelector(
    (state) => state.pesquisa.getMoreLoading
  );
  const noMore = useAppSelector((state) => state.pesquisa.noMore);

  const columns = [
    { label: "Nome:", dataIndex: ["nome"] },
    { label: "Data Início:", dataIndex: ["vigenciaInicio"] },
    { label: "Data Final:", dataIndex: ["vigenciaFinal"] },
  ];

  const formattedPesquisas = pesquisas.map((pesquisa) => ({
    ...pesquisa,
    vigenciaInicio: brazilianDateFormat(pesquisa.vigenciaInicio),
    vigenciaFinal: brazilianDateFormat(pesquisa.vigenciaFinal),
  }));

  const defaultFilter: ContainsFilter = useRef({
    paths: ["Nome"],
    value: undefined,
    page: 1,
    pageSize: 25,
    sortFieldsSet: [{ Key: "nome", Value: 0 }],
  }).current;

  function addPesquisa() {
    navigate(`/comunicacao/pesquisa/edit/0`);
  }
  function onDoubleClick(id: number) {
    navigate(`/comunicacao/pesquisa/edit/${id}`);
  }

  useEffect(() => {
    return () => {
      dispatch(actions.pesquisa.clear());
    };
  }, []);

  return (
    <Suspense fallback={<Fallback />}>
      <CardboardPanel<PesquisaDto>
        onDoubleClickEdit={onDoubleClick}
        defaultFilter={defaultFilter}
        action={actions.pesquisa.getFiltered}
        actionRemove={actions.pesquisa.delete}
        data={formattedPesquisas}
        getMoreButton={true}
        columns={columns}
        placeholder="Filtrar pesquisas..."
        listCount={pesquisas.length}
        loading={loading}
        pageTitle="Pesquisas"
        totalCount={totalCount}
        type="grid"
        deletePermission={true}
        addPermission={true}
        onClickAdd={addPesquisa}
        getMoreLoading={getMoreLoading}
        noMore={noMore}
      />
    </Suspense>
  );
}
