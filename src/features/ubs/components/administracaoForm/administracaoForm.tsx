import { FormField } from "../../styled";
import { FormInput as Input } from "../../../../components/inputForm/inputForm";
import { Control, Controller } from "react-hook-form";
import { applyTelMask } from "../../../../util/cellphoneMask";
import { UbsType } from "../../schema";

interface Props {
  control: Control<UbsType>;
}

export function AdministracaoForm({ control }: Props) {
  return (
    <>
      <FormField style={{ marginTop: 16 }}>
        <Controller
          name="nomeResponsavel"
          control={control}
          render={({ field, fieldState }) => (
            <Input
              autoFocus={true}
              label="Nome do Responsável"
              errors={fieldState.error?.message}
              {...field}
            />
          )}
        />
      </FormField>

      <FormField>
        <Controller
          name="whatsappResponsavel"
          control={control}
          render={({ field, fieldState }) => (
            <Input
              autoFocus={true}
              label="Nº do Responsável"
              errors={fieldState.error?.message}
              value={applyTelMask(field.value || "")}
              onChange={(e) => field.onChange(applyTelMask(e.target.value))}
            />
          )}
        />
      </FormField>
      <FormField>
        <Controller
          name="vinculacaoAdmnistrativa"
          control={control}
          render={({ field, fieldState }) => (
            <Input
              autoFocus={true}
              label="Vinculação Administrativa"
              errors={fieldState.error?.message}
              {...field}
            />
          )}
        />
      </FormField>
    </>
  );
}
