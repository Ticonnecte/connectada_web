import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../app/store/hooks";
import { actions } from "../../app/store/rootReducer";
import { useEffect, useRef } from "react";
import { CardboardPanel } from "../../components/boardPanel";
import { ContainsFilter } from "../../model/pi/search";
import { UbsDto } from "../../model/ubs/ubsDto";

export function UbsList() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const ubs = useAppSelector((state) => state.ubs.list);
  const loading = useAppSelector((state) => state.ubs.loading);

  const defaultFilter: ContainsFilter = useRef({
    paths: [
      "Nome",
      "Endereco.Complemento",
      "Endereco.Numero",
      "Endereco.Cep",
      "Endereco.Rua",
    ],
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
    {
      label: "Endereço",
      dataIndex: ["enderecoCompleto"],
    },
    {
      label: "Inicio das Atividades",
      dataIndex: ["horarioFuncionamentoInicio"],
    },
    {
      label: "Fim das Atividades",
      dataIndex: ["horarioFuncionamentoFinal"],
    },
  ];

  const addUbs = () => {
    navigate("/ubs/edit/0");
  };

  const onDoubleClick = (id: string) => {
    navigate(`/ubs/edit/${id}`);
  };

  useEffect(() => {
    return () => {
      dispatch(actions.ubs.clear());
    };
  }, []);

  return (
    <>
      <CardboardPanel<UbsDto>
        onDoubleClickEdit={onDoubleClick}
        defaultFilter={defaultFilter}
        action={actions.ubs.getFiltered}
        actionRemove={actions.ubs.delete}
        data={ubs ?? []}
        getMoreButton={false}
        loading={loading}
        totalCount={ubs.length}
        columns={columns}
        placeholder="Filtrar Ubs..."
        listCount={ubs.length}
        pageTitle="Unidades Básicas de Saúde"
        type="grid"
        deletePermission={true}
        addPermission={true}
        onClickAdd={addUbs}
        //   getMoreLoading={getMoreLoading}
        //   noMore={noMore}
      />
    </>
  );
}
