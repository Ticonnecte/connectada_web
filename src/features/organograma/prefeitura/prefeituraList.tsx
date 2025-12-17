import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../../app/store/hooks";
import { actions } from "../../../app/store/rootReducer";
import { CardboardPanel } from "../../../components/boardPanel";

import { useEffect, useRef } from "react";
import { ContainsFilter } from "../../../model/pi/search";
import { PrefeituraViewDto } from "../../../model/organograma/prefeitura/prefeituraViewDto";

export function PrefeituraList() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const prefeituras = useAppSelector((state) => state.wa.list);
  const loading = useAppSelector((state) => state.wa.loading);
  const totalCount = useAppSelector((state) => state.wa.itemCount);

  const defaultFilter: ContainsFilter = useRef({
    paths: ["Nome"],
    value: undefined,
    page: 1,
    pageSize: 25,
    sortFieldsSet: [{ Key: "nome", Value: 0 }],
  }).current;

  const columns = [
    {
      label: "Nome",
      dataIndex: ["nome"],
    },
    { label: "Domínio", dataIndex: ["dominio"] },
  ];

  const addPrefeitura = () => {
    navigate("/organograma/prefeitura/edit/new");
  };

  const goToPrefeitura = (id: string) => {
    navigate(`/organograma/prefeitura/edit/${id}`);
  };

  useEffect(() => {
    return () => {
      dispatch(actions.wa.clear());
    };
  }, []);

  return (
    <>
      <CardboardPanel<PrefeituraViewDto>
        defaultFilter={defaultFilter}
        action={actions.wa.getFiltered}
        actionRemove={actions.wa.delete}
        data={prefeituras ?? []}
        getMoreButton={false}
        loading={loading}
        totalCount={totalCount}
        columns={columns}
        placeholder="Filtrar prefeituras..."
        listCount={prefeituras.length}
        pageTitle="Prefeituras"
        type="grid"
        deletePermission={true}
        addPermission={true}
        onClickAdd={addPrefeitura}
        onDoubleClickEdit={goToPrefeitura}
      />
    </>
  );
}
