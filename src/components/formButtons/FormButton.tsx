import React from 'react';
import CircularProgress from '@mui/material/CircularProgress';
import { FormButtonsContainer, SaveButton, CancelCloseButton, CustomButton } from './FormButton.styled';

interface FormButtonProps {
  customStyleProps?: React.CSSProperties;
  saveLoading: boolean;
  saveDisabled?: boolean;
  customLabel?: string;
  closeLabel?: string;
  cancelLabel?: string;
  saveLabel?: string;
  onClickCustom?: () => void;
  onClickClose?: () => void;
  onClickCancel?: () => void;
  onClickSave?: () => void;
}

const FormButton: React.FC<FormButtonProps> = ({
  customStyleProps,
  saveLoading,
  saveDisabled = false,
  customLabel,
  closeLabel = 'Fechar',
  cancelLabel = 'Cancelar',
  saveLabel = 'Salvar',
  onClickCustom,
  onClickClose,
  onClickCancel,
  onClickSave,
}) => {
  return (
    <FormButtonsContainer>
      {onClickCustom && (
        <CustomButton
          disabled={saveLoading}
          style={{ ...customStyleProps }}
          onClick={onClickCustom}
        >
          {customLabel ?? ''}
        </CustomButton>
      )}
      {onClickClose && (
        <CancelCloseButton disabled={saveLoading} onClick={onClickClose}>
          {closeLabel}
        </CancelCloseButton>
      )}
      {onClickCancel && (
        <CancelCloseButton disabled={saveLoading} onClick={onClickCancel}>
          {cancelLabel}
        </CancelCloseButton>
      )}
      {onClickSave && (
        <SaveButton disabled={saveLoading || saveDisabled} onClick={onClickSave}>
          {saveLoading ? (
            <CircularProgress color="inherit" size={20} />
          ) : (
            saveLabel
          )}
        </SaveButton>
      )}
    </FormButtonsContainer>
  );
};

export default FormButton;
