import styled from "styled-components";

const Container = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-top: 50px;
`;

const FormTitle = styled.div`
  background-color: #3e7bb1;
  width: 40%;
  padding: 20px 40px;
  justify-content: left;
  margin: 0;
  font-size: 18px;
  font-weight: 400;
  color: #ffffff;
  letter-spacing: 2px;
`;

const FormBox = styled.form`
  display: flex;
  width: 40%;
  flex-direction: column;
  background-color: #ffffff;
  padding: 40px 40px 80px;
  gap: 40px;
  margin-bottom: 40px;
  border: 2px solid #eaeaea;
`;

const Input = styled.input`
  width: 100%;
  font-weight: 400;
  font-size: 14px;
  background-color: #ffffff;
  color: #326fa6;
  height: 30px;
  border: none;
  border-bottom: 2px solid #e3e3e3;
  padding-left: 4px;
`;

const SplitInputContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 25px;
`;

const inputLimiter = styled.div``;
const cnhLabel = styled.text`
  display: flex;
  margin-right: 80px;
  justify-content: right;
  color: #9295a7;
  margin-bottom: -20px;
  font-size: 14px;
`;

const buttonContainer = styled.div`
  position: fixed;
  bottom: 20px;
  right: 40px;
  display: flex;
  flex-direction: row;
  gap: 30px;
`;

const saveButton = styled.button`
  width: 180px;
  height: 50px;
  border: none;
  border-radius: 10px;
  font-size: 16px;
  cursor: pointer;
  background-color: #3e7bb1;
  color: #ffffff;
  font-size: 20px;
  transition: 0.3s;

  &:hover {
    background-color: #326fa6;
  }
`;

const closeButton = styled.button`
  width: 180px;
  height: 50px;
  border: none;
  border-radius: 10px;
  font-size: 16px;
  cursor: pointer;
  background-color: #ffffff;
  color: #9295a7;
  font-size: 20px;
  transition: 0.3s;

  &:hover {
    background-color: #eaeaea;
  }
`;

export const FormStyles = {
  Container,
  FormBox,
  FormTitle,
  Input,
  SplitInputContainer,
  cnhLabel,
  buttonContainer,
  saveButton,
  closeButton,
  inputLimiter,
};
