import { Button, CircularProgress } from "@mui/material";
import styled from "styled-components";

export const BannerFormContainer = styled.div`
  margin-left: 10%;
  padding: 20px;
  max-width: 800px;
  position: relative;
  background: ${({ theme }) => theme.whiteBG};
  border-radius: 8px;
  box-shadow: ${({ theme }) => theme.containerShadow};
`;

export const BannerFormField = styled.div`
  margin-bottom: 20px;

  .input {
    width: 100%;
    padding: 10px;
    border: 1px solid ${({ theme }) => theme.primaryColor};
    border-radius: 4px;
  }
  .MuiOutlinedInput-notchedOutline {
    border-color: ${({ theme }) => theme.primaryColor};
  }
  .css-sc8y68-MuiInputBase-root-MuiOutlinedInput-root-MuiSelect-root.Mui-focused
    .MuiOutlinedInput-notchedOutline {
    border-color: ${({ theme }) => theme.disabledsecondaryColor};
  }
`;

export const BannerLabel = styled.label`
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
  color: ${({ theme }) => theme.labelFont};
`;

// export const ButtonsContainer = styled.div`
//   display: flex;
//   gap: 30px;
//   flex-direction: row;
//   `;

//   export const BannerSubmitButton = styled(Button)<{ $background?: string }>`
//     background-color: ${({ $background, theme }) =>
//       $background || theme.primaryColor} !important;
//     color: ${({ theme }) => theme.veryWhiteFont} !important;
//     padding: 10px 20px !important;
//     margin-top: 20px !important;
//     position: relative;
//     transition: all 0.3s ease;
//     border-radius: 8px !important;

//     &:hover {
//       background-color: ${({ $background, theme }) =>
//         $background === "#f44336"
//           ? theme.redBG
//           : $background === "#4caf50"
//           ? theme.primaryColorHover
//           : theme.primaryColorHover} !important;
//       transform: translateY(-2px);
//       box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
//     }

//     &:disabled {
//       background-color: ${({ $background, theme }) =>
//         $background === "#4caf50"
//           ? theme.primaryColor
//           : theme.disabledsecondaryColor} !important;
//     }
//   `;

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

export const BannerSubmitButton = styled(Button)`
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

export const BannerImagePreview = styled.img`
  max-width: 100%;
  max-height: 300px;
  margin-top: 10px;
  border: 1px solid ${({ theme }) => theme.greyBorder};
  border-radius: 8px;
  object-fit: contain;
`;

export const BannerImagePreviewContainer = styled.div`
  position: relative;
  display: inline-block;
  width: 100%;
  text-align: center;
`;

export const BannerRemoveImageButton = styled.button`
  position: absolute;
  top: 15px;
  right: 15px;
  background: ${({ theme }) => theme.redBG};
  color: ${({ theme }) => theme.veryWhiteFont};
  border: none;
  border-radius: 50%;
  width: 30px;
  height: 30px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;

  &:hover {
    transform: scale(1.1);
    background: ${({ theme }) => theme.redFont};
  }
`;

export const BannerStatusMessage = styled.div<{ $error?: boolean }>`
  margin-top: 15px;
  padding: 12px;
  border-radius: 8px;
  background: ${({ $error, theme }) =>
    $error ? theme.redBG : theme.primaryColor};
  color: ${({ theme }) => theme.veryWhiteFont};
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
`;

export const BannerButtonProgress = styled(CircularProgress)`
  position: absolute;
  top: 50%;
  left: 50%;
  margin-top: -12px;
  margin-left: -12px;
  color: ${({ theme }) => theme.palette.primary.contrastText} !important;
`;

// Estilos específicos para o Banner
export const BannerPreviewSection = styled.section`
  margin: 30px auto;
  padding: 20px;
  background: ${({ theme }) => theme.whiteBG};
  border-radius: 8px;
  box-shadow: ${({ theme }) => theme.containerShadow};
  max-width: 1200px;
`;

export const BannerPreviewContainer = styled.div`
  width: 100%;
  overflow: hidden;
  border-radius: 4px;
  position: relative;
  margin-top: 20px;
`;
