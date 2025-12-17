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

  servicos: DetailDto[];
}

export function UbsServicos({ control, servicos }: Props) {
  const theme = useTheme();
  return (
    <>
      <FormField style={{ marginTop: 16 }}>
        <Controller
          name="servicoSaudeList"
          control={control}
          defaultValue={[]}
          render={({ field, fieldState }) => (
            <FormControl fullWidth error={!!fieldState.error}>
              <InputLabel id="servico-label">Serviços de Saúde</InputLabel>
              <Select
                label="Serviços de Saúde"
                labelId="servico-label"
                id="servico-select"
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
                {servicos.map((servico) => (
                  <MenuItem key={servico.id} value={JSON.stringify(servico)}>
                    {servico.nome}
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
        name="servicoSaudeList"
        control={control}
        render={({ field }) => (
          <div style={{ marginTop: 16 }}>
            <InputLabel style={{ marginBottom: 8 }}>
              Serviços selecionadas:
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
