import {
  Dialog,
  DialogTitle,
  DialogContent,
  Grid,
  Checkbox,
  FormControlLabel,
  MenuItem,
  Select,
} from "@mui/material";
import {
  //ButtonsContainer,
  FormField,
  IconContainer,
  Label,
  SelectIconButton,
  SubmitButton,
  AddMenuContainer,
  IconButton,
  Container,
  CloseButton,
  ButtonsContainerModal,
} from "../../styled";
import { useTheme } from "@mui/material/styles";
import { SecretariaMenuList } from "../../../../../model/organograma/secretaria/secretariaDto";
import { RotaInternaDto } from "../../../../../model/organograma/secretaria/getRotasInternasDto";
import { useState } from "react";
import { DynamicTable } from "../../../../../components/dynamicTable";
import { Plus } from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormInput as Input } from "../../../../../components/inputForm/inputForm";

interface Props {
  menuModalOpen: boolean;
  setMenuModalOpen: (value: boolean) => void;
  nomeSecretaria: string;
  setNomeSubMenu: (value: string) => void;
  nomeSubMenu: string;
  setIsMenuAtivo: (value: boolean) => void;
  isMenuAtivo: boolean;
  setMenuPath: (value: number) => void;
  menuPath: number;
  iconOptions: { name: string; Icon: (props: any) => React.ReactNode }[];
  setMenuSelectedIcon: (value: string | null) => void;
  menuSelectedIcon: string | null;
  setMenuIconModalOpen: (value: boolean) => void;
  menuIconModalOpen: boolean;
  handleMenuIconClick: (name: string) => void;
  setMenuTypePath: (value: number) => void;
  menuTypePath: number;
  setMenuPathList: (value: SecretariaMenuList[]) => void;
  menuPathList: SecretariaMenuList[];
  rotasInternas: RotaInternaDto[];
  menuPathLink: string;
  setMenuPathLink: (value: string) => void;
  // register: UseFormRegister<secretariaSubmenuType>;
  // control: Control<secretariaSubmenuType>;
  // errors: FieldErrors<secretariaSubmenuType>;
}

