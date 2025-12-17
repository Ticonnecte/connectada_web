import Snackbar from '@mui/material/Snackbar';
import { styled } from '@mui/material/styles';
import MuiAlert, { AlertProps } from '@mui/material/Alert';
import { Theme } from '@mui/material/styles';
import { Severity } from '../../app/types/notification';

interface StyledSnackbarProps {
  type?: Severity
  theme?: Theme;
}

const StyledSnackbar = styled(Snackbar)(({ theme }: StyledSnackbarProps) => ({
  '& .MuiSnackbarContent-root': {
    width: '100%',
    borderRadius: 0,
    // Para configurar cores dinamicamente com base no tipo (success, error, etc.), você pode usar o sistema de temas
    // Exemplo: backgroundColor:
    backgroundColor: theme?.palette.secondary.main || 'inherit',
  },
  '& > div': {
    width: '400px',

  }


}));

const Alert = (props: AlertProps) => (
  <MuiAlert
    style={{ top: 0, left: 0, right: 0, transform: 'none' }}
    elevation={6}
    variant="filled"
    {...props}
  />
);

const StyledAlert = styled(Alert)(({ theme }: { theme: Theme }) => ({
  top: 0,
  left: 0,
  right: 0,
  width: '100%',
  position: 'absolute',
  transform: 'none',
  opacity: 0.5,
  '&.MuiAlert-filledSuccess': {
    backgroundColor: theme.palette.success.main,
    borderRadius: 0,
  },
  '&.MuiAlert-filledError': {
    backgroundColor: theme.palette.error.main,
    borderRadius: 0,
  },
  '&.MuiAlert-filledWarning': {
    backgroundColor: theme.palette.warning.main,
    borderRadius: 0,
  },
}));

export { StyledSnackbar, StyledAlert };
