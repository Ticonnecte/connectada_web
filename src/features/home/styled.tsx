import styled from 'styled-components';

export const Main = styled.div`
  @media only screen and (max-width: 900px) {
    margin: 0 auto;
  }
`;

export const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;

  @media only screen and (max-width: 900px) {
    flex-wrap: wrap;
    flex-direction: column;
    margin: 20px auto;
  }
`;

export const ContainerImg = styled.div`
  margin: 20px;
`;

export const ContainerText = styled.div`
  margin: 0 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
`;

export const Text = styled.div`
  width: 40%;
  color: #f26522;
  margin-top: 20px;
  display: flex;
  text-align: center;
  justify-content: center;

  @media only screen and (max-width: 900px) {
    width: 90%;
    margin-bottom: 30px;
  }
`;

export const P = styled.p``;
