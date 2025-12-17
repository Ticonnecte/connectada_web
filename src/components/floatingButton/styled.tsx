import styled from '@emotion/styled';

interface FlButtonProps {
  position: number;
  theme: {
    primaryColor: string;
    floatingShadow: string;
    whiteFont: string;
  };
}

export const FlButton = styled('button')<FlButtonProps>`
  height: 50px;
  width: 50px;
  border-radius: 50px;
  background-color: ${(props) => props.theme.primaryColor};
  border: none;
  right: ${(props) => props.position * 60 + 40}px;
  bottom: 15px;
  box-shadow: ${(props) => props.theme.floatingShadow};
  cursor: pointer;
  flex: 1;
  justify-content: center;
  align-items: center;
  color: ${(props) => props.theme.whiteFont};
  outline: none;
  position: fixed;
  display: flex;
`;
