import { useRef } from "react";
// import { useNavigate } from "react-router-dom";
import { CardboardPanel } from "../../../components/boardPanel";
import { ContainsFilter } from "../../../model/pi/search";

export function InformacoesList() {
  // const navigate = useNavigate();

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
  ];

  const informacoes = [
    { titulo: "Categoria de Informações 1" },
    { titulo: "Categoria de Informações 2" },
    { titulo: "Categoria de Informações 3" },
  ];

  // const addCategoria = () => {
  //   navigate("/minhaCidade/informacoes/edit/0");
  // };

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
        placeholder="Filtrar categorias de informações..."
        listCount={informacoes.length}
        pageTitle="Categorias de Informações"
        type="grid"
        deletePermission={true}
        // addPermission={true}
        // onClickAdd={addInformacao}
        //   getMoreLoading={getMoreLoading}
        //   noMore={noMore}
      />
    </>
  );
}
