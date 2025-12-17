import {
  FormControl,
  InputLabel,
  MenuItem,
  FormHelperText,
  Select,
  useTheme,
} from "@mui/material";

import { Control, Controller } from "react-hook-form";
import { DetailDto } from "../../../../model/ubs/detailDto";
import { FormField, IconButton, InputRow } from "../../styled";
import { FormInput as Input } from "../../../../components/inputForm/inputForm";

import { X } from "lucide-react";
import { UbsType } from "../../schema";

interface Props {
  control: Control<UbsType>;
  especialidades: DetailDto[];
}

export function UbsEspecialidades({ control, especialidades }: Props) {
  const theme = useTheme();
  return (
    <>
      <FormField style={{ marginTop: 16 }}>
        <Controller
          name="especialidadeMedicaList"
          control={control}
          defaultValue={[]}
          render={({ field, fieldState }) => (
            <FormControl fullWidth error={!!fieldState.error}>
              <InputLabel id="especialidade-label">
                Especialidade Médica
              </InputLabel>
              <Select
                label="Especialidade Médica"
                labelId="especialidade-label"
                id="especialidade-select"
                displayEmpty
                value=""
                onChange={(e) => {
                  const novo = JSON.parse(e.target.value);
                  const jaExiste = field.value?.some(
                    (s: DetailDto) => s.id === novo.id
                  );
                  if (!jaExiste) {
                    field.onChange([...field.value!, novo]);
                  }
                }}
              >
                {especialidades.map((especialidade) => (
                  <MenuItem
                    key={especialidade.id}
                    value={JSON.stringify(especialidade)}
                  >
                    {especialidade.nome}
                  </MenuItem>
                ))}
              </Select>
              {fieldState.error && (
                <FormHelperText>{fieldState.error.message}</FormHelperText>
              )}
            </FormControl>
          )}
        />
      </FormField>

      <Controller
        name="especialidadeMedicaList"
        control={control}
        render={({ field }) => (
          <div style={{ marginTop: 16 }}>
            <InputLabel style={{ marginBottom: 8 }}>
              Especialidades selecionadas:
            </InputLabel>

            {field.value &&
              field.value.map((s: DetailDto) => (
                <InputRow style={{ gap: 10, marginBottom: 16 }}>
                  <Input key={s.key} label={s.nome} disabled inputWidth="60%" />
                  <IconButton
                    style={{
                      background: theme.palette.primary.main,
                    }}
                    theme={theme}
                    type="button"
                    onClick={() => {
                      const novaLista = field.value!.filter(
                        (item: DetailDto) => item.id !== s.id
                      );
                      field.onChange(novaLista);
                    }}
                  >
                    <X />
                  </IconButton>
                </InputRow>
              ))}
          </div>
        )}
      />
    </>
  );
}
