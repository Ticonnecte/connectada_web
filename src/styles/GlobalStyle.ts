import { createGlobalStyle } from "styled-components";
//import "@fontsource/poppins"; // Importando a fonte diretamente

export const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html, body {
    font-family: 'Poppins', sans-serif;
    background-color: #f4f4f4;
  }
`;
