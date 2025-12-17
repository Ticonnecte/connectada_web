import { Button, CircularProgress, IconButton } from "@mui/material";
import Grid from "@mui/material/Grid";
import styled from "styled-components";

export const FormContainer = styled.div`
  margin-left: 10%;
  padding: 20px;
  max-width: 800px;
  position: relative;
  background: ${({ theme }) => theme.whiteBG};
`;

export const FormField = styled.div`
  margin-bottom: 20px;

  .css-1blp12k-MuiInputBase-root-MuiOutlinedInput-root.Mui-focused
    .MuiOutlinedInput-notchedOutline {
    border-color: ${({ theme }) => theme.disabledsecondaryColor};
  }
`;

export const Label = styled.label`
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
  color: ${({ theme }) => theme.labelFont};
`;

// export const SubmitButton = styled(Button)<{ $background?: string }>`
//   background-color: ${({ $background, theme }) =>
//     $background || theme.primaryColor} !important;
//   color: ${({ theme }) => theme.veryWhiteFont} !important;
//   padding: 10px 20px !important;
//   margin-top: 20px !important;
//   position: relative;
//   transition: background-color 0.3s ease;

//   &:hover {
//     background-color: ${({ $background, theme }) =>
//       $background === "#f44336"
//         ? theme.redBG
//         : $background === "#4caf50"
//         ? theme.primaryColorHover
//         : theme.primaryColorHover} !important;
//   }

//   &:disabled {
//     background-color: ${({ $background, theme }) =>
//       $background === "#4caf50"
//         ? theme.primaryColor
//         : theme.disabledsecondaryColor} !important;
//   }
// `;

// export const ButtonsContainer = styled.div`
//   display: flex;
//   gap: 30px;
//   flex-direction: row;
// `;

// export const CloseButton = styled(Button)`
//   width: 150px;
//   background-color: white;
//   color: ${({ theme }) => theme.primaryColor};
//   padding: 10px 20px;
//   margin-top: 20px;
//   transition: all 0.3s ease;
//   border-radius: 6px;
//   border: 1px solid ${({ theme }) => theme.primaryColor};

//   &:hover {
//     background-color: ${({ theme }) => theme.primaryColorHover};
//     color: ${({ theme }) => theme.veryWhiteFont};
//   }
// `;

export const ButtonsContainer = styled.div`
  gap: 30px;
  position: fixed;
  bottom: 20px;
  right: 40px;
  margin-top: -40px;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: row;
`;

export const CloseButton = styled(Button)`
  width: 140px;
  height: 50px;
  font-size: 16px;

  background-color: ${({ theme }) => theme.palette.primary.contrastText};
  color: ${({ theme }) => theme.palette.primary.dark};
  padding: 10px 20px;
  margin-top: 20px;
  position: relative;
  transition: all 0.3s ease;
  border-radius: 8px;
  border: 1px solid ${({ theme }) => theme.palette.primary.dark};
  &:hover {
    background-color: ${({ theme }) => theme.palette.primary.main};
    color: ${({ theme }) => theme.palette.primary.contrastText};
  }
`;

export const SubmitButton = styled(Button)`
  width: 140px;
  height: 50px;
  font-size: 16px;
  background-color: ${({ theme }) => theme.palette.primary.dark};
  color: ${({ theme }) => theme.palette.primary.contrastText};
  padding: 10px 20px;
  margin-top: 20px;
  position: relative;
  transition: all 0.3s ease;
  border-radius: 8px;

  &:hover {
    background-color: ${({ theme }) => theme.palette.primary.main};
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  }
`;

export const IconGrid = styled(Grid)`
  margin-top: 20px;
`;

export const IconButtonStyled = styled(IconButton)<{ $selected?: boolean }>`
  border: ${({ $selected, theme }) =>
    $selected
      ? `2px solid ${theme.palette.primary.dark}`
      : `1px solid ${theme.palette.primary.light}`} !important;
  border-radius: 4px !important;
  padding: 10px !important;
  transition: border-color 0.3s ease;
  color: ${({ theme }) => theme.palette.primary.dark};

  &:hover {
    border-color: ${({ theme }) => theme.palette.primary.dark} !important;
  }
`;

export const StatusMessage = styled.div<{ $error?: boolean }>`
  margin-top: 15px;
  padding: 10px;
  border-radius: 4px;
  background: ${({ $error, theme }) =>
    $error ? theme.redBG : theme.primaryColor};
  color: ${({ theme }) => theme.veryWhiteFont};
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const ButtonProgress = styled(CircularProgress)`
  position: absolute;
  top: 50%;
  left: 50%;
  margin-top: -12px;
  margin-left: -12px;
  color: ${({ theme }) => theme.veryWhiteFont} !important;
`;
