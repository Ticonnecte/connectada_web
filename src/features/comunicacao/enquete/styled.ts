import { Button } from "@mui/material";
import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  gap: 100px;
  padding: 20px;
`;

export const ResultContainer = styled.div`
  padding: 20px;
`;

export const FormContainer = styled.div`
  padding: 20px;
  width: 540px;
  margin-left: 10%;
  position: relative;
  background: ${({ theme }) => theme.whiteBG};
  border-radius: 8px;
  box-shadow: ${({ theme }) => theme.containerShadow};
`;

export const FormField = styled.div`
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

export const Label = styled.label`
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
  color: ${({ theme }) => theme.labelFont};
`;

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

export const InputGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

export const IconButton = styled.button`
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

export const SwitchContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: left;
  gap: 1rem;
  margin-top: 2rem;
`;

export const SwitchLabel = styled.span`
  color: ${({ theme }) => theme.palette.primary.dark};
  font-size: 1rem;
  padding-bottom: 0.5rem;
`;

export const SwitchInput = styled.input`
  opacity: 0;
  width: 0;
  height: 0;

  &:checked + span {
    background-color: ${({ theme }) => theme.palette.primary.dark};
  }

  &:checked + span::before {
    transform: translateX(22px);
  }
`;

export const SwitchSlider = styled.span`
  position: relative;
  display: inline-block;
  width: 45px;
  height: 24px;
  background-color: #ccc;
  border-radius: 24px;
  transition: 0.3s;
  cursor: pointer;

  &::before {
    content: "";
    position: absolute;
    width: 20px;
    height: 20px;
    left: 2px;
    top: 2px;
    background-color: white;
    border-radius: 50%;
    transition: 0.3s;
  }
`;
