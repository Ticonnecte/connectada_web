import React from "react";
import { useTheme } from "@mui/material/styles";
import { FlButton } from "./styled";
import { Add as AddIcon, Print as PrintIcon, ArrowBack as BackIcon } from "@mui/icons-material";

interface FloatingButtonProps {
  icon: "ADD" | "BACK" | "PRINT";
  onClick: () => void;
  position?: number;
}

const FloatingButton: React.FC<FloatingButtonProps> = (props) => {
  const theme = useTheme(); // Obtém o tema do Material UI dinamicamente

  const getIcon = () => {
    switch (props.icon.toUpperCase()) {
      case "ADD":
        return <AddIcon />;
      case "BACK":
        return <BackIcon />;
      case "PRINT":
        return <PrintIcon />;
      default:
        return null;
    }
  };

  return (
    <FlButton onClick={props.onClick} position={props.position ?? 0} theme={{ 
      primaryColor: theme.palette.primary.main, // Mapeado corretamente
      floatingShadow: "1px 1px 3px -1px rgb(0 0 0)", // Definição do JSON original
      whiteFont: theme.palette.common.white, // Atualizado
    }}>
      {getIcon()}
    </FlButton>
  );
};

export default FloatingButton;