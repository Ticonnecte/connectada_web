import React from 'react';
import { styled } from '@mui/material/styles';

interface PvSubTitleProps {
  className?: string;
  title: string;
  marginLeft?: string;
  paddingLeft?: string;
  color?: string;
}

const PvSubTitle: React.FC<PvSubTitleProps> = ({ className, title }) => {
  return (
    <div className={className}>
      <span>{title}</span>
    </div>
  );
};

// Estilização utilizando o sistema de temas do MUI com `styled`
export const PageSubTitle = styled(PvSubTitle)(
  ({ theme, marginLeft = '15px', paddingLeft = '15px' }) => ({
    marginTop: '15px',
    marginLeft: marginLeft,
    marginRight: '15px',
    paddingLeft: paddingLeft,
    paddingRight: '15px',
    display: 'flex',
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    fontWeight: 600,
    fontSize: '15px',
    letterSpacing: '0.7px',
    //color: theme.palette[color as keyof typeof theme.palette] || theme.palette.secondary.main,
    borderBottom: `1px solid ${theme.palette.grey[400]}`,
    paddingBottom: '5px',
  })
);

export const ModalContent = styled('div')(({ }) => ({
  [`@media only screen and (max-width:600px)`]: {
    '& .MuiDialogContent-root': {
      padding: '8px 10px',
    },
  },
}));
