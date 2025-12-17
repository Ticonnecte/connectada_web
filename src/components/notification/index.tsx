import { useEffect, useState } from 'react';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import { StyledSnackbar, StyledAlert } from './styled';
import { Severity } from '../../app/types/notification';
import { useAppSelector } from '../../app/store/hooks';

// Tipos de severidades permitidas
export const AppNotification = () => {
  const message = useAppSelector((state) => state.notification.message);
  const type = useAppSelector((state) => state.notification.type) as Severity | undefined;
  const duration = useAppSelector((state) => state.notification?.duration);
  const [open, setOpen] = useState<boolean>(false);

  useEffect(() => {
    setOpen(message.length > 0)
  }, [message])

  const closeNotification = () => {
    setOpen(false)
  }

  return  (
    <StyledSnackbar
      anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      open={open}
      autoHideDuration={duration}
      onClose={closeNotification}
      action={
        <IconButton
          key="close"
          aria-label="Close"
          color="inherit"
          onClick={closeNotification}
        >
        <CloseIcon />
        </IconButton>
      }
      key="topcenter"
    >
      <StyledAlert onClose={closeNotification} severity={type}>
        {message}
      </StyledAlert>
    </StyledSnackbar>
  )
}