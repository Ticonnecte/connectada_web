import { styled } from '@mui/material/styles';
import Button from '@mui/material/Button';

// Estilização do container para os botões
export const FormButtonsContainer = styled('div')(({ }) => ({
  flex: 1,
  display: 'flex',
  alignItems: 'flex-end',
  justifyContent: 'flex-end',
  // Para adicionar uma cor de fundo do tema, você pode descomentar e usar:
  // backgroundColor: theme.palette.secondary.main,
}));

// Estilização do botão "Salvar"
export const SaveButton = styled(Button, {
  shouldForwardProp: (prop) => prop !== 'disabled',
})(({ theme, disabled }) => ({
  height: '30px',
  maxWidth: '85px',
  borderRadius: '3px',
  backgroundColor: disabled
    ? theme.palette.action.disabledBackground
    : theme.palette.secondary.main,
  border: 'none',
  boxShadow: theme.shadows[2],
  cursor: disabled ? 'not-allowed' : 'pointer',
  display: 'flex',
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
  color: theme.palette.common.white,
  fontWeight: 500,
  marginRight: '5px',
}));

// Estilização do botão "Cancelar/Fechar"
export const CancelCloseButton = styled(Button)(({ theme }) => ({
  height: '30px',
  maxWidth: '85px',
  borderRadius: '3px',
  backgroundColor: theme.palette.error.main,
  border: 'none',
  boxShadow: theme.shadows[2],
  cursor: 'pointer',
  display: 'flex',
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
  color: theme.palette.error.contrastText,
  fontWeight: 500,
  marginRight: '5px',
}));

// Estilização de um botão customizado
export const CustomButton = styled(Button)(({ theme }) => ({
  height: '30px',
  maxWidth: '85px',
  borderRadius: '3px',
  backgroundColor: theme.palette.info.main,
  border: 'none',
  boxShadow: theme.shadows[2],
  cursor: 'pointer',
  display: 'flex',
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
  color: theme.palette.info.contrastText,
  fontWeight: 500,
  marginRight: '5px',
}));
