import { useRef, Suspense, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../app/store/hooks";
import { actions } from "../../app/store/rootReducer";
// import styled from "styled-components";
import { CardboardPanel } from "../../components/boardPanel";
import { ContainsFilter } from "../../model/pi/search";
import Fallback from "../../components/fallback/styled";
import { OfertaVagaBaseDto } from "../../model/emprego/ofertaVagaBaseDto";
import { formatDecimal } from "../../util/functions";

// const StatusMessage = styled.div<{ $error?: boolean }>`
//   margin-top: 15px;
//   padding: 10px;
//   border-radius: 4px;
//   background: ${({ $error }) => $error ? '#ffebee' : '#e8f5e9'};
//   color: ${({ $error }) => $error ? '#c62828' : '#2e7d32'};
//   display: flex;
//   align-items: center;
//   gap: 8px;
// `;

export default function VagaList() {
  //const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const vagas = useAppSelector((state) => state.vaga.list);
  const totalCount = useAppSelector((state) => state.vaga.totalRows);
  const getMoreLoading = useAppSelector((state) => state.vaga.getMoreLoading);
  const noMore = useAppSelector((state) => state.vaga.noMore);
  const loading = useAppSelector((state) => state.vaga.loading);

  const defaultFilter: ContainsFilter = useRef({
    paths: [
      "NomeEmpresa",
      "ExperienciaMin",
      "Funcao.Nome",
      "StatusEnum",
      "FaixaSalarial.ValorMin",
      "FaixaSalarial.ValorMax",
    ],
    value: undefined,
    page: 1,
    pageSize: 25,
    sortFieldsSet: [{ Key: "NomeEmpresa", Value: 0 }],
  }).current;

  const gridColumns = [
    {
      label: "Empresa",
      dataIndex: ["nomeEmpresa"],
    },
    {
      label: "Função",
      dataIndex: ["funcao"],
    },
    {
      label: "Faixa Salarial",
      dataIndex: ["faixaSalarial"],
    },
    {
      label: "Status",
      dataIndex: ["statusEnumNome"],
    },
  ];

  useEffect(() => {
    return () => {
      dispatch(actions.vaga.clear());
    };
  }, []);

  return (
    <Suspense fallback={<Fallback />}>
      <CardboardPanel<OfertaVagaBaseDto>
        action={actions.vaga.getFiltered}
        actionRemove={actions.vaga.delete}
        pageTitle="Vagas"
        listCount={(vagas ?? []).length ?? 0}
        loading={loading}
        totalCount={totalCount}
        placeholder="Filtrar Vagas"
        type="grid"
        getMoreButton={true}
        noMore={noMore}
        hideSearch={false}
        showDownload={false}
        defaultFilter={defaultFilter}
        getMoreLoading={getMoreLoading}
        columns={gridColumns}
        data={
          (vagas ?? []).map((vaga: OfertaVagaBaseDto) => ({
            ...vaga,
            faixaSalarial: `${formatDecimal(
              vaga?.faixaSalarialValorMin ?? 0,
              2
            )} a ${formatDecimal(vaga?.faixaSalarialValorMax ?? 0, 2)}`,
          })) ?? []
        }
        //onDoubleClickEdit={onDoubleClickEdit}
        deletePermission={true}
        //onClickAdd={onClickAdd}
        addPermission={true}
      />
    </Suspense>
  );
}
