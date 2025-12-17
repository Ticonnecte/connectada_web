import { useNavigate } from "react-router-dom";
import { CardboardPanel } from "../../components/boardPanel";
import { useAppDispatch, useAppSelector } from "../../app/store/hooks";
import { NotificationBaseDto } from "../../model/notification/notificationBaseDto";
import { Suspense, useEffect, useRef, useState } from "react";
import { ContainsFilter } from "../../model/pi/search";
import Fallback from "../../components/fallback/styled";
import { actions } from "../../app/store/rootReducer";
import { SendHorizonal } from "lucide-react";
import { useTheme } from "@mui/material/styles";
import { NotificationUnicastDto } from "../../model/notification/notificationUnicastDto";
import { NotificationBroadcastDto } from "../../model/notification/notificationBroadcastDto";
import { toast, ToastContainer } from "react-toastify";
import { ApiError } from "../../services/app/types.ts/error";
import { CircularProgress } from "@mui/material";

export function NotificacaoList() {
  const theme = useTheme();
  const navigate = useNavigate();
  const notifications = useAppSelector((state) => state.notificacao.list) || [];
  const loading = useAppSelector((state) => state.notificacao.loading);
  const totalCount = useAppSelector((state) => state.notificacao.totalRows);
  const getMoreLoading = useAppSelector(
    (state) => state.notificacao.getMoreLoading
  );

  const [loadingItemId, setLoadingItemId] = useState<number | undefined>(
    undefined
  );

  const noMore = useAppSelector((state) => state.notificacao.noMore);
  const dispatch = useAppDispatch();

  const defaultFilter: ContainsFilter = useRef({
    paths: ["Title", "DestinoEnum", "PrioridadeEnum"],
    value: undefined,
    page: 1,
    pageSize: 25,
    sortFieldsSet: [{ Key: "title", Value: 0 }],
  }).current;

  //TODO Quando voltar a utilizar o horário de agendamento, utilize o método date.toLocaleString() ou DayJs com timezone para exibir o horário em BR e não UTC
  const columns = [
    { label: "Titulo", dataIndex: ["title"] },
    {
      label: "Prioridade",
      dataIndex: ["prioridadeEnumNome"],
      render: (value: any) => {
        const prioridade = value.prioridadeEnumNome;
        return prioridade || "N/A";
      },
    },
    { label: "Destino", dataIndex: ["destinoEnumNome"] },
    {
      label: "Enviado",
      dataIndex: ["statusEnumNome"],
      render: (value: any) => {
        const enviado = value.statusEnumNome;

        if (enviado === "Sent") {
          return (
            <div
              style={{
                marginLeft: 10,
                width: 20,
                height: 20,
                backgroundColor: "green",
                borderRadius: 50,
              }}
            />
          );
        } else {
          return (
            <div
              style={{
                marginLeft: 10,
                width: 20,
                height: 20,
                backgroundColor: "orange",
                borderRadius: 50,
              }}
            />
          );
        }
      },
    },
  ];

  function addNotification() {
    navigate("/notificacao/edit/0");
  }

  function onDoubleClick(id: number) {
    navigate(`/notificacao/edit/${id}`);
  }

  useEffect(() => {
    dispatch(actions.notificacao.getFiltered(defaultFilter));

    return () => {
      dispatch(actions.notificacao.clear());
    };
  }, []);

  function send(
    notification: NotificationBroadcastDto | NotificationUnicastDto
  ) {
    async function SendNotification() {
      try {
        setLoadingItemId(notification.id);

        const response = await dispatch(
          actions.notificacao.send({ params: { id: notification.id } })
        );

        if (!(response.payload instanceof ApiError)) {
          toast.success("Notificação foi enviada com sucesso!");
        }
      } catch (Error: any) {
        toast.error(Error.message || "Ocorreu um erro, tente novamente!");
      } finally {
        setLoadingItemId(undefined);
      }
    }

    const isLoading = loadingItemId === notification.id;

    return (
      <>
        {isLoading ? (
          <CircularProgress
            sx={{ color: theme.palette.primary.dark }}
            size={20}
          />
        ) : (
          <SendHorizonal
            style={{ cursor: "pointer" }}
            color={theme.palette.primary.dark}
            size={18}
            onClick={(e) => {
              e.stopPropagation();
              SendNotification();
            }}
          />
        )}
      </>
    );
  }

  const customAction = [send];

  return (
    <Suspense fallback={<Fallback />}>
      <CardboardPanel<NotificationBaseDto>
        customAction={customAction}
        onDoubleClickEdit={onDoubleClick}
        defaultFilter={defaultFilter}
        action={actions.notificacao.getFiltered}
        actionRemove={actions.notificacao.delete}
        data={notifications}
        getMoreButton={true}
        columns={columns}
        placeholder="Filtrar notificações..."
        listCount={notifications.length}
        loading={loading}
        pageTitle="Notificações"
        totalCount={totalCount}
        noMore={noMore}
        type="grid"
        deletePermission={true}
        addPermission={true}
        onClickAdd={addNotification}
        getMoreLoading={getMoreLoading}
      />
      <ToastContainer position="top-center" autoClose={2000} />
    </Suspense>
  );
}
