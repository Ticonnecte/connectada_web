import { ComponentType, Suspense, useEffect, useRef } from "react";
import { DialogoPreConfigDto } from "../../../model/relacionamento/dialogo/dialogoPreConfigDto";
import { useAppDispatch, useAppSelector } from "../../../app/store/hooks";
import { actions } from "../../../app/store/rootReducer";
import { CardboardPanel } from "../../../components/boardPanel";
import Fallback from "../../../components/fallback/styled";

import { useNavigate } from "react-router-dom";
import { ContainsFilter } from "../../../model/pi/search";
import * as LucideIcons from "lucide-react";
import { useTheme } from "@mui/material";

export function PreConfigList() {
  const navigate = useNavigate();
  // const [preConfigs, setPreConfigs] = useState<DialogoPreConfigDto[]>([]);
  // const preConfigs = useAppSelector((state) => state.dialogoPreConfig.listAll);
  const preConfigs = useAppSelector((state) => state.dialogoPreConfig.list);
  const dispatch = useAppDispatch();
  const loading = useAppSelector((state) => state.dialogoPreConfig.loading);

  const theme = useTheme();

  const defaultFilter: ContainsFilter = useRef({
    paths: ["Nome", "AssuntoDialogoEnum"],
    value: undefined,
    page: 1,
    pageSize: 25,
    sortFieldsSet: [{ Key: "nome", Value: 0 }],
  }).current;

  const secretariaFilter: ContainsFilter = useRef({
    paths: ["Nome", "Sobrenome", "CPF", "Email"],
    value: undefined,
    page: 1,
    pageSize: 25,
    sortFieldsSet: [{ Key: "nome", Value: 0 }],
  }).current;

  const gridColumns = [
    {
      label: "Nome",
      dataIndex: ["nome"],
    },
    {
      label: "Tipo",
      dataIndex: ["assuntoDialogoEnumNome"],
    },
    {
      label: "Ícone",
      dataIndex: ["iconeNome"],
      render: (value: any) => {
        const iconName = value.iconeNome;
        return loadLucideIcon(iconName) || "Ícone não encontrado";
      },
    },
  ];

  const loadLucideIcon = (iconName: string) => {
    if (!iconName) return null;

    const Icon = LucideIcons[
      iconName as keyof typeof LucideIcons
    ] as ComponentType<{ size?: number; color?: string }>;

    if (!Icon) return "Ícone não encontrado";

    return <Icon size={30} color={theme.palette.primary.dark} />;
  };

  function onDoubleclick(id: number) {
    navigate(`/dialogo/preconfig/${id}`);
  }

  //UseEffect para renderizar as PreConfigs
  useEffect(() => {
    // async function renderPreConfigs() {
    //   await dispatch(actions.dialogoPreConfig.getAll({}));
    // }

    async function renderAdmin() {
      await dispatch(actions.secretaria.getFiltered(secretariaFilter)).unwrap();
    }

    renderAdmin();

    // renderPreConfigs();

    return () => {
      dispatch(actions.dialogoPreConfig.clear());
    };
  }, []);

  const ClickAdd = () => {
    navigate("/dialogo/preconfig/0");
  };

  return (
    <Suspense fallback={<Fallback />}>
      <CardboardPanel<DialogoPreConfigDto>
        onDoubleClickEdit={onDoubleclick}
        defaultFilter={defaultFilter}
        action={actions.dialogoPreConfig.getFiltered}
        actionRemove={actions.dialogoPreConfig.delete}
        data={preConfigs}
        getMoreButton={true}
        columns={gridColumns}
        placeholder="Filtrar pré-configs dos dialogos..."
        listCount={preConfigs.length}
        loading={loading}
        pageTitle="Pré-config"
        totalCount={preConfigs.length}
        type="grid"
        deletePermission={true}
        addPermission={true}
        onClickAdd={ClickAdd}
      />
    </Suspense>
  );
}
