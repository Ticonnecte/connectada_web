import {
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  Typography,
} from "@mui/material";
import { DialogoViewDto } from "../../../model/relacionamento/dialogo/dialogoViewDto";
import { brazilianDateTimeFormat } from "../../../util/date";
import { FormInput as Input } from "../../../components/inputForm/inputForm";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { historicoSchema, historicoType } from "./schema";
import { HistForm, Button } from "./styled";
import { useAppDispatch } from "../../../app/store/hooks";
import { HistoricoDialogoFullViewDto } from "../../../model/relacionamento/historico/historicoDialogoFullViewDto";
import { actions } from "../../../app/store/rootReducer";
import { toast, ToastContainer } from "react-toastify";

export interface HistDialogoFormProps {
  dialogoObj: DialogoViewDto;
  setModal: (value: boolean) => void;
}

export default function HistDialogoForm({
  dialogoObj,
  setModal,
}: HistDialogoFormProps) {
  const { id, assuntoDialogoEnumNome, titulo, dhCriacao } = dialogoObj;
  const dispatch = useAppDispatch();

  const {
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<historicoType>({
    resolver: zodResolver(historicoSchema),
    defaultValues: { descricao: "", status: undefined },
  });

  const Submit = async (data: historicoType) => {
    try {
      if (id) {
        const payload: HistoricoDialogoFullViewDto = {
          descricao: data.descricao,
          statusEnum: data.status,
          dialogoId: id,
        };
        await dispatch(actions.histDialogo.create(payload));
        reset({
          descricao: "",
          status: undefined,
        });
        setTimeout(() => {
          setModal(false);
        }, 2000);
      }
    } catch (Errors: any) {
      toast.error("Ocorreu um erro ao salvar o Status, tente novamente!");
    }
  };

  return (
    <HistForm onSubmit={handleSubmit(Submit)}>
      <Typography>
        {assuntoDialogoEnumNome}: {titulo}
      </Typography>
      <Typography>Criado: {brazilianDateTimeFormat(dhCriacao)}</Typography>

      <Controller
        name="status"
        control={control}
        render={({ field }) => (
          <FormControl fullWidth error={!!errors.status}>
            <InputLabel id="tipo-label">Status:</InputLabel>
            <Select
              labelId="tipo-label"
              label="status"
              {...field}
              value={field.value || ""}
            >
              <MenuItem value={1}>Novo</MenuItem>
              <MenuItem value={2}>Em Análise</MenuItem>
              <MenuItem value={3}>Respondido</MenuItem>
              <MenuItem value={4}>Aguardando Agendamento</MenuItem>
              <MenuItem value={5}>Em Execução</MenuItem>
              <MenuItem value={6}>Finalizado</MenuItem>
              <MenuItem value={7}>Indeferido</MenuItem>
            </Select>
            {errors.status && (
              <FormHelperText>{errors.status.message}</FormHelperText>
            )}
          </FormControl>
        )}
      />

      <Controller
        name="descricao"
        control={control}
        render={({ field, fieldState }) => (
          <Input
            label="Descrição"
            isMultiline={true}
            rows={5}
            inputWidth="100%"
            errors={fieldState.error?.message}
            {...field}
          />
        )}
      />

      <Button type="submit">Salvar</Button>
      <ToastContainer position="top-center" autoClose={2000} />
    </HistForm>
  );
}
