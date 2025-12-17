import {
  Dialog,
  DialogTitle,
  DialogContent,
  Grid,
  Checkbox,
  FormControlLabel,
  InputLabel,
} from "@mui/material";
import { FormField, SelectIconButton, IconButton } from "../../styled";
import { useTheme } from "@mui/material/styles";
import {
  Control,
  Controller,
  FieldErrors,
  UseFormRegister,
} from "react-hook-form";
import { secretariaType } from "../../schema.ts";
import { FormInput as Input } from "../../../../../components/inputForm/inputForm.tsx";

interface Props {
  nomeSecretaria: string;
  setNomeSecretaria: (value: string) => void;
  nomeSecretario: string;
  setNomeSecretario: (value: string) => void;
  isAtivo: boolean;
  setIsAtivo: (value: boolean) => void;
  selectedIcon: string | null;
  iconModalOpen: boolean;
  setIconModalOpen: (open: boolean) => void;
  iconOptions: { name: string; Icon: (props: any) => React.ReactNode }[];
  handleIconClick: (name: string) => void;
  register: UseFormRegister<secretariaType>;
  control: Control<secretariaType>;
  errors: FieldErrors<secretariaType>;
}

export function SecretariaForm({
  isAtivo,
  setIsAtivo,
  selectedIcon,
  setIconModalOpen,
  iconOptions,
  handleIconClick,
  iconModalOpen,
  control,
}: Props) {
  const theme = useTheme();
  const SelectedIconComponent = iconOptions.find(
    (icon) => icon.name === selectedIcon
  )?.Icon;

  return (
    <>
      <FormField style={{ marginTop: 20 }}>
        <Controller
          render={({ field, fieldState }) => (
            <Input
              inputWidth="100%"
              label="Nome da Secretaria"
              maxLength={50}
              autoFocus={true}
              errors={fieldState.error?.message}
              {...field}
            />
          )}
          name="nome"
          control={control}
        />
      </FormField>

      <FormField>
        <Controller
          render={({ field, fieldState }) => (
            <Input
              inputWidth="100%"
              label="Nome do Secretario"
              maxLength={50}
              errors={fieldState.error?.message}
              {...field}
            />
          )}
          name="nomeSecretario"
          control={control}
        />
      </FormField>

      <FormField>
        <FormControlLabel
          control={
            <Checkbox
              checked={isAtivo}
              onChange={(e) => setIsAtivo(e.target.checked)}
              sx={{
                strokeWidth: "0.4",
                transform: "scale(1.4)",
                color: theme.palette.primary.dark, // Equivale a primaryColor
                "&.Mui-checked": {
                  color: theme.palette.primary.main,
                },
              }}
            />
          }
          label="Ativo"
        />
      </FormField>

      <FormField>
        <InputLabel>Ícone:</InputLabel>

        {SelectedIconComponent && (
          <IconButton type="button" theme={theme} style={{ marginBottom: 10 }}>
            <SelectedIconComponent
              color={theme.palette.primary.dark}
              size={30}
            />
          </IconButton>
        )}
        <FormField>
          <SelectIconButton
            theme={theme}
            onClick={() => setIconModalOpen(true)}
          >
            Selecionar icone
          </SelectIconButton>
        </FormField>
      </FormField>

      {/* Modal de seleção de ícone */}
      <Dialog
        open={iconModalOpen}
        onClose={() => setIconModalOpen(false)}
        maxWidth="lg"
        fullWidth
      >
        <DialogTitle>Selecionar Ícone</DialogTitle>
        <DialogContent>
          <Grid container spacing={1}>
            {iconOptions.map(({ name, Icon }) => (
              <Grid item xs={1} key={name}>
                <IconButton theme={theme} onClick={() => handleIconClick(name)}>
                  <Icon color={theme.palette.primary.dark} size={30} />
                </IconButton>
              </Grid>
            ))}
          </Grid>
        </DialogContent>
      </Dialog>
    </>
  );
}
