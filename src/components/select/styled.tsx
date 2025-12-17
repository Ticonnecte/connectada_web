import React, { ReactNode } from 'react';
import styled from '@emotion/styled';

interface SelectContainerProps {
  children: ReactNode;
}

export const SelectContainer = styled.div`
  flex-direction: column;
  display: flex;
  flex: 1;
  max-width: 100%;
  justify-content: flex-end;
  padding-right: 15px;
`;

const SelectContainerStyled: React.FC<SelectContainerProps> = ({ children }) => {
  return <SelectContainer>{children}</SelectContainer>;
};

export default SelectContainerStyled;
