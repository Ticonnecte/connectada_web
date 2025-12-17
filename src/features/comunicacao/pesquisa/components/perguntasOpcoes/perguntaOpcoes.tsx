import { IconButton } from "@mui/material";
import { Plus, X } from "lucide-react";
import { useState } from "react";
import { InputGroup } from "../../../enquete/styled";
import { FormField, Label } from "../../styled";
import {
  Control,
  UseFormRegister,
  UseFormGetValues,
  UseFormSetValue,
  UseFormWatch,
  FieldErrors,
} from "react-hook-form";

interface PerguntaOpcoesProps {
  control: Control<any>;
  register: UseFormRegister<any>;
  index: number;
  getValues: UseFormGetValues<any>;
  setValue: UseFormSetValue<any>;
  watch: UseFormWatch<any>;
  errors: FieldErrors<{ perguntas: { opcoes: string[] }[] }>;
}

export function PerguntaOpcoes({
  // control,
  // register,
  index,
  getValues,
  setValue,
  watch,
  errors,
}: PerguntaOpcoesProps) {
  const [novaOpcao, setNovaOpcao] = useState("");

  function addOption() {
    if (novaOpcao.trim() === "") return;
    const atual = getValues(`perguntas.${index}.opcoes`) || [];
    const atualizado = [...atual, novaOpcao];
    setValue(`perguntas.${index}.opcoes`, atualizado);
    setNovaOpcao("");
  }

  function removeOption(option: string) {
    const atual = getValues(`perguntas.${index}.opcoes`) || [];
    const atualizado = atual.filter((item: string) => item !== option);
    setValue(`perguntas.${index}.opcoes`, atualizado);
  }

  const opcoes = watch(`perguntas.${index}.opcoes`) || [];

  return (
    <FormField>
      <Label>Opções:</Label>
      <InputGroup>
        <input
          placeholder="Adicionar..."
          value={novaOpcao}
          onChange={(e) => setNovaOpcao(e.target.value)}
          className="input-lead"
          style={{ width: "90%" }}
        />
        <IconButton type="button" onClick={addOption}>
          <Plus />
        </IconButton>
      </InputGroup>

      {opcoes.map((opcao: string, idx: number) => (
        <InputGroup key={idx}>
          <input
            value={opcao}
            disabled
            className="input-lead"
            style={{ width: "90%" }}
          />
          <IconButton type="button" onClick={() => removeOption(opcao)}>
            <X />
          </IconButton>
        </InputGroup>
      ))}

      {errors.perguntas?.[index]?.opcoes && (
        <span style={{ color: "red", fontSize: "12px" }}>
          {errors.perguntas[index].opcoes?.message as string}
        </span>
      )}
    </FormField>
  );
}
