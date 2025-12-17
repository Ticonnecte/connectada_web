import React from 'react';
import CircularProgress from '@mui/material/CircularProgress';
import { SaveButton, CancelButton, FormButtonsContainer, CustomButton } from './FloatingFormButton.styled';

interface FloatingFormButtonProps {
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

const FloatingFormButton: React.FC<FloatingFormButtonProps> = ({
  customStyleProps,
  saveLoading,
  saveDisabled = false,
  customLabel = '',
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
          {customLabel}
        </CustomButton>
      )}

      {onClickClose && (
        <CancelButton onClick={onClickClose}>
          {closeLabel}
        </CancelButton>
      )}

      {onClickCancel && !onClickCustom && (
        <CancelButton onClick={onClickCancel}>
          {cancelLabel}
        </CancelButton>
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

export default FloatingFormButton;
