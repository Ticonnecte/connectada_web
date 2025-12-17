import React, { useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { FaTrash, FaTrashRestoreAlt, FaSpinner } from 'react-icons/fa'; // Importando ícones de lixeira e loading
import Checkbox from '@mui/material/Checkbox'; // Importando o Checkbox do Material-UI

type CardProps = {
  width?: string;
  backgroundColor?: string;
  fontColor?: string;
  url: string;
  nome: string;
  descricao?: string;
  showFrontPageOption?: boolean;
  rota?: string; // Nova propriedade para exibir a rota escolhida
};

// Animação de rotação para o ícone de loading
const rotate = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

const CardContainer = styled.div<{ width?: string; $backgroundColor?: string; $fontColor?: string }>`
  background-color: ${(props) => props.$backgroundColor || '#fff'};
  border-radius: 12px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  width: ${(props) => props.width || '300px'};
  overflow: visible;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 15px;
  position: relative;
  margin-bottom: 20px;
`;

const Image = styled.img`
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: 8px;
`;

const Title = styled.h3<{ $fontColor?: string }>`
  margin: 10px 0;
  color: ${(props) => props.$fontColor || '#000'};
  font-size: 18px;
  font-weight: bold;
`;

const Description = styled.p<{ $fontColor?: string }>`
  margin: 10px 0;
  color: ${(props) => props.$fontColor || '#000'};
  font-size: 14px;
  text-align: center;
`;

const RotaText = styled.p<{ $fontColor?: string }>`
  margin: 10px 0;
  color: ${(props) => props.$fontColor || '#000'};
  font-size: 14px;
  text-align: center;
  font-style: italic;
`;

const CheckboxContainer = styled.div<{ $fontColor?: string }>`
  position: absolute;
  top: 10px;
  right: 10px;
  display: flex;
  align-items: center;
  gap: 5px;
  color: ${(props) => props.$fontColor || '#000'}; /* Cor do texto ao lado do checkbox */
`;

const TrashIcon = styled(FaTrash)`
  position: absolute;
  bottom: 10px;
  right: 10px;
  font-size: 18px;
  color: red;
  cursor: pointer;
  transition: transform 0.2s ease, opacity 0.2s ease;

  &:hover {
    transform: scale(1.1);
    opacity: 0.8;
  }
`;

const OpenTrashIcon = styled(FaTrashRestoreAlt)`
  position: absolute;
  bottom: 10px;
  right: 10px;
  font-size: 18px;
  color: red;
  cursor: pointer;
  transition: transform 0.2s ease, opacity 0.2s ease;

  &:hover {
    transform: scale(1.1);
    opacity: 0.8;
  }
`;

const LoadingIcon = styled(FaSpinner)`
  position: absolute;
  bottom: 10px;
  right: 10px;
  font-size: 18px;
  color: red;
  animation: ${rotate} 1s linear infinite; /* Aplicando a animação de rotação */
`;

const FloatingMenu = styled.div<{ $showOptions: boolean }>`
  position: absolute;
  bottom: ${(props) => (props.$showOptions ? '-45px' : '-100px')};
  right: -70px;
  background: white;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
  border-radius: 8px;
  padding: 8px;
  gap: 8px;
  display: ${(props) => (props.$showOptions ? 'flex' : 'none')};
  z-index: 1000;
  transition: bottom 0.3s ease;
`;

const Button = styled.button<{ $fontColor?: string; $backgroundColor?: string }>`
  background-color: ${(props) => props.$backgroundColor || '#d9534f'};
  color: ${(props) => props.$fontColor || '#fff'};
  border: none;
  padding: 8px 12px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 14px;

  &:hover {
    opacity: 0.8;
  }
`;

const CancelButton = styled(Button)`
  background-color: white;
  color: ${(props) => props.color || '#d9534f'};
  border: 1px solid ${(props) => props.color || '#d9534f'};

  &:hover {
    background-color: #ffdede;
  }
`;

const Card: React.FC<CardProps> = ({
  width,
  backgroundColor,
  fontColor,
  url,
  nome,
  descricao,
  showFrontPageOption,
  rota, // Nova propriedade para exibir a rota
}) => {
  const [isFrontPage, setIsFrontPage] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false); // Estado para controlar o loading

  // Função para simular a exclusão
  const handleDelete = () => {
    setIsDeleting(true); // Ativa o estado de loading
    setShowOptions(false); // Fecha o menu flutuante

    // Simula uma exclusão assíncrona (2 segundos)
    setTimeout(() => {
      setIsDeleting(false); // Desativa o estado de loading
      console.log("Banner excluído com sucesso!");
    }, 2000);
  };

  return (
    <CardContainer width={width} $backgroundColor={backgroundColor} $fontColor={fontColor}>
      {/* Checkbox do Material-UI no canto superior direito com texto */}
      {showFrontPageOption && (
        <CheckboxContainer $fontColor={fontColor}>
          <Checkbox
            checked={isFrontPage}
            onChange={() => setIsFrontPage(!isFrontPage)}
            sx={{
              color: fontColor || '#000', // Cor do checkbox
              '&.Mui-checked': {
                color: fontColor || '#000', // Cor do checkbox quando marcado
              },
            }}
          />
          <span>Página de frente</span> {/* Texto ao lado do checkbox */}
        </CheckboxContainer>
      )}

      <Title $fontColor={fontColor}>{nome}</Title>
      <Image src={url} alt={nome} />
      {descricao && <Description $fontColor={fontColor}>{descricao}</Description>}

      {/* Exibir a rota se ela existir */}
      {rota && (
        <RotaText $fontColor={fontColor}>
          <strong>Rota:</strong> {rota}
        </RotaText>
      )}

      {/* Alternar entre ícone de lixeira fechada, aberta ou loading */}
      {isDeleting ? (
        <LoadingIcon /> // Ícone de loading
      ) : showOptions ? (
        <OpenTrashIcon onClick={() => setShowOptions(!showOptions)} /> // Lixeira com tampa aberta
      ) : (
        <TrashIcon onClick={() => setShowOptions(!showOptions)} /> // Lixeira fechada
      )}

      <FloatingMenu $showOptions={showOptions}>
        <Button $fontColor={fontColor} $backgroundColor={backgroundColor} onClick={handleDelete}>
          Excluir
        </Button>
        <CancelButton $backgroundColor={backgroundColor} onClick={() => setShowOptions(false)}>
          Cancelar
        </CancelButton>
      </FloatingMenu>
    </CardContainer>
  );
};

export default Card;