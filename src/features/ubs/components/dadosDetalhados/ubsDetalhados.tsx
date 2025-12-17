import { Control, Controller } from "react-hook-form";
import { FormInput as Input } from "../../../../components/inputForm/inputForm";
import { FormField } from "../../styled";
import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";
import { UbsType } from "../../schema";

interface Props {
  control: Control<UbsType>;
}
//areaTotal, numeroSalas,  numProfissionais, codigoCNES, capacidadeAtendimentoDia

export function UbsDadosDetalhados({ control }: Props) {
  return (
    <>
      <FormField style={{ marginTop: 16 }}>
        <Controller
          control={control}
          name="porteEnum"
          render={({ field, fieldState }) => (
            <FormControl fullWidth error={!!fieldState.error}>
              <InputLabel id="porte-label">Porte da Unidade</InputLabel>
              <Select
                {...field}
                labelId="porte-label"
                label="Porte da Unidade"
                id="porte-select"
                value={field.value ?? ""}
                onChange={(e) => field.onChange(Number(e.target.value))}
                displayEmpty
              >
                <MenuItem value={undefined} disabled>
                  Escolha o porte da unidade
                </MenuItem>

                <MenuItem value={1}>Pequeno Porte</MenuItem>
                <MenuItem value={2}>Médio Porte</MenuItem>
                <MenuItem value={3}>Grande Porte</MenuItem>
                <MenuItem value={4}>Estratégia Saúde Familia</MenuItem>
                <MenuItem value={5}>UBS Fluvial</MenuItem>
                <MenuItem value={6}>UPA</MenuItem>
              </Select>
              {fieldState.error && (
                <span style={{ color: "red", fontSize: 12 }}>
                  {fieldState.error.message}
                </span>
              )}
            </FormControl>
          )}
        />
      </FormField>

      <FormField>
        <Controller
          control={control}
          name="regiaoAbrangenciaEnum"
          render={({ field, fieldState }) => (
            <FormControl fullWidth error={!!fieldState.error}>
              <InputLabel id="regiao-label">Região de Abrangência</InputLabel>
              <Select
                {...field}
                labelId="regiao-label"
                label="Região de Abrangência"
                id="regiao-select"
                value={field.value ?? ""}
                onChange={(e) => field.onChange(Number(e.target.value))}
                displayEmpty
              >
                <MenuItem value={undefined} disabled>
                  Escolha a região de abrangência
                </MenuItem>

                <MenuItem value={1}>Urbana</MenuItem>
                <MenuItem value={2}>Rural</MenuItem>
                <MenuItem value={3}>Periférica</MenuItem>
                <MenuItem value={4}>Indigena</MenuItem>
                <MenuItem value={5}>Ribeirinha</MenuItem>
                <MenuItem value={6}>Quilombola</MenuItem>
              </Select>
              {fieldState.error && (
                <span style={{ color: "red", fontSize: 12 }}>
                  {fieldState.error.message}
                </span>
              )}
            </FormControl>
          )}
        />
      </FormField>

      <FormField>
        <Controller
          control={control}
          name="situacaoEnum"
          render={({ field, fieldState }) => (
            <FormControl fullWidth error={!!fieldState.error}>
              <InputLabel id="situacao-label">Situação da Unidade</InputLabel>
              <Select
                {...field}
                labelId="situacao-label"
                label="Situação da Unidade"
                id="situacao-select"
                value={field.value ?? ""}
                onChange={(e) => field.onChange(Number(e.target.value))}
                displayEmpty
              >
                <MenuItem value={undefined} disabled>
                  Escolha a situação atual da unidade
                </MenuItem>

                <MenuItem value={1}>Em Funcionamento</MenuItem>
                <MenuItem value={2}>Em Reforma</MenuItem>
                <MenuItem value={3}>Desativada</MenuItem>
                <MenuItem value={4}>Planejada</MenuItem>
                <MenuItem value={5}>Interditada</MenuItem>
              </Select>
              {fieldState.error && (
                <span style={{ color: "red", fontSize: 12 }}>
                  {fieldState.error.message}
                </span>
              )}
            </FormControl>
          )}
        />
      </FormField>

      <FormField>
        <Controller
          control={control}
          name="tipoUnidadeEnum"
          render={({ field, fieldState }) => (
            <FormControl fullWidth error={!!fieldState.error}>
              <InputLabel id="tipo-label">Tipo da Unidade</InputLabel>
              <Select
                {...field}
                labelId="tipo-label"
                label="Tipo da Unidade"
                id="tipo-select"
                value={field.value ?? ""}
                onChange={(e) => field.onChange(Number(e.target.value))}
                displayEmpty
              >
                <MenuItem value={undefined} disabled>
                  Escolha o tipo de unidade
                </MenuItem>

                <MenuItem value={1}>Posto de Saúde</MenuItem>
                <MenuItem value={2}>Centro de Saúde</MenuItem>
                <MenuItem value={3}>Estrategia Saúde Familía</MenuItem>
                <MenuItem value={4}>Policlinica</MenuItem>
                <MenuItem value={5}>UBS Rural</MenuItem>
                <MenuItem value={6}>UBS Fluvial</MenuItem>
                <MenuItem value={7}>Unidade Mista</MenuItem>
              </Select>
              {fieldState.error && (
                <span style={{ color: "red", fontSize: 12 }}>
                  {fieldState.error.message}
                </span>
              )}
            </FormControl>
          )}
        />
      </FormField>

      <FormField>
        <Controller
          name="codigoCNES"
          control={control}
          render={({ field, fieldState }) => (
            <Input
              type="text"
              autoFocus={true}
              label="Código CNES"
              errors={fieldState.error?.message}
              {...field}
            />
          )}
        />
      </FormField>

      <FormField>
        <Controller
          name="areaTotal"
          control={control}
          render={({ field, fieldState }) => (
            <Input
              type="text"
              autoFocus={true}
              label="Área Total da Unidade (m²)"
              errors={fieldState.error?.message}
              value={field.value ?? ""}
              onChange={field.onChange}
            />
          )}
        />
      </FormField>

      <FormField>
        <Controller
          name="numeroSalas"
          control={control}
          render={({ field, fieldState }) => (
            <Input
              type="text"
              autoFocus={true}
              label="Nº de Salas"
              errors={fieldState.error?.message}
              value={field.value ?? ""}
              onChange={field.onChange}
            />
          )}
        />
      </FormField>

      <FormField>
        <Controller
          name="numProfissionais"
          control={control}
          render={({ field, fieldState }) => (
            <Input
              type="text"
              autoFocus={true}
              label="Nº de Profissionais"
              errors={fieldState.error?.message}
              value={field.value ?? ""}
              onChange={field.onChange}
            />
          )}
        />
      </FormField>

      <FormField>
        <Controller
          name="numEquipeSaudeFamilia"
          control={control}
          render={({ field, fieldState }) => (
            <Input
              type="text"
              autoFocus={true}
              label="Nº de Equipes Saúde Família"
              errors={fieldState.error?.message}
              value={field.value ?? ""}
              onChange={field.onChange}
            />
          )}
        />
      </FormField>

      <FormField>
        <Controller
          name="capacidadeAtendimentoDia"
          control={control}
          render={({ field, fieldState }) => (
            <Input
              type="text"
              autoFocus={true}
              label="Capacidade de Atendimento (por dia)"
              errors={fieldState.error?.message}
              value={field.value ?? ""}
              onChange={field.onChange}
            />
          )}
        />
      </FormField>
    </>
  );
}
