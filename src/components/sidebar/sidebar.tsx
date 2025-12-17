import React, { useState } from "react";
import styled from "styled-components";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
  useTheme,
  Box,
} from "@mui/material";
import {
  Home as House,
  ChevronDown,
  ChevronUp,
  Settings,
  Captions,
  Newspaper,
  Workflow,
  Megaphone,
  Bell,
  NotepadText,
  ShoppingBasket,
  UserRound,
  Info,
  Hospital,
} from "lucide-react";
import { Work } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "../../app/store/hooks";

// Definindo a interface para as props do StyledDrawer
interface StyledDrawerProps {
  $collapsed?: boolean;
}

// Styled Component para o Drawer com tipagem correta
// const StyledDrawer = styled(Drawer)<StyledDrawerProps>`
//   & .MuiDrawer-paper {
//     position: fixed;
//     height: calc(100vh - ${({ theme }) => theme.appBarHeight || "64px"});
//     top: ${({ theme }) => theme.appBarHeight || "64px"};
//     width: ${({ $collapsed }) => ($collapsed ? "80px" : "280px")};
//     background-color: ${({ theme }) => theme.palette.primary.dark};
//     /* color: ${({ theme }) => theme.palette.grey[50]}; */
//     color: #e7e6e6;
//     display: flex;
//     flex-direction: column;
//     justify-content: space-between;
//     transition: width 0.3s ease;
//     overflow-x: hidden;
//   }
// `;

const StyledDrawer = styled(Drawer)<StyledDrawerProps>`
  & .MuiDrawer-paper {
    position: fixed;
    height: calc(100vh - ${({ theme }) => theme.appBarHeight || "64px"});
    top: ${({ theme }) => theme.appBarHeight || "64px"};
    width: ${({ $collapsed }) => ($collapsed ? "80px" : "280px")};
    background-color: ${({ theme }) => theme.palette.primary.dark};
    color: #e7e6e6;
    display: flex;
    flex-direction: column;
    transition: width 0.3s ease;
    overflow: hidden;
  }
`;

const MenuItemText = styled(ListItemText)`
  & .MuiTypography-root {
    color: ${({ theme }) => theme.appMenuDrawerFont};
    white-space: nowrap;
  }
`;

const StyledListItemButton = styled(ListItemButton)`
  &:hover {
    background-color: ${({ theme }) => theme.palette.primary.main} !important;
  }
  &.Mui-selected {
    background-color: ${({ theme }) => theme.palette.primary.main} !important;
  }
`;

// Novo componente para o ícone com a cor herdada
const StyledListItemIcon = styled(ListItemIcon)`
  color: inherit;
  min-width: 40px;

  & svg {
    color: inherit;
  }
`;

