import { FormInput as Input } from "../../../../../components/inputForm/inputForm";
import { Controller } from "react-hook-form";
import { FormField } from "../../styled";

interface ApisFormProps {
  control: any;
}

export function ApisForm({ control }: ApisFormProps) {
  return (
    <>
      <FormField style={{ marginTop: 16 }}>
        <Controller
          render={({ field, fieldState }) => (
            <Input
              inputWidth="100%"
              label="Google Maps API Key"
              maxLength={50}
              errors={fieldState.error?.message}
              {...field}
            />
          )}
          name="googleMapsApiKey"
          control={control}
        />
      </FormField>

      <FormField>
        <Controller
          render={({ field, fieldState }) => (
            <Input
              inputWidth="100%"
              label="Whatsapp Id Instância"
              maxLength={50}
              errors={fieldState.error?.message}
              {...field}
            />
          )}
          name="zApiIdInstancia"
          control={control}
        />
      </FormField>

      <FormField>
        <Controller
          render={({ field, fieldState }) => (
            <Input
              inputWidth="100%"
              label="Whatsapp Cliente Token"
              maxLength={50}
              errors={fieldState.error?.message}
              {...field}
            />
          )}
          name="zApiClientToken"
          control={control}
        />
      </FormField>

      <FormField>
        <Controller
          render={({ field, fieldState }) => (
            <Input
              inputWidth="100%"
              label="Whatsapp Token"
              maxLength={50}
              errors={fieldState.error?.message}
              {...field}
            />
          )}
          name="zApiToken"
          control={control}
        />
      </FormField>
    </>
  );
}
