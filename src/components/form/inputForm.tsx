import { FormStyles as FS } from "./styles";
import { InputHTMLAttributes } from "react";

interface InputWithErrorProps extends InputHTMLAttributes<HTMLInputElement> {
  errors?: string
  inputWidth?: string
}

export function FormInput({
  errors,
  inputWidth = "100%",
  ...rest
}: InputWithErrorProps) {
  return (
    <FS.inputLimiter style={{ width: inputWidth }}>
      <FS.Input {...rest} />
      {errors && <p style={{ color: "red", fontSize: "12px" }}>{errors}</p>}
    </FS.inputLimiter>
  );
}
