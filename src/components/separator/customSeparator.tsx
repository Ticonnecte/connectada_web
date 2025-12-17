import React from 'react';
import styled from 'styled-components';

interface PvCustomSeparatorProps {
  className?: string;
  caracter: string;
}

const PvCustomSeparator: React.FC<PvCustomSeparatorProps> = ({ className, caracter }) => (
  <span className={className}>{caracter}</span>
);

export const CustomSeparator = styled(PvCustomSeparator)`
  display: flex;
  flex: 0;
  justify-content: flex-end;
  flex-direction: column;
  font-size: 23px;
  margin-left: 10px;
  margin-right: 10px;
  font-weight: 300;
  content: '/';
`;
