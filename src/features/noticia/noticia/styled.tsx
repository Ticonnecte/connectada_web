import { Button, CircularProgress } from "@mui/material";
import styled from "styled-components";

// Estilos compartilhados entre as páginas
const FormContainer = styled.div`
  margin-left: 10%;
  padding: 20px;
  max-width: 800px;
  position: relative;
`;

const NoticiaContainer = styled.div`
  margin-left: 10%;
  min-height: 85vh;
  padding: 20px;
  background: ${({ theme }) => theme.whiteBG};
`;

const FormField = styled.div`
  margin-bottom: 20px;

  .input-lead {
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

const Label = styled.label`
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
  color: ${({ theme }) => theme.labelFont};
`;

const EditorContainer = styled.div`
  border: 1px solid ${({ theme }) => theme.primaryColor};
  border-radius: 4px;
  min-height: 200px;
  background: ${({ theme }) => theme.whiteBG};

  .ql-toolbar {
    border-top-left-radius: 4px;
    border-top-right-radius: 4px;
    background: ${({ theme }) => theme.cardHeaderBG};
  }

  .ql-container {
    border: none !important;
    border-bottom-left-radius: 4px;
    border-bottom-right-radius: 4px;
    min-height: 200px;
    background: ${({ theme }) => theme.whiteBG};
  }
`;

const ImagePreview = styled.img`
  max-width: 100%;
  max-height: 300px;
  margin-top: 10px;
  border: 1px solid ${({ theme }) => theme.greyBorder};
  border-radius: 8px;
  object-fit: contain;
`;

const Image = styled.img`
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 10px;
  border: 1px solid ${({ theme }) => theme.greyBorder};
`;

const ImagePreviewContainer = styled.div`
  position: relative;
  display: inline-block;
  width: 100%;
  text-align: center;
`;

const RemoveImageButton = styled.button`
  position: absolute;
  top: 5px;
  right: 5px;
  background: ${({ theme }) => theme.redBG};
  color: ${({ theme }) => theme.veryWhiteFont};
  border: none;
  border-radius: 50%;
  width: 25px;
  height: 25px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const StatusMessage = styled.div<{ $error?: boolean }>`
  margin: 15px 0;
  padding: 10px;
  border-radius: 4px;
  background: ${({ $error, theme }) =>
    $error ? theme.redBG : theme.primaryColor};
  color: ${({ theme }) => theme.veryWhiteFont};
  display: flex;
  align-items: center;
  gap: 8px;
`;

const Category = styled.div`
  margin: 10px 0;
  color: ${({ theme }) => theme.primaryColor};
  font-size: 14px;
  font-weight: bold;
`;

const Description = styled.p`
  display: grid;
  margin: 10px 0;
  color: ${({ theme }) => theme.labelFont};
  font-size: 12px;
  text-align: center;
`;

const ButtonProgress = styled(CircularProgress)`
  position: absolute;
  top: 50%;
  left: 50%;
  margin-top: -12px;
  margin-left: -12px;
  color: ${({ theme }) => theme.palette.primary.contrastText} !important;
`;

// const ButtonsContainer = styled.div`
//   display: flex;
//   gap: 30px;
//   flex-direction: row;
// `;
// const CloseButton = styled(Button)`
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

// const SubmitButton = styled(Button)<{ $background?: string }>`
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

const ButtonsContainer = styled.div`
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

const CloseButton = styled(Button)`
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

const SubmitButton = styled(Button)`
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

export {
  FormContainer,
  NoticiaContainer,
  FormField,
  Label,
  EditorContainer,
  SubmitButton,
  ImagePreview,
  Image,
  ImagePreviewContainer,
  RemoveImageButton,
  StatusMessage,
  Category,
  Description,
  ButtonProgress,
  CloseButton,
  ButtonsContainer,
};
