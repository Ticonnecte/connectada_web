import React from "react";
//import { css, Theme } from '@emotion/react';

import { styled, Theme } from "@mui/material/styles";

interface PvContentProps {
  className?: string;
  content: React.ReactNode;
  onCancel: (() => void) | undefined;
  onOk: (() => void) | undefined;
  theme?: Theme;
}

const PvContent: React.FC<PvContentProps> = (props) => {
  return (
    <div className={props.className}>
      {props.content}
      <div className="divBtnContainer">
        <button className="popConfirmCancel" onClick={props.onCancel}>
          Cancel
        </button>
        <button className="popConfirmOk" onClick={props.onOk}>
          OK
        </button>
      </div>
    </div>
  );
};

export const PopContent = styled(PvContent)(({ theme }) => ({
  padding: 10,

  "& .divBtnContainer": {
    display: "flex",
    flex: 1,
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 10,
  },

  "& .popConfirmCancel": {
    height: 22,
    width: 60,
    marginRight: 5,
    borderRadius: 3,
    backgroundColor: theme.palette.grey[100], // cancelFont
    border: "none",
    // TODO: Rever como substituir esse Floating Shadow
    // boxShadow: theme.floatingShadow,
    cursor: "pointer",
    justifyContent: "center",
    alignItems: "center",
    color: theme.palette.primary.dark, // primaryFont
    outline: "none",
    fontWeight: 500,
  },

  "& .popConfirmOk": {
    height: 22,
    width: 60,
    borderRadius: 3,
    backgroundColor: theme.palette.primary.main, // primaryColor
    border: "none",
    // TODO: Rever como substituir esse Floating Shadow
    // boxShadow: theme.floatingShadow,
    cursor: "pointer",
    justifyContent: "center",
    alignItems: "center",
    color: theme.palette.grey[300], // whiteFont
    outline: "none",
    fontWeight: 500,
  },
}));
