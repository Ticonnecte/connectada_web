import React from "react";
import styled from "styled-components";
import { useTheme } from "@mui/material/styles";
import { FiMenu } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../app/store/hooks";
import { actions } from "../../app/store/rootReducer";
import LocalStorageService from "../../services/app/localStorageService";
import { IconButton, Menu, MenuItem, Typography } from "@mui/material";
import { UserRoundCog } from "lucide-react";
import { ChangePasswordModal } from "../../features/auth/password/changePasswordModal";
import { MeusDadosModal } from "../../features/auth/meusDados/meusDadosModal";

const TopbarContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 0 24px;
  background: ${({ theme }) => theme.palette.primary.dark};
  color: ${({ theme }) => theme.palette.grey[50]};
  height: 64px;
  box-shadow: 1px 1px 3px -1px rgb(0 0 0);
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1100;
`;

const Logo = styled.img`
  height: 60px;
  width: auto;
  max-width: 160px;
  object-fit: contain;

  @media (max-width: 768px) {
    height: 32px;
  }
`;

const MenuButton = styled(FiMenu)`
  cursor: pointer;
  font-size: 24px;
  margin-right: 16px;
  display: block;
`;

const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const LogoutIcon = styled(UserRoundCog)`
  cursor: pointer;
  font-size: 24px;
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.1);
  }
`;

interface TopbarProps {
  onMenuClick?: () => void;
  sidebarCollapsed?: boolean;
}

const Topbar: React.FC<TopbarProps> = ({ onMenuClick }) => {
  const theme = useTheme(); // Obtém o tema dinâmico do Material UI
  const logged = useAppSelector((state) => state.auth.logged);
  const userNome = useAppSelector((state) => state.auth.nomeCompleto);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [isModalOpen, setModalOpen] = React.useState(false);
  const [isDadosOpen, setDadosOpen] = React.useState(false);
  const tenantName = LocalStorageService.getItem("tenantName");

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleOpenChangePassword = () => {
    setModalOpen(true);
    handleMenuClose();
  };

  const handleOpenMeusDados = () => {
    setDadosOpen(true);
    handleMenuClose();
  };

  const handleLogout = () => {
    dispatch(actions.auth.logout());
    navigate("/login");
  };

  return (
    <TopbarContainer theme={theme}>
      <div style={{ display: "flex", alignItems: "center" }}>
        {logged && <MenuButton onClick={onMenuClick} />}
        <Logo src={`tenants/${tenantName}/images/logoHeader.png`} alt="Logo" />
        {/* Manteve a referência da logo */}
      </div>
      {/* {logged && (
        <RightSection>
          <LogoutIcon onClick={handleLogout} title="Sair do sistema" />
        </RightSection>
      )} */}

      {logged && (
        <RightSection>
          <Typography
            variant="body1"
            sx={{
              color: theme.palette.grey[50],
              fontWeight: 500,
              userSelect: "none",
            }}
          >
            {userNome}
          </Typography>

          <IconButton onClick={handleMenuOpen} title="Opções">
            <LogoutIcon
              theme={theme}
              color={theme.palette.primary.contrastText}
            />
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
          >
            <MenuItem onClick={handleOpenMeusDados}>Meus dados</MenuItem>
            <MenuItem onClick={handleOpenChangePassword}>
              Alterar senha
            </MenuItem>
            <MenuItem onClick={handleLogout}>Sair</MenuItem>
          </Menu>
        </RightSection>
      )}

      <ChangePasswordModal
        open={isModalOpen}
        onClose={() => setModalOpen(false)}
      />

      <MeusDadosModal open={isDadosOpen} onClose={() => setDadosOpen(false)} />
    </TopbarContainer>
  );
};

export default Topbar;
