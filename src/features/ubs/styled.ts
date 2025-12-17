import { styled } from "styled-components";
import { Button } from "@mui/material";

const FormContainer = styled.div`
  margin-left: 10%;
  padding: 20px;
  max-width: 800px;
  position: relative;
  background: ${({ theme }) => theme.whiteBG};
  border-radius: 8px;
  box-shadow: ${({ theme }) => theme.containerShadow};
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

const ImagePreview = styled.img`
  max-width: 100%;
  max-height: 300px;
  margin-top: 10px;
  border: 1px solid ${({ theme }) => theme.greyBorder};
  border-radius: 8px;
  object-fit: contain;
`;

const ImagePreviewContainer = styled.div`
  position: relative;
  display: inline-block;
  width: 100%;
  text-align: center;
`;

const RemoveImageButton = styled.button`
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

const IconButton = styled.button`
  border: 1.5px solid white;
  background-color: ${({ theme }) => theme.palette.primary.dark};
  border-radius: 50%;
  padding: 0.4rem;
  height: 2.2rem;
  width: 2.2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  svg {
    color: ${({ theme }) => theme.palette.primary.contrastText};
    width: 1.2rem;
    height: 1.2rem;
  }

  &:hover {
    background-color: ${({ theme }) => theme.palette.primary.main};
  }
`;

const SelectIconButton = styled(Button)`
  width: 200px;
  height: 36px;
  font-size: 13px;
  background-color: ${({ theme }) => theme.palette.primary.dark};
  color: ${({ theme }) => theme.palette.primary.contrastText};
  padding: 10px 20px;
  transition: all 0.3s ease;
  border-radius: 8px;

  &:hover {
    background-color: ${({ theme }) => theme.palette.primary.main};
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  }
`;

const EditorContainer = styled.div`
  border: 1px solid #ccc;
  border-radius: 4px;
  background: #f5f5f5;
  min-height: 200px;

  .ql-container {
    min-height: 160px;
  }

  .ql-editor {
    min-height: 120px;
  }
`;

const InputRow = styled.div`
  /* display: flex;
  flex-direction: row;
  align-items: center;
  gap: 10px;
  width: 100%; */

  gap: 30px;
  display: flex;
  flex-direction: row;
  align-items: center;
`;

export {
  ButtonsContainer,
  CloseButton,
  FormContainer,
  FormField,
  Label,
  SubmitButton,
  ImagePreviewContainer,
  ImagePreview,
  RemoveImageButton,
  IconButton,
  SelectIconButton,
  EditorContainer,
  InputRow,
};
