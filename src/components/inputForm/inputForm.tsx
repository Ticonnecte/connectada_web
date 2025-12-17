import { FormHelperText, TextField, InputAdornment } from "@mui/material";
import { InputContainer } from "./styled";
import { InputHTMLAttributes, ReactNode } from "react";

interface InputWithErrorProps extends InputHTMLAttributes<HTMLInputElement> {
  errors?: string;
  inputWidth?: string;
  label?: string;
  isMultiline?: boolean;
  rows?: number;
  endIcon?: ReactNode;
}

export function FormInput({
  isMultiline,
  rows,
  errors,
  label,
  inputWidth = "100%",
  endIcon,
  ...rest
}: InputWithErrorProps) {
  const { size, color, ...filteredRest } = rest;

  return (
    <InputContainer style={{ width: inputWidth }}>
      <TextField
        rows={rows}
        multiline={isMultiline}
        error={!!errors}
        style={{ width: "100%" }}
        label={label}
        {...filteredRest}
        InputProps={{
          endAdornment: endIcon ? (
            <InputAdornment position="end">{endIcon}</InputAdornment>
          ) : undefined,
        }}
      />
      {errors && (
        <FormHelperText style={{ color: "red" }}>{errors}</FormHelperText>
      )}
    </InputContainer>
  );
}
