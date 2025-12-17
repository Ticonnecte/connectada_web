import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../app/store/hooks";
import { actions } from "../../../app/store/rootReducer";
import { CardboardPanel } from "../../../components/boardPanel";
import { ContainsFilter } from "../../../model/pi/search";
import { Image, Description } from "./styled";
import { LocationOn, History, Add } from "@mui/icons-material";
import { DialogoViewDto } from "../../../model/relacionamento/dialogo/dialogoViewDto";
import { brazilianDateTimeFormat } from "../../../util/date";
import Fallback from "../../../components/fallback/styled";
import Modal from "../../../components/modalForm";
import { Tooltip } from "antd";

export function DialogoList() {
  const dispatch = useAppDispatch();
  // const navigate = useNavigate();
  const dialogos =
    useAppSelector((state) => state.dialogo?.listPlus?.data) || [];
  const totalCount = useAppSelector(
    (state) => state.dialogo.listPlus?.totalCount
  );
  const loading = useAppSelector((state) => state.dialogo?.listPlusLoading);
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [openFormModal, setOpenFormModal] = useState<boolean>(false);
  const [openMapModal, setOpenMapModal] = useState<boolean>(false);
  const [id, setId] = useState<string | undefined>(undefined);
  const [item, setItem] = useState<DialogoViewDto | undefined>(undefined);
  const [lat, setLat] = useState<number | undefined>(undefined);
  const [lng, setLng] = useState<number | undefined>(undefined);
  const [titulo, setTitulo] = useState<string | undefined>(undefined);
  // const [subTitulo, setSubTitulo] = useState<string | undefined>(undefined);

  const defaultFilter: ContainsFilter = useRef({
    paths: [
      "Titulo",
      "Descricao",
      "AssuntoDialogoEnum",
      "Secretaria.Nome",
      "DhCriacaoStr",
      "Endereco.Rua",
      "Endereco.Numero",
      "Endereco.Bairro",
      "Endereco.Cidade.Nome",
      "Endereco.Cidade.Estado.Sigla",
      "Endereco.Cep",
    ],
    value: undefined,
    page: 1,
    pageSize: 10,
    sortFieldsSet: [{ Key: "DhCriacao", Value: 0 }],
  }).current;

  const LazyModalBody = lazy(() => import("../historico/historicoList"));
  const LazyAddHistModalBody = lazy(() => import("../historico/historicoForm"));
  const LazyMapModalBody = lazy(() => import("./dialogoMap"));

  const ModalBodyWrapper = ({
    id,
    title,
  }: {
    id: string | undefined;
    title: string;
  }) => (
    <Suspense fallback={<Fallback />}>
      <LazyModalBody id={id ?? "0"} title={title} />
    </Suspense>
  );

  const MapModalBodyWrapper = ({ lat, lng }: { lng: number; lat: number }) => (
    <Suspense fallback={<Fallback />}>
      <LazyMapModalBody lat={lat} lng={lng} />
    </Suspense>
  );

  const HistFormModalBodyWrapper = ({
    item,
  }: {
    item: DialogoViewDto;
    setModal: (value: boolean) => void;
  }) => (
    <Suspense fallback={<Fallback />}>
      <LazyAddHistModalBody dialogoObj={item} setModal={setOpenFormModal} />
    </Suspense>
  );

  const handleOpenHistClick = (
    id: string | undefined,
    item: DialogoViewDto
  ) => {
    setId(id);
    setTitulo(
      `${item.assuntoDialogoEnumNome}: ${
        item.titulo
      }, em ${brazilianDateTimeFormat(item.dhCriacao)}`
    );
    setOpenModal(true);
  };

  const handleOpenFormClick = (item: DialogoViewDto) => {
    setItem(item);
    setOpenFormModal(true);
  };

  const handleOpenMapClick = (item: DialogoViewDto) => {
    setLat(item.endereco.coordenadas.lat);
    setLng(item.endereco.coordenadas.lng);
    setOpenMapModal(true);
  };

  useEffect(() => {
    return () => {
      dispatch(actions.dialogo.clear());
    };
  }, []);

  return (
    <Suspense fallback={<Fallback />}>
      {titulo && (
        <Modal
          key={id}
          title="Histórico de diálogo"
          body={titulo && <ModalBodyWrapper id={id} title={titulo} />}
          open={openModal}
          onClose={() => setOpenModal(false)}
        />
      )}

      {id && (
        <Modal
          key={id}
          title="Adicionar Histórico de Diálogo"
          body={
            item && (
              <HistFormModalBodyWrapper
                item={item}
                setModal={setOpenFormModal}
              />
            )
          }
          open={openFormModal}
          onClose={() => setOpenFormModal(false)}
        />
      )}

      {lat && lng && (
        <Modal
          title="Localização"
          open={openMapModal}
          onClose={() => setOpenMapModal(false)}
          body={lng && lat && <MapModalBodyWrapper lat={lat} lng={lng} />}
        />
      )}

      <CardboardPanel<DialogoViewDto>
        action={actions.dialogo.getFilteredPlus}
        actionRemove={actions.dialogo.delete}
        pageTitle="Diálogos"
        listCount={dialogos.length}
        loading={loading}
        totalCount={totalCount}
        placeholder="Filtrar Diálogos"
        type="card"
        getMoreButton={true}
        hideSearch={false}
        showDownload={false}
        defaultFilter={defaultFilter}
        data={dialogos.map((dialogo: DialogoViewDto) => ({
          id: dialogo.key,
          title: dialogo.titulo,
          subTitle: dialogo.assuntoDialogoEnumNome,
          titleHoverContent: undefined,
          fields: [
            {
              label: "Foto",
              value: dialogo.imagemUrl ? (
                <Image
                  src={dialogo.imagemUrl}
                  alt={`Foto do diálogo ${dialogo.assuntoDialogoEnumNome}`}
                />
              ) : (
                "Sem foto"
              ),
              showLabel: false,
            },
            {
              label: "Criação/Descrição",
              value: (
                <Description>
                  <strong>
                    {brazilianDateTimeFormat(dialogo.dhCriacao, false)}
                  </strong>
                  <strong>{dialogo.secretariaNome}</strong>
                  {dialogo.descricao}
                </Description>
              ),
              showLabel: false,
            },
            {
              label: "Localização",
              value: (
                <>
                  {dialogo.endereco && (
                    <Tooltip
                      title={`${dialogo.endereco.enderecoCompleto} (clique para abrir o mapa)`}
                    >
                      <LocationOn
                        onClick={() => handleOpenMapClick(dialogo)}
                        sx={{
                          cursor: "pointer",
                          marginLeft: "5px",
                          marginRight: "7.5px",
                        }}
                      />
                    </Tooltip>
                  )}
                  <Tooltip title="Visualizar histórico...">
                    <History
                      onClick={() => handleOpenHistClick(dialogo.key, dialogo)}
                      sx={{
                        cursor: "pointer",
                        marginLeft: "7.5px",
                        marginRight: "7.5px",
                      }}
                    />
                  </Tooltip>
                  <Tooltip title="Adicionar novo histórico...">
                    <Add
                      onClick={() => handleOpenFormClick(dialogo)}
                      sx={{
                        cursor: "pointer",
                        marginLeft: "7.5px",
                        marginRight: "5px",
                      }}
                    />
                  </Tooltip>
                </>
              ),
              showLabel: false,
            },
          ],
          showRemoveField: true,
        }))}
        deletePermission={true}
      />
    </Suspense>
  );
}
