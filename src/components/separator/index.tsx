import React from 'react';

interface SeparatorProps {
  height?: string | number; // Tipos permitidos para altura
  width?: string | number;  // Tipos permitidos para largura
}

const Separator: React.FC<SeparatorProps> = ({ height, width }) => {
  return <div style={{ height, width }}></div>;
};

export default Separator;
