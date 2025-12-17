import { FormField } from "../../styled";
import { IPiLookupModel } from "../../../../../model/pi/search";
import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";

interface AwsFormProps {
  control: any;
  regions: IPiLookupModel<string>[];
  setSelectedRegion: (value: string) => void;
  selectedRegion: string;
  id: string | undefined;
}

export function AwsForm({
  regions,
  selectedRegion,
  setSelectedRegion,
}: AwsFormProps) {
  return (
    <>
      {/* <FormField style={{ marginTop: 16 }}>
        <Controller
          render={({ field, fieldState }) => (
            <Input
              inputWidth="100%"
              label="Nome do Bucket"
              errors={fieldState.error?.message}
              disabled={id !== "new"}
              {...field}
            />
          )}
          name="bucketName"
          control={control}
        />
      </FormField> */}

      <FormField style={{ marginTop: 16 }}>
        <FormControl fullWidth required>
          <InputLabel id="user-label">Região da AWS S3</InputLabel>
          <Select
            labelId="user-label"
            id="user-select"
            value={selectedRegion ?? ""}
            onChange={(e) => setSelectedRegion(e.target.value)}
            label="Região da AWS S3"
            displayEmpty
          >
            <MenuItem value={undefined} disabled>
              Selecione o usuário alvo da notificação
            </MenuItem>
            {(regions ?? []).map((region) => (
              <MenuItem key={region.value} value={region.value}>
                {region.text}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </FormField>

      {/* <FormField>
        <Controller
          render={({ field, fieldState }) => (
            <Input
              inputWidth="100%"
              label="AWS Access Key ID"
              errors={fieldState.error?.message}
              {...field}
            />
          )}
          name="s3AccessKeyId"
          control={control}
        />
      </FormField>

      <FormField>
        <Controller
          render={({ field, fieldState }) => (
            <Input
              inputWidth="100%"
              label="AWS Secret Access Key"
              errors={fieldState.error?.message}
              {...field}
            />
          )}
          name="s3AccessKeySecret"
          control={control}
        />
      </FormField> */}
    </>
  );
}
