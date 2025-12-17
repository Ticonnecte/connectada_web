import styled from "styled-components";

//TODO Integrar o THEME

const HistForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
  justify-content: center;
  align-items: center;
`;

const Button = styled("button")({
  color: "white",
  backgroundColor: "#0F6DB4",
  width: "50%",
  cursor: "pointer",
  border: "none",
  padding: "10px 20px",
  borderRadius: "8px",
  transition: "background-color 0.3s, transform 0.2s",

  " &:hover": {
    backgroundColor: "#297DBC ",
  },
  // color: theme.palette.common.white,
  // backgroundColor: theme.palette.primary.dark,
});

export { HistForm, Button };