export function SubMenuForm({
  menuModalOpen,
  setMenuModalOpen,
  nomeSecretaria,
  isMenuAtivo,
  menuPath,
  nomeSubMenu,
  setIsMenuAtivo,
  setMenuPath,
  setNomeSubMenu,
  iconOptions,
  setMenuSelectedIcon,
  menuSelectedIcon,
  menuIconModalOpen,
  setMenuIconModalOpen,
  handleMenuIconClick,
  menuTypePath,
  setMenuTypePath,
  menuPathList,
  setMenuPathList,
  rotasInternas,
  menuPathLink,
  setMenuPathLink,
}: // control,
// errors,
// register,
Props) {
  const theme = useTheme();
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const SelectedIconComponent = iconOptions.find(
    (icon) => icon.name === menuSelectedIcon
  )?.Icon;

  const gridColumns = [
    {
      label: "Nome",
      dataIndex: ["titulo"],
    },
    {
      label: "Tipo",
      dataIndex: ["rotaTipoEnumNome"],
    },
    {
      label: "Rota",
      render: (_: any, record: any) => {
        if (record.rotaTipoEnum === 1) {
          const rotaInterna = rotasInternas.find(
            (r) => r.id === record.rotaInternaId
          );
          return rotaInterna?.nome ?? "—";
        } else {
          return record.path;
        }
      },
    },
  ];

  const secretariaSubmenuSchema = z.object({
    titulo: z.string().min(1, "O nome da secretaria é obrigatório"),
    // nomeSecretario: z.string().min(1, "O nome do secretário é obrigatório"),
  });

  type secretariaSubmenuType = z.infer<typeof secretariaSubmenuSchema>;

  const {} = useForm<secretariaSubmenuType>({
    resolver: zodResolver(secretariaSubmenuSchema),
    defaultValues: {
      titulo: "",
    },
  });

  function saveSubMenu(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); // Impede o comportamento padrão de submit
    e.stopPropagation(); // Impede que o evento suba para o form pai

    if (!menuSelectedIcon) {
      toast.error("O ícone é obrigatório");
      return;
    }
    const data: SecretariaMenuList = {
      iconeNome: menuSelectedIcon,
      isActive: isMenuAtivo,
      titulo: nomeSubMenu,
      ordemIdx: editIndex !== null ? editIndex + 1 : menuPathList.length + 1,
      secretariaNome: nomeSecretaria,
      rotaTipoEnum: menuTypePath,
      rotaTipoEnumNome: menuTypePath === 1 ? "Link Interno" : "Link Externo",
      ...(menuTypePath === 1
        ? { rotaInternaId: menuPath }
        : { path: menuPathLink }),
    };

    if (editIndex !== null) {
      const updatedList = [...menuPathList];
      updatedList[editIndex] = data;
      setMenuPathList(updatedList);
    } else {
      setMenuPathList([...menuPathList, data]);
    }

    handleCloseModal();
  }

  function handleCloseModal() {
    setMenuModalOpen(false);
    setEditIndex(null);
    setNomeSubMenu("");
    setMenuSelectedIcon(null);
    setMenuPath(0);
    setMenuTypePath(1);
    setMenuPathLink("");
    setIsMenuAtivo(true);
  }

  function handleEditSubMenu(index: number) {
    const item = menuPathList[index];
    setNomeSubMenu(item.titulo);
    setIsMenuAtivo(item.isActive);
    setMenuSelectedIcon(item.iconeNome);
    setMenuTypePath(item.rotaTipoEnum!);

    if (item.rotaTipoEnum === 1) {
      setMenuPath(item.rotaInternaId ?? 0);
      setMenuPathLink("");
    } else if (item.rotaTipoEnum === 2) {
      setMenuPathLink(item.path ?? "");
      setMenuPath(0);
    }

    setEditIndex(index);
    setMenuModalOpen(true);
  }

  function removeSubMenu(index: number) {
    const updatedList = menuPathList
      .filter((_, i) => i !== index)
      .map((item, idx) => ({ ...item, ordemIdx: idx + 1 }));
    setMenuPathList(updatedList);
  }

  return (
    <>
      <Container>
        <DynamicTable<SecretariaMenuList>
          columns={gridColumns}
          data={menuPathList}
          showDeleteIcon={true}
          showEditIcon={true}
          onEdit={(_, index) => handleEditSubMenu(index)}
          onRemove={(_, index) => removeSubMenu(index)}
        />

        <AddMenuContainer>
          <IconContainer
            theme={theme}
            type="button"
            onClick={() => {
              setMenuModalOpen(true);
            }}
          >
            <Plus
              style={{ backgroundColor: theme.palette.primary.dark }}
              color={theme.palette.primary.contrastText}
            />
          </IconContainer>
        </AddMenuContainer>
      </Container>

      {/* SESSÃO MODAL DE CRIAÇÃO DO SUBMENU */}
      <Dialog
        open={menuModalOpen}
        onClose={() => {
          handleCloseModal();
          setMenuModalOpen(false);
        }}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle style={{ textAlign: "center" }}>SubMenu</DialogTitle>
        <DialogContent>
          <form onSubmit={saveSubMenu}>
            <FormField style={{ marginTop: "6px" }}>
              <Input
                label="Nome do Submenu"
                value={nomeSubMenu}
                onChange={(e) => setNomeSubMenu(e.target.value)}
                required
              />
            </FormField>

            <FormField>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={isMenuAtivo}
                    onChange={(e) => setIsMenuAtivo(e.target.checked)}
                    sx={{
                      transform: "scale(1.2)",
                      color: theme.palette.primary.dark,
                      "&.Mui-checked": {
                        color: theme.palette.primary.main, // Hover customizado
                      },
                    }}
                  />
                }
                label="Ativo"
              />
            </FormField>

            <FormField>
              <Label>Selecione o tipo da Rota:</Label>
              <Select
                style={{ width: "100%" }}
                size="small"
                value={menuTypePath}
                onChange={(e) =>
                  setMenuTypePath(parseInt(e.target.value.toString()))
                }
                required
              >
                <MenuItem value={1}>Rota Interna</MenuItem>
                <MenuItem value={2}>Rota Externa</MenuItem>
              </Select>
              {menuTypePath === 1 ? (
                <>
                  <FormField style={{ marginTop: 20 }}>
                    <Label>Selecione a rota interna:</Label>
                    <Select
                      style={{ width: "100%" }}
                      size="small"
                      value={menuPath}
                      required
                      onChange={(e) => setMenuPath(Number(e.target.value))}
                    >
                      {rotasInternas.map((r) => (
                        <MenuItem key={r.id} value={r.id}>
                          {r.nome}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormField>
                </>
              ) : (
                <>
                  <FormField style={{ marginTop: 20 }}>
                    <Input
                      label="Link Externo"
                      value={menuPathLink}
                      onChange={(e) => setMenuPathLink(e.target.value)}
                      required
                    />
                  </FormField>
                </>
              )}
            </FormField>

            <FormField>
              <Label>Ícone</Label>

              {SelectedIconComponent && (
                <IconButton
                  theme={theme}
                  type="button"
                  style={{ marginBottom: 10 }}
                >
                  <SelectedIconComponent
                    color={theme.palette.primary.dark}
                    size={30}
                  />
                </IconButton>
              )}

              <FormField>
                <SelectIconButton
                  theme={theme}
                  type="button"
                  onClick={() => setMenuIconModalOpen(true)}
                >
                  Selecione ícone
                </SelectIconButton>
              </FormField>
            </FormField>
            <ButtonsContainerModal
              style={{ position: "relative", marginTop: 50 }}
            >
              <CloseButton
                theme={theme}
                type="button"
                style={{ height: 40 }}
                onClick={handleCloseModal}
              >
                Fechar
              </CloseButton>
              <SubmitButton theme={theme} type="submit" style={{ height: 40 }}>
                Salvar
              </SubmitButton>
            </ButtonsContainerModal>
          </form>
        </DialogContent>
      </Dialog>

      {/* SESSÃO MODAL DE SELEÇÃO DE ICONE DO MENU */}
      <Dialog
        open={menuIconModalOpen}
        onClose={() => {
          setMenuIconModalOpen(false);
        }}
        maxWidth="lg"
        fullWidth
      >
        <DialogTitle>Selecionar Ícone</DialogTitle>
        <DialogContent>
          <Grid container spacing={1}>
            {iconOptions.map(({ name, Icon }) => (
              <Grid item xs={1} key={name}>
                <IconButton
                  theme={theme}
                  onClick={() => handleMenuIconClick(name)}
                >
                  <Icon color={theme.palette.primary.dark} size={30} />
                </IconButton>
              </Grid>
            ))}
          </Grid>
        </DialogContent>
      </Dialog>

      <ToastContainer position="top-center" autoClose={2000} />
    </>
  );
}
