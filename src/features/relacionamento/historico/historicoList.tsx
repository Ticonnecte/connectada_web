import { useRef, Suspense } from "react";
import { useAppSelector } from "../../../app/store/hooks";
import { actions } from "../../../app/store/rootReducer";
import { CardboardPanel } from "../../../components/boardPanel";
import Fallback from "../../../components/fallback/styled";
import {
  HistDialogoContainsFilter,
  HistoricoDialogoFullViewDto,
} from "../../../model/relacionamento/historico/historicoDialogoFullViewDto";
import { brazilianDateTimeFormat } from "../../../util/date";

export interface HistDialogoListProps {
  id: string;
  title: string;
  subTitle?: string;
}

export default function HistDialogoList(props: HistDialogoListProps) {
  const { id, title } = props;
  const historico = useAppSelector(
    (state) => state.histDialogo?.listByDialogo?.data
  );
  const totalCount = useAppSelector(
    (state) => state.histDialogo?.listByDialogo?.totalRows
  );
  const loading = useAppSelector(
    (state) => state.histDialogo?.listByDialogoLoading
  );

  const defaultFilter: HistDialogoContainsFilter = useRef({
    paths: ["DhTransicao", "Descricao", "StatusEnum"],
    value: undefined,
    page: 1,
    pageSize: 50,
    dialogoKey: id,
    sortFieldsSet: [{ Key: "DhTransicao", Value: 1 }],
  }).current;

  const gridColumns = [
    {
      label: "Data/Hora",
      dataIndex: ["dataHora"],
    },
    {
      label: "Status",
      dataIndex: ["statusEnumNome"],
    },
    {
      label: "Histórico",
      dataIndex: ["descricao"],
    },
  ];

  return (
    <Suspense fallback={<Fallback />}>
      {id && title && (
        <CardboardPanel<HistoricoDialogoFullViewDto, HistDialogoContainsFilter>
          action={actions.histDialogo.getListByDialogo}
          actionRemove={actions.histDialogo.delete}
          pageTitle={title}
          listCount={(historico ?? []).length ?? 0}
          loading={loading}
          totalCount={totalCount}
          placeholder="Filtrar Histórico"
          type="grid"
          getMoreButton={false}
          hideSearch={false}
          showDownload={false}
          defaultFilter={defaultFilter}
          columns={gridColumns}
          hidePagination={true}
          data={(historico ?? []).map((hist: HistoricoDialogoFullViewDto) => ({
            ...hist,
            dataHora: brazilianDateTimeFormat(hist.dhTransicao ?? "", false),
          }))}
          deletePermission={true}
        />
      )}
    </Suspense>
  );
}
