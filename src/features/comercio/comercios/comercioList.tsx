import { Suspense, useEffect, useRef } from "react";
import Fallback from "../../../components/fallback/styled";
import { CardboardPanel } from "../../../components/boardPanel";
import { useAppDispatch, useAppSelector } from "../../../app/store/hooks";
import { actions } from "../../../app/store/rootReducer";
import { ComercioDto } from "../../../model/comercio/comercioDto";
import { ContainsFilter } from "../../../model/pi/search";

export function ComercioList() {
  const dispatch = useAppDispatch();

  // const comercios = useAppSelector((state) => state.comercio.listAll);
  // const loading = useAppSelector((state) => state.comercio.listAllLoading);

  const comercios = useAppSelector((state) => state.comercio.list);
  const loading = useAppSelector((state) => state.comercio.loading);
  const gridColumns = [
    { label: "Nome", dataIndex: ["nome"] },
    { label: "Tipo de Comércio", dataIndex: ["tipoComercioNome"] },
    {
      label: "Abre as",
      dataIndex: ["abreAs"],
    },
    {
      label: "Fecha as",
      dataIndex: ["fechaAs"],
    },
    {
      label: "WhatsApp",
      dataIndex: ["numeroWhatsAppMask"],
    },
  ];

  const defaultFilter: ContainsFilter = useRef({
    paths: ["Nome", "NumeroWhatsappMask", "TipoComercio.Nome"],
    value: undefined,
    page: 1,
    pageSize: 25,
    sortFieldsSet: [{ Key: "nome", Value: 0 }],
  }).current;

  useEffect(() => {
    return () => {
      dispatch(actions.comercio.clear());
    };
  }, []);

  return (
    <Suspense fallback={<Fallback />}>
      <CardboardPanel<ComercioDto>
        // onDoubleClickEdit={onDoubleclick}
        defaultFilter={defaultFilter}
        action={actions.comercio.getFiltered}
        actionRemove={actions.comercio.delete}
        data={comercios}
        getMoreButton={true}
        columns={gridColumns}
        placeholder="Filtrar comércios..."
        listCount={comercios.length}
        loading={loading}
        pageTitle="Comércios"
        totalCount={comercios.length}
        type="grid"
        deletePermission={true}
      />
    </Suspense>
  );
}
