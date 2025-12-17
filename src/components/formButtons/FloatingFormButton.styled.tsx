import { styled } from '@mui/material/styles';
import Button from '@mui/material/Button';

// Container dos botões, com estilo fixo e responsivo
export const FormButtonsContainer = styled('div')(({ theme }) => ({
  display: 'flex',
  position: 'fixed',
  right: '40px',
  bottom: '25px',
  [`@media only screen and (max-width:600px)`]: {
    backgroundColor: theme.palette.background.default,
    borderTop: `1px solid ${theme.palette.primary.main}`,
    width: '100%',
    height: '37px',
    position: 'fixed',
    bottom: '0px',
    right: '0px',
    paddingTop: '2px',
    paddingLeft: '5px',
  },
}));

// Botão de salvar, com lógica de habilitação/desabilitação
export const SaveButton = styled(Button, {
  shouldForwardProp: (prop) => prop !== 'disabled',
})(({ theme, disabled }) => ({
  height: '30px',
  width: '85px',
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
  outline: 'none',
  fontWeight: 500,
  margin: '0px 5px',
  [`@media only screen and (max-width:600px)`]: {
    right: '10px',
    bottom: '3px',
  },
}));

// Botão de cancelar, com cores configuradas no tema
export const CancelButton = styled(Button)(({ theme }) => ({
  height: '30px',
  width: '85px',
  borderRadius: '3px',
  backgroundColor: theme.palette.error.light,
  border: 'none',
  boxShadow: theme.shadows[2],
  cursor: 'pointer',
  display: 'flex',
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
  color: theme.palette.error.contrastText,
  outline: 'none',
  fontWeight: 500,
  margin: '0px 5px',
  [`@media only screen and (max-width:600px)`]: {
    right: '105px',
    bottom: '3px',
  },
}));

// Botão customizado, com estilo baseado no tema
export const CustomButton = styled(Button)(({ theme }) => ({
  height: '30px',
  width: '85px',
  borderRadius: '3px',
  backgroundColor: theme.palette.info.light,
  border: 'none',
  boxShadow: theme.shadows[2],
  cursor: 'pointer',
  display: 'flex',
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
  color: theme.palette.info.contrastText,
  outline: 'none',
  fontWeight: 500,
  marginRight: '5px',
}));
