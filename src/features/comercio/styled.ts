import { Button } from "@mui/material";
import { styled } from "styled-components";

const FormContainer = styled.div`
  margin-left: 10%;
  padding: 20px;
  max-width: 560px;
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
const InputGroup = styled.div`
  display: flex;
  align-items: center;
  /* gap: 1rem; */
`;

const IconButtonForm = styled.button`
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
// const IconButton = styled.button`
//   border: 1.5px solid ${({ theme }) => theme.primaryColor};
//   background-color: white;
//   border-radius: 50%;
//   padding: 0.2rem;
//   height: 2.2rem;
//   width: 2.2rem;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   cursor: pointer;

//   svg {
//     color: ${({ theme }) => theme.primaryColor};
//     width: 1.7rem;
//     height: 1.7rem;
//   }

//   &:hover {
//     background-color: #f0f0f0;
//   }
// `;

const IconButton = styled.button`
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
  FormContainer,
  FormField,
  Label,
  SubmitButton,
  InputGroup,
  IconButtonForm,
  IconButton,
};
