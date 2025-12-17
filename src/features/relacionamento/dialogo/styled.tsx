import styled from "styled-components";


const DialogoContainer = styled.div`
  margin-left: 10%;
  min-height: 85vh;
  padding: 20px;
  background: ${({ theme }) => theme.whiteBG};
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
`;

const Description = styled.span`
  display: grid;
  margin: 10px 0;
  color: ${({ theme }) => theme.labelFont};
  font-size: 12px;
  text-align: left;
`;

export {
  Image,
  ImagePreviewContainer,
  Description,
  DialogoContainer
}