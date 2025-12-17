import { useNavigate } from "react-router-dom";
import { CardboardPanel } from "../../../components/boardPanel";
import { actions } from "../../../app/store/rootReducer";
import { FuncionarioDto } from "../../../model/funcionario/funcionarioDto";
import { useAppDispatch, useAppSelector } from "../../../app/store/hooks";
import { useEffect, useRef } from "react";
import { ContainsFilter } from "../../../model/pi/search";
import { applyCpfMask } from "../../../util/cpfMask";

export function FuncionarioList() {
  const funcionarios = useAppSelector((state) => state.funcionario.list);
  const loading = useAppSelector((state) => state.funcionario.loading);
  const totalCount = useAppSelector((state) => state.funcionario.itemCount);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector((state) => state.auth);
  const roleText = user?.roles?.[0]?.text;
  const defaultFilter: ContainsFilter = useRef({
    paths: ["Nome", "Sobrenome", "CPF", "AspNetUsers.Email"],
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
      label: "Sobrenome",
      dataIndex: ["sobrenome"],
    },
    { label: "Email", dataIndex: ["email"] },
    {
      label: "CPF",
      dataIndex: ["cpf"],
      render: (value: any) => applyCpfMask(value.cpf),
    },
  ];

  const addFuncionario = () => {
    navigate("/funcionario/edit/0");
  };

  const onDoubleClick = (id: number) => {
    if (roleText == "ADMIN" || roleText == "SA")
      navigate(`/funcionario/edit/${id}`);
  };

  useEffect(() => {
    return () => {
      dispatch(actions.funcionario.clear());
    };
  }, []);

  return (
    <>
      <CardboardPanel<FuncionarioDto>
        defaultFilter={defaultFilter}
        action={actions.funcionario.getFiltered}
        actionRemove={actions.funcionario.delete}
        data={funcionarios ?? []}
        getMoreButton={false}
        loading={loading}
        totalCount={totalCount}
        columns={columns}
        placeholder="Filtrar funcionários..."
        listCount={funcionarios.length}
        pageTitle="Funcionários"
        type="grid"
        deletePermission={roleText == "ADMIN" || roleText == "SA"}
        addPermission={roleText == "ADMIN" || roleText == "SA"}
        onClickAdd={addFuncionario}
        onDoubleClickEdit={onDoubleClick}
      />
    </>
  );
}
