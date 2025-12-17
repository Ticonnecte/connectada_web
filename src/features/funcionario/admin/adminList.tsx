import { useNavigate } from "react-router-dom";
import { CardboardPanel } from "../../../components/boardPanel";
import { actions } from "../../../app/store/rootReducer";

import { useAppDispatch, useAppSelector } from "../../../app/store/hooks";
import { useEffect, useRef, useState } from "react";
import { ContainsFilter, SearchResultDto } from "../../../model/pi/search";
import { UsuarioDto } from "../../../model/usuarios/usuarioDto";
import { applyCpfMask } from "../../../util/cpfMask";

export function AdminList() {
  const userPermission = useAppSelector(
    (state) =>
      state.auth.roles.findIndex((role) => role.text === "SA" || "ADMIN") > -1
  );

  const dispatch = useAppDispatch();
  const loading = useAppSelector((state) => state.admin.adminListLoading);
  const totalCount = useAppSelector((state) => state.admin.itemCount);
  const [administradores, setAdmins] = useState<SearchResultDto<UsuarioDto>>();

  const navigate = useNavigate();

  useEffect(() => {
    async function renderAdmin() {
      const response = await dispatch(
        actions.admin.getFilteredAdmin({ params: defaultFilter })
      ).unwrap();
      setAdmins(response);
    }

    renderAdmin();

    return () => {
      dispatch(actions.admin.clear());
    };
  }, []);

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

  const addAdmin = () => {
    navigate("/admin/edit/0");
  };

  const onDoubleClick = (id: number) => {
    navigate(`/admin/edit/${id}`);
  };

  return (
    <>
      <CardboardPanel<UsuarioDto>
        defaultFilter={defaultFilter}
        action={actions.admin.getFilteredAdmin}
        actionRemove={actions.admin.delete}
        data={administradores?.data ?? []}
        getMoreButton={false}
        loading={loading}
        totalCount={totalCount}
        columns={columns}
        placeholder="Filtrar administradores..."
        listCount={administradores?.data.length ?? 0}
        pageTitle="Administradores"
        type="grid"
        deletePermission={userPermission}
        addPermission={userPermission}
        onClickAdd={addAdmin}
        onDoubleClickEdit={onDoubleClick}
      />
    </>
  );
}
