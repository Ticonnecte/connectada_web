import React from 'react';
import { CircularProgress } from '@mui/material';
import { styled } from '@mui/system';

interface PvFallbackProps {
  className?: string;
}

const PvFallback: React.FC<PvFallbackProps> = (props) => {
  const { className } = props;

  return (
    <div className={className}>
      <CircularProgress color='inherit' size={25} />
    </div>
  );
};

const Fallback = styled(PvFallback)`
  display: flex;
  flex: 1;
  justify-content: center;
  align-items: center;
`;

export default Fallback;
