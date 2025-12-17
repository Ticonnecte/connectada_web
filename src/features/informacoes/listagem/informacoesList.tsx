import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { CardboardPanel } from "../../../components/boardPanel";
import { ContainsFilter } from "../../../model/pi/search";

export function SaibaMaisList() {
  const navigate = useNavigate();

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
    { label: "Texto", dataIndex: ["texto"] },
  ];

  const informacoes = [
    { titulo: "Saiba Mais 1", texto: " teste Saiba Mais 1" },
    { titulo: "Saiba Mais 2", texto: " teste Saiba Mais 2" },
    { titulo: "Saiba Mais 3", texto: " teste Saiba Mais 3" },
  ];

  const addSaibaMais = () => {
    navigate("/minhaCidade/saibaMais/edit/0");
  };

  return (
    <>
      <CardboardPanel
        //   onDoubleClickEdit={onDoubleClick}
        defaultFilter={defaultFilter}
        //    action={actions.wa.getFiltered}
        //    actionRemove={actions.wa.delete}
        data={informacoes ?? []}
        getMoreButton={false}
        loading={false}
        totalCount={informacoes.length}
        columns={columns}
        placeholder="Filtrar informações..."
        listCount={informacoes.length}
        pageTitle="Informações"
        type="grid"
        deletePermission={true}
        addPermission={true}
        onClickAdd={addSaibaMais}
        //   getMoreLoading={getMoreLoading}
        //   noMore={noMore}
      />
    </>
  );
}
