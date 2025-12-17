import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { CardboardPanel } from "../../../components/boardPanel";
import { ContainsFilter } from "../../../model/pi/search";
import { useAppDispatch, useAppSelector } from "../../../app/store/hooks";
import { actions } from "../../../app/store/rootReducer";
import { brazilianDateFormat } from "../../../util/date";

export function AgendaCulturalList() {
  const navigate = useNavigate();
  const agendas = useAppSelector((state) => state.agendaCultural.list);
  const loading = useAppSelector((state) => state.agendaCultural.loading);
  const dispatch = useAppDispatch();
  const defaultFilter: ContainsFilter = useRef({
    paths: ["Titulo"],
    value: undefined,
    page: 1,
    pageSize: 25,
    sortFieldsSet: [{ Key: "titulo", Value: 0 }],
  }).current;

  const columns = [
    {
      label: "Titulo",
      dataIndex: ["titulo"],
    },
    {
      label: "Data Início",
      dataIndex: ["dhEventoInicio"],
    },
    {
      label: "Data Final",
      dataIndex: ["dhEventoFinal"],
    },
  ];

  const formattedAgenda = agendas.map((agenda) => ({
    ...agenda,
    dhEventoInicio: brazilianDateFormat(agenda.dhEventoInicio),
    dhEventoFinal: brazilianDateFormat(agenda.dhEventoFinal),
  }));

  const addAgenda = () => {
    navigate("/comunicacao/agenda/edit/0");
  };

  const onDoubleClick = (id: string) => {
    navigate(`/comunicacao/agenda/edit/${id}`);
  };

  useEffect(() => {
    return () => {
      dispatch(actions.agendaCultural.clear());
    };
  }, []);

  return (
    <>
      <CardboardPanel
        onDoubleClickEdit={onDoubleClick}
        defaultFilter={defaultFilter}
        action={actions.agendaCultural.getFiltered}
        actionRemove={actions.agendaCultural.delete}
        data={formattedAgenda ?? []}
        getMoreButton={false}
        loading={loading}
        totalCount={agendas.length}
        columns={columns}
        placeholder="Filtrar agendas culturais..."
        listCount={agendas.length}
        pageTitle="Agendas Culturais"
        type="grid"
        deletePermission={true}
        addPermission={true}
        onClickAdd={addAgenda}
        //   getMoreLoading={getMoreLoading}
        //   noMore={noMore}
      />
    </>
  );
}
