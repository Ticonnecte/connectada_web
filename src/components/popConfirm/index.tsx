import React from 'react';
import Popover from '@mui/material/Popover';
import { PopContent } from './styled';

interface PopConfirmProps {
  anchorEl: HTMLElement | null;
  onBlur?: () => void;
  onClose?: () => void
  content: React.ReactNode;
  onCancel?: () => void
  onOk?: () => void
}

const PopConfirm: React.FC<PopConfirmProps> = (props) => {
  return (
    <Popover
      open={!!props.anchorEl}
      anchorEl={props.anchorEl}
      onClose={props.onClose}
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'center',
      }}
      transformOrigin={{
        vertical: 'top',
        horizontal: 'center',
      }}
    >
      <PopContent
        content={props.content}
        onCancel={props.onCancel}
        onOk={props.onOk}
      />
    </Popover>
  );
};

export default PopConfirm;