interface SidebarProps {
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed }) => {
  const theme = useTheme();

  //const [openUser, setOpenUser] = useState(false);
  const [openNoticia, setOpenNoticia] = useState(false);
  const [openBanner, setOpenBanner] = useState(false);
  const [openEmpregos, setOpenEmpregos] = useState(false);
  const [openOrgano, setOpenOrgano] = useState(false);
  const [openRelac, setOpenRelac] = useState(false);
  const [openNotifi, setOpenNotifi] = useState(false);
  const [openComunica, setOpenComunica] = useState(false);
  const [openComercio, setOpenComercio] = useState(false);
  const [openInfo, setOpenInfo] = useState(false);
  const [openFuncionario, setOpenFuncionario] = useState(false);
  // const [openAdmin, setOpenAdmin] = useState(false);
  const [openUbs, setOpenUbs] = useState(false);
  const navigate = useNavigate();

  const handleClickOrgano = () => setOpenOrgano(!openOrgano);
  const handleClickComercio = () => setOpenComercio(!openComercio);
  const handleClickNoticia = () => setOpenNoticia(!openNoticia);
  const handleClickBanner = () => setOpenBanner(!openBanner);
  const handleClickEmpregos = () => setOpenEmpregos(!openEmpregos);
  const handleClickNotificacao = () => setOpenNotifi(!openNotifi);
  const handleClickComunicacao = () => setOpenComunica(!openComunica);
  const handleClickInfo = () => setOpenInfo(!openInfo);
  const handleClickFuncionario = () => setOpenFuncionario(!openFuncionario);
  // const handleClickAdmin = () => setOpenAdmin(!openAdmin);
  const handleClickUbs = () => setOpenUbs(!openUbs);

  const userRole = useAppSelector((state) => state.auth.roles[0].text);

  return (
    <StyledDrawer theme={theme} variant="permanent" $collapsed={collapsed}>
      <Box sx={{ flex: 1, overflowY: "auto" }}>
        <List>
          {/* Item Home */}
          <StyledListItemButton theme={theme} onClick={() => navigate("/")}>
            <StyledListItemIcon>
              <House size={24} />
            </StyledListItemIcon>
            {!collapsed && <MenuItemText primary="Home" />}
          </StyledListItemButton>

          {/* Usuários */}
          <StyledListItemButton theme={theme} onClick={handleClickFuncionario}>
            <StyledListItemIcon>
              <UserRound size={24} />
            </StyledListItemIcon>
            {!collapsed && (
              <>
                <MenuItemText id="usuario" primary="Usuários" />
                <StyledListItemIcon>
                  {openFuncionario ? (
                    <ChevronUp size={24} />
                  ) : (
                    <ChevronDown size={24} />
                  )}
                </StyledListItemIcon>
              </>
            )}
          </StyledListItemButton>

          <Collapse
            in={openFuncionario && !collapsed}
            timeout="auto"
            unmountOnExit
          >
            {userRole !== "FUNCIONARIO" && (
              <List component="div" disablePadding>
                <StyledListItemButton
                  theme={theme}
                  sx={{ pl: 4 }}
                  onClick={() => navigate("/admin")}
                >
                  <MenuItemText id="adminList" primary="Admins..." />
                </StyledListItemButton>
              </List>
            )}

            <List component="div" disablePadding>
              <StyledListItemButton
                theme={theme}
                sx={{ pl: 4 }}
                onClick={() => navigate("/funcionario")}
              >
                <MenuItemText id="funcionarioList" primary="Funcionários..." />
              </StyledListItemButton>
            </List>
          </Collapse>

          {/* Organograma */}
          <StyledListItemButton theme={theme} onClick={handleClickOrgano}>
            <StyledListItemIcon>
              <Workflow size={24} />
            </StyledListItemIcon>
            {!collapsed && (
              <>
                <MenuItemText id="organograma" primary="Organograma" />
                <StyledListItemIcon>
                  {openOrgano ? (
                    <ChevronUp size={24} />
                  ) : (
                    <ChevronDown size={24} />
                  )}
                </StyledListItemIcon>
              </>
            )}
          </StyledListItemButton>

          <Collapse in={openOrgano && !collapsed} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              <StyledListItemButton
                theme={theme}
                sx={{ pl: 4 }}
                onClick={() => navigate("/organograma/secretaria")}
              >
                <MenuItemText id="secretarias" primary="Secretarias..." />
              </StyledListItemButton>
            </List>
          </Collapse>
          {userRole === "SA" && (
            <Collapse
              in={openOrgano && !collapsed}
              timeout="auto"
              unmountOnExit
            >
              <List component="div" disablePadding>
                <StyledListItemButton
                  theme={theme}
                  sx={{ pl: 4 }}
                  onClick={() => navigate("/organograma/prefeitura")}
                >
                  <MenuItemText id="prefeituras" primary="Prefeituras..." />
                </StyledListItemButton>
              </List>
            </Collapse>
          )}

          {/* Comércio */}
          <StyledListItemButton theme={theme} onClick={handleClickComercio}>
            <StyledListItemIcon>
              <ShoppingBasket size={24} />
            </StyledListItemIcon>
            {!collapsed && (
              <>
                <MenuItemText id="comercio" primary="Comércio" />
                <StyledListItemIcon>
                  {openComercio ? (
                    <ChevronUp size={24} />
                  ) : (
                    <ChevronDown size={24} />
                  )}
                </StyledListItemIcon>
              </>
            )}
          </StyledListItemButton>

          <Collapse
            in={openComercio && !collapsed}
            timeout="auto"
            unmountOnExit
          >
            <List component="div" disablePadding>
              <StyledListItemButton
                theme={theme}
                sx={{ pl: 4 }}
                onClick={() => navigate("/comercio")}
              >
                <MenuItemText id="comercioList" primary="Listar..." />
              </StyledListItemButton>
            </List>

            <List component="div" disablePadding>
              <StyledListItemButton
                theme={theme}
                sx={{ pl: 4 }}
                onClick={() => navigate("/tipoComercio")}
              >
                <MenuItemText id="tipoComercio" primary="Tipos..." />
              </StyledListItemButton>
            </List>
          </Collapse>

          {/* Notícias */}
          <StyledListItemButton theme={theme} onClick={handleClickNoticia}>
            <StyledListItemIcon>
              <Newspaper size={24} />
            </StyledListItemIcon>
            {!collapsed && (
              <>
                <MenuItemText id="noticias" primary="Notícias" />
                <StyledListItemIcon>
                  {openNoticia ? (
                    <ChevronUp size={24} />
                  ) : (
                    <ChevronDown size={24} />
                  )}
                </StyledListItemIcon>
              </>
            )}
          </StyledListItemButton>

          <Collapse in={openNoticia && !collapsed} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              <StyledListItemButton
                theme={theme}
                sx={{ pl: 4 }}
                onClick={() => navigate("/noticia")}
              >
                <MenuItemText id="noticiaList" primary="Listar..." />
              </StyledListItemButton>
              <StyledListItemButton
                theme={theme}
                sx={{ pl: 4 }}
                onClick={() => navigate("/noticia/categoria")}
              >
                <MenuItemText id="noticiaCategorias" primary="Categorias..." />
              </StyledListItemButton>
            </List>
          </Collapse>

          {/* Notificação */}
          <StyledListItemButton theme={theme} onClick={handleClickNotificacao}>
            <StyledListItemIcon>
              <Bell size={24} />
            </StyledListItemIcon>
            {!collapsed && (
              <>
                <MenuItemText id="notificacao" primary="Notificações" />
                <StyledListItemIcon>
                  {openNotifi ? (
                    <ChevronUp size={24} />
                  ) : (
                    <ChevronDown size={24} />
                  )}
                </StyledListItemIcon>
              </>
            )}
          </StyledListItemButton>

          <Collapse in={openNotifi && !collapsed} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              <StyledListItemButton
                theme={theme}
                sx={{ pl: 4 }}
                onClick={() => navigate("/notificacao")}
              >
                <MenuItemText id="notificacaoList" primary="Listar..." />
              </StyledListItemButton>
            </List>
          </Collapse>

          {/* Comunicação */}

          <StyledListItemButton theme={theme} onClick={handleClickComunicacao}>
            <StyledListItemIcon>
              <NotepadText fontSize="medium" />
            </StyledListItemIcon>
            {!collapsed && (
              <>
                <MenuItemText id="comunicacao" primary="Comunicação" />
                <StyledListItemIcon>
                  {openComunica ? (
                    <ChevronUp size={24} />
                  ) : (
                    <ChevronDown size={24} />
                  )}
                </StyledListItemIcon>
              </>
            )}
          </StyledListItemButton>

          <Collapse
            in={openComunica && !collapsed}
            timeout="auto"
            unmountOnExit
          >
            <List component="div" disablePadding>
              <StyledListItemButton
                theme={theme}
                sx={{ pl: 4 }}
                onClick={() => navigate("/comunicacao/agenda")}
              >
                <MenuItemText
                  id="agendaCultural"
                  primary="Agenda Cultural..."
                />
              </StyledListItemButton>
            </List>
          </Collapse>

          <Collapse
            in={openComunica && !collapsed}
            timeout="auto"
            unmountOnExit
          >
            <List component="div" disablePadding>
              <StyledListItemButton
                theme={theme}
                sx={{ pl: 4 }}
                onClick={() => navigate("/comunicacao/enquete")}
              >
                <MenuItemText id="enquete" primary="Enquetes..." />
              </StyledListItemButton>
            </List>
          </Collapse>
          <Collapse
            in={openComunica && !collapsed}
            timeout="auto"
            unmountOnExit
          >
            <List component="div" disablePadding>
              <StyledListItemButton
                theme={theme}
                sx={{ pl: 4 }}
                onClick={() => navigate("/comunicacao/pesquisa")}
              >
                <MenuItemText id="pesquisa" primary="Pesquisas..." />
              </StyledListItemButton>
            </List>
          </Collapse>

          {/* Informações */}
          <StyledListItemButton theme={theme} onClick={handleClickInfo}>
            <StyledListItemIcon>
              <Info size={24} />
            </StyledListItemIcon>
            {!collapsed && (
              <>
                <MenuItemText id="informacoes" primary="Informações" />
                <StyledListItemIcon>
                  {openInfo ? (
                    <ChevronUp size={24} />
                  ) : (
                    <ChevronDown size={24} />
                  )}
                </StyledListItemIcon>
              </>
            )}
          </StyledListItemButton>

          <Collapse in={openInfo && !collapsed} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              <StyledListItemButton
                theme={theme}
                sx={{ pl: 4 }}
                onClick={() => navigate("/info")}
              >
                <MenuItemText id="infoList" primary="Listar..." />
              </StyledListItemButton>

              <StyledListItemButton
                theme={theme}
                sx={{ pl: 4 }}
                onClick={() => navigate("/info/categorias")}
              >
                <MenuItemText id="infoCategorias" primary="Categorias..." />
              </StyledListItemButton>

              <StyledListItemButton
                theme={theme}
                sx={{ pl: 4 }}
                onClick={() => navigate("/info/redesSociais")}
              >
                <MenuItemText id="redesSociais" primary="Redes Sociais..." />
              </StyledListItemButton>
            </List>
          </Collapse>

          {/* Banners */}
          <StyledListItemButton theme={theme} onClick={handleClickBanner}>
            <StyledListItemIcon>
              <Captions size={24} />
            </StyledListItemIcon>
            {!collapsed && (
              <>
                <MenuItemText id="banner" primary="Banners" />
                <StyledListItemIcon>
                  {openBanner ? (
                    <ChevronUp size={24} />
                  ) : (
                    <ChevronDown size={24} />
                  )}
                </StyledListItemIcon>
              </>
            )}
          </StyledListItemButton>

          <Collapse in={openBanner && !collapsed} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              <StyledListItemButton
                theme={theme}
                sx={{ pl: 4 }}
                onClick={() => navigate("/banner")}
              >
                <MenuItemText id="bannerList" primary="Listar..." />
              </StyledListItemButton>
            </List>
          </Collapse>

          {/* Empregos */}
          <StyledListItemButton theme={theme} onClick={handleClickEmpregos}>
            <StyledListItemIcon>
              <Work fontSize="medium" />
            </StyledListItemIcon>
            {!collapsed && (
              <>
                <MenuItemText id="emprego" primary="Empregos" />
                <StyledListItemIcon>
                  {openEmpregos ? (
                    <ChevronUp size={24} />
                  ) : (
                    <ChevronDown size={24} />
                  )}
                </StyledListItemIcon>
              </>
            )}
          </StyledListItemButton>

          <Collapse
            in={openEmpregos && !collapsed}
            timeout="auto"
            unmountOnExit
          >
            <List component="div" disablePadding>
              <StyledListItemButton
                theme={theme}
                sx={{ pl: 4 }}
                onClick={() => navigate("/emprego/vaga")}
              >
                <MenuItemText id="vagas" primary="Vagas..." />
              </StyledListItemButton>
            </List>
          </Collapse>
          <Collapse
            in={openEmpregos && !collapsed}
            timeout="auto"
            unmountOnExit
          >
            <List component="div" disablePadding>
              <StyledListItemButton
                theme={theme}
                sx={{ pl: 4 }}
                onClick={() => navigate("/emprego/cv")}
              >
                <MenuItemText id="cvs" primary="Currículos..." />
              </StyledListItemButton>
            </List>
          </Collapse>

          {/* Relacionamento */}
          <StyledListItemButton
            theme={theme}
            onClick={() => setOpenRelac(!openRelac)}
          >
            <StyledListItemIcon>
              <Megaphone size={24} />
            </StyledListItemIcon>
            {!collapsed && (
              <>
                <MenuItemText id="relacionamento" primary="Relacionamento" />
                <StyledListItemIcon>
                  {openRelac ? (
                    <ChevronUp size={24} />
                  ) : (
                    <ChevronDown size={24} />
                  )}
                </StyledListItemIcon>
              </>
            )}
          </StyledListItemButton>

          <Collapse in={openRelac && !collapsed} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              <StyledListItemButton
                theme={theme}
                sx={{ pl: 4 }}
                onClick={() => navigate("/dialogo")}
              >
                <MenuItemText id="dialogo" primary="Diálogos..." />
              </StyledListItemButton>
            </List>
          </Collapse>

          <Collapse in={openRelac && !collapsed} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              <StyledListItemButton
                theme={theme}
                sx={{ pl: 4 }}
                onClick={() => navigate("/dialogo/preconfig")}
              >
                <MenuItemText id="preconfig" primary="Pré-Config..." />
              </StyledListItemButton>
            </List>
          </Collapse>

          {/* UBS */}
          <StyledListItemButton theme={theme} onClick={handleClickUbs}>
            <StyledListItemIcon>
              <Hospital size={24} />
            </StyledListItemIcon>
            {!collapsed && (
              <>
                <MenuItemText id="ubs" primary="UBS" />
                <StyledListItemIcon>
                  {openUbs ? (
                    <ChevronUp size={24} />
                  ) : (
                    <ChevronDown size={24} />
                  )}
                </StyledListItemIcon>
              </>
            )}
          </StyledListItemButton>

          <Collapse in={openUbs && !collapsed} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              <StyledListItemButton
                theme={theme}
                sx={{ pl: 4 }}
                onClick={() => navigate("/ubs")}
              >
                <MenuItemText id="ubsList" primary="Listar..." />
              </StyledListItemButton>
            </List>
          </Collapse>
        </List>
      </Box>

      {/* <Box> */}
      {/* Configurações */}
      <Box>
        <List>
          <StyledListItemButton
            theme={theme}
            onClick={() => navigate("/config")}
          >
            <StyledListItemIcon>
              <Settings size={24} />
            </StyledListItemIcon>
            {!collapsed && <MenuItemText primary="Configurações..." />}
          </StyledListItemButton>
        </List>
      </Box>
    </StyledDrawer>
  );
};

export default Sidebar;
