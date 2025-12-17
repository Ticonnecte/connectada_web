import React from 'react';
import { StyledLabelErros, StyledErrosContent, StyledArrow } from './styled';

interface LabelErrorProps {
  message?: string;
  height?: number;
}

const LabelError: React.FC<LabelErrorProps> = (props) => {
  return props.message ? (
    <StyledErrosContent>
      <StyledArrow />
      <StyledLabelErros height={props.height}>{props.message}</StyledLabelErros>
    </StyledErrosContent>
  ) : null;
};

export default LabelError;
