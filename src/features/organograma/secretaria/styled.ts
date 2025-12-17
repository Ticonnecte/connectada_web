import { Button } from "@mui/material";
import styled from "styled-components";

const FormContainer = styled.div`
  margin-left: 10%;
  padding: 20px;
  max-width: 800px;
  position: relative;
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

const ButtonsContainerModal = styled.div`
  display: flex;
  flex-direction: row;
  gap: 30px;
  justify-content: center;
  align-items: center;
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

const Container = styled.div`
  margin-top: 20px;
`;

const AddMenuContainer = styled.div`
  display: flex;
  justify-content: flex-end;
`;

const IconContainer = styled.button`
  margin-top: 10px;
  border: 1.5px solid ${({ theme }) => theme.palette.primary.dark};
  background-color: ${({ theme }) => theme.palette.primary.dark};
  border-radius: 50%;
  padding: 0rem;
  height: 2.5rem;
  width: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  &:hover {
    border: 1.5px solid ${({ theme }) => theme.palette.primary.contrastText};
  }
`;

const IconButton = styled.button`
  /* border: 2px solid ${({ theme }) => theme.palette.primary.dark}; */
  border: none;
  background-color: #f0f0f0;
  border-radius: 50%;
  padding: 0.2rem;
  height: 2.7rem;
  width: 2.7rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  svg {
    color: ${({ theme }) => theme.primaryColor};
    width: 1.7rem;
    height: 1.7rem;
  }

  &:hover {
    background-color: #eaeaea;
  }
`;

export {
  ButtonsContainer,
  CloseButton,
  SubmitButton,
  FormContainer,
  FormField,
  Label,
  SelectIconButton,
  IconContainer,
  AddMenuContainer,
  Container,
  IconButton,
  ButtonsContainerModal,
};
