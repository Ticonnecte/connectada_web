import { useNavigate } from "react-router-dom";
import { CardboardPanel } from "../../../components/boardPanel";
import { useAppDispatch, useAppSelector } from "../../../app/store/hooks";
import { EnqueteDto } from "../../../model/comunicacao/enquete/enqueteDto";
import { Suspense, useEffect, useRef } from "react";
import { ContainsFilter } from "../../../model/pi/search";
import { actions } from "../../../app/store/rootReducer";
import { brazilianDateFormat } from "../../../util/date";
import Fallback from "../../../components/fallback/styled";

export function EnqueteList() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const enquetes = useAppSelector((state) => state.enquete.list) || [];
  const loading = useAppSelector((state) => state.enquete.loading);
  const totalCount = useAppSelector((state) => state.enquete.totalRows);
  const getMoreLoading = useAppSelector(
    (state) => state.enquete.getMoreLoading
  );
  const noMore = useAppSelector((state) => state.enquete.noMore);
  const columns = [
    { label: "Nome", dataIndex: ["nome"] },
    {
      label: "Data Inicio",
      dataIndex: ["vigenciaInicio"],
    },

    {
      label: "Data Final",
      dataIndex: ["vigenciaFinal"],
    },
  ];

  const defaultFilter: ContainsFilter = useRef({
    paths: ["Nome"],
    value: undefined,
    page: 1,
    pageSize: 25,
    sortFieldsSet: [{ Key: "Nome", Value: 0 }],
  }).current;

  const formattedEnquetes = enquetes.map((enquete) => ({
    ...enquete,
    vigenciaInicio: brazilianDateFormat(enquete.vigenciaInicio),
    vigenciaFinal: brazilianDateFormat(enquete.vigenciaFinal),
  }));

  function onDoubleclick(id: number) {
    navigate(`/comunicacao/enquete/edit/${id}`);
  }

  function addEnquete() {
    navigate("/comunicacao/enquete/edit/0");
  }

  useEffect(() => {
    return () => {
      dispatch(actions.enquete.clear());
    };
  }, []);

  return (
    <Suspense fallback={<Fallback />}>
      <CardboardPanel<EnqueteDto>
        onDoubleClickEdit={onDoubleclick}
        defaultFilter={defaultFilter}
        action={actions.enquete.getFiltered}
        actionRemove={actions.enquete.delete}
        data={formattedEnquetes}
        getMoreButton={true}
        columns={columns}
        showDownload={false}
        hideSearch={false}
        getMoreLoading={getMoreLoading}
        placeholder="Filtrar enquetes..."
        listCount={enquetes.length}
        loading={loading}
        pageTitle="Enquetes"
        totalCount={totalCount}
        type="grid"
        deletePermission={true}
        addPermission={true}
        onClickAdd={addEnquete}
        noMore={noMore}
      />
    </Suspense>
  );
}
