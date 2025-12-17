import { styled } from "@mui/material/styles";

export const StyledErrosContent = styled("div")(({ theme }) => ({
  position: "relative",
  opacity: 0.9,
  color: theme.palette.common.white,
  backgroundColor: theme.palette.error.dark,
  paddingLeft: "10px",
  padding: "3px",
  maxWidth: "309px",
  letterSpacing: "0.7px",
  marginBottom: "3px",
  marginTop: "10px",
  borderRadius: "3px",
  "@media only screen and (max-width: 450px)": {
    fontSize: "12px",
  },
}));

export const StyledArrow = styled("div")(({ theme }) => ({
  width: 0,
  height: 0,
  borderLeft: "10px solid transparent",
  borderRight: "10px solid transparent",
  borderBottom: `10px solid ${theme.palette.error.dark}`,
  position: "absolute",
  top: "-9px",
}));

interface StyledLabelErrosProps {
  height?: number;
}

export const StyledLabelErros = styled("span")<StyledLabelErrosProps>(
  ({ theme, height }) => ({
    color: theme.palette.error.dark,
    height: height,
    opacity: 0.9,
    backgroundColor: theme.palette.primary.dark,
    borderBottom: `1px solid ${theme.palette.grey[300]}`,
    paddingLeft: "10px",
    borderBottomLeftRadius: "7px",
    borderBottomRightRadius: "10px",
    maxWidth: "350px",
  })
);

//ESTAVA QUEBRANDO O SITE

// export const StyledErrosContent = styled("div")`
//   position: relative;
//   opacity: 0.9;
//   color: ${theme.palette.common.white};
//   background-color: ${theme.palette.error.dark};
//   padding-left: 10px;
//   padding: 3px;
//   max-width: 309px;
//   letter-spacing: 0.7px;
//   /* box-shadow: ${theme.floatingShadow} */
//   margin-bottom: 3px;
//   margin-top: 10px;
//   border-radius: 3px;

//   @media only screen and (max-width: 450px) {
//     font-size: 12px;
//   }
// `;

// export const StyledArrow = styled("div")`
//   width: 0;
//   height: 0;
//   border-left: 10px solid transparent;
//   border-right: 10px solid transparent;
//   border-bottom: 10px solid ${theme.palette.error.dark};
//   position: absolute;
//   top: -9px;
// `;

// interface StyledLabelErrosProps {
//   height?: number;
// }

// export const StyledLabelErros = styled("span")<StyledLabelErrosProps>`
//   color: ${theme.palette.error.dark};
//   height: ${(props) => props.height};
//   opacity: 0.9;
//   background-color: ${theme.palette.primary.dark};
//   border-bottom: 1px solid ${theme.palette.grey[300]};
//   padding-left: 10px;
//   border-bottom-left-radius: 7px;
//   border-bottom-right-radius: 10px;
//   max-width: 350px;
// `;
