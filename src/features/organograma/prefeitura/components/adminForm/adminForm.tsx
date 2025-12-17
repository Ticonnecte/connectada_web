import { FormInput as Input } from "../../../../../components/inputForm/inputForm";
import { Controller } from "react-hook-form";
import { FormInputSplitContainer } from "../../../../funcionario/styled";
import { FormField } from "../../styled";

import {
  SwitchContainer,
  SwitchInput,
  SwitchSlider,
  SwitchLabel,
} from "../../../../comunicacao/enquete/styled";
import { useTheme } from "@mui/material";
import { applyTelMask } from "../../../../../util/cellphoneMask";

interface AdminPrefeituraProps {
  control: any;
  acceptNotifications: boolean;
  setAcceptNotifications: (value: boolean) => void;
  id: string | undefined;
}

export function AdminPrefeituraForm({
  control,
  acceptNotifications,
  setAcceptNotifications,
  id,
}: AdminPrefeituraProps) {
  const theme = useTheme();
  //Funções que aplicam máscara de CPF E TELEFONE
  const applyCpfMask = (value: string) => {
    if (value.length > 14) return value.substring(0, 14);
    return value
      .replace(/\D/g, "") // Remove caracteres não numéricos
      .replace(/(\d{3})(\d)/, "$1.$2") // Adiciona o primeiro ponto
      .replace(/(\d{3})(\d)/, "$1.$2") // Adiciona o segundo ponto
      .replace(/(\d{3})(\d{1,2})$/, "$1-$2"); // Adiciona o traço
  };

  return (
    <>
      <FormField style={{ marginTop: "16px" }}>
        <FormInputSplitContainer>
          <Controller
            render={({ field, fieldState }) => (
              <Input
                inputWidth="100%"
                label="Nome"
                maxLength={50}
                errors={fieldState.error?.message}
                {...field}
              />
            )}
            name="nomeAdmin"
            control={control}
          />

          <Controller
            render={({ field, fieldState }) => (
              <Input
                inputWidth="100%"
                label="Sobrenome"
                maxLength={50}
                errors={fieldState.error?.message}
                {...field}
              />
            )}
            name="sobrenomeAdmin"
            control={control}
          />
        </FormInputSplitContainer>
      </FormField>

      <FormField>
        <Controller
          render={({ field, fieldState }) => (
            <Input
              inputWidth="100%"
              label="Email"
              maxLength={50}
              errors={fieldState.error?.message}
              disabled={id !== "new"}
              {...field}
            />
          )}
          name="email"
          control={control}
        />
      </FormField>

      <FormField>
        <Controller
          render={({ field, fieldState }) => (
            <Input
              inputWidth="100%"
              label="CPF"
              value={applyCpfMask(field.value || "")}
              disabled={id !== "new"}
              maxLength={50}
              errors={fieldState.error?.message}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                field.onChange(applyCpfMask(e.target.value))
              }
            />
          )}
          name="cpf"
          control={control}
        />
      </FormField>
      <FormField>
        <Controller
          render={({ field, fieldState }) => (
            <Input
              inputWidth="100%"
              label="Telefone"
              value={applyTelMask(field.value || "")}
              maxLength={50}
              errors={fieldState.error?.message}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                field.onChange(applyTelMask(e.target.value))
              }
            />
          )}
          name="telefone"
          control={control}
        />
      </FormField>

      <SwitchContainer>
        <label>
          <SwitchInput
            theme={theme}
            type="checkbox"
            checked={acceptNotifications}
            onChange={() => setAcceptNotifications(!acceptNotifications)}
          />
          <SwitchSlider />
        </label>
        <SwitchLabel theme={theme}>
          Aceita notificações no Whatsapp?
        </SwitchLabel>
      </SwitchContainer>
    </>
  );
}
