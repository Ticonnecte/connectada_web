import React from 'react';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import { PageSubTitle, ModalContent } from './styled';
import FormButton from '../formButtons/FormButton';
import Separator from '../separator/index';

interface ModalProps {
  title: string;
  onClickSave?: () => void;
  onClose?: () => void;
  onCancel?: () => void;
  open: boolean;
  body: React.ReactNode;
  fullWidth?: boolean;
  saveLoading?: boolean;
}

const Modal: React.FC<ModalProps> = ({
  title,
  onClickSave,
  onClose,
  onCancel,
  open,
  body,
  fullWidth = false,
  saveLoading
}) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      aria-labelledby="form-dialog-title"
      scroll="body"
      fullWidth={fullWidth}
      maxWidth={fullWidth ? false : 'sm'}
    >
      <PageSubTitle title={title} />
      <Separator width="550px" />
      <ModalContent>
        <DialogContent style={{ paddingTop: 0 }}>
          {body}
        </DialogContent>
      </ModalContent>
      <DialogActions>
        <FormButton
          saveLoading={!!saveLoading}
          onClickSave={onClickSave}
          onClickCancel={onCancel}
          onClickClose={onClose}
        />
      </DialogActions>
    </Dialog>
  );
};

export default Modal;
