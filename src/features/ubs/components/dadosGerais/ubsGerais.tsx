import {
  FormField,
  ImagePreview,
  ImagePreviewContainer,
  InputRow,
  RemoveImageButton,
} from "../../styled";
import { FormInput as Input } from "../../../../components/inputForm/inputForm";
import { Control, Controller } from "react-hook-form";
import { useAppDispatch } from "../../../../app/store/hooks";
import { actions } from "../../../../app/store/rootReducer";
import {
  Checkbox,
  CircularProgress,
  FormControlLabel,
  InputLabel,
  useTheme,
} from "@mui/material";
import { TimePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";
import { Prediction } from "../../../../model/endereco/PredictionDto";
import { UbsType } from "../../schema";
import Fallback from "../../../../components/fallback/styled";
import { EnderecoDto } from "../../../../model/location/enderecoDto";
import { LoadingContainer } from "../../../../components/boardPanel/styled";
import { MapPin } from "lucide-react";

interface Props {
  id: string | undefined;
  control: Control<UbsType>;
  setImagePreview: (value: string | null) => void;
  setImage: (value: File | null) => void;

  image: File | null;
  imagePreview: string | null;
  searchAutoCompleteAddress: string;
  setSearchAutoCompleteAddress: (value: string) => void;

  setPredictions: (value: Prediction[]) => void;
  predictions: Prediction[];
  setNewUserEnter: (value: boolean) => void;
  endereco: string;
  setEndereco: (value: string) => void;

  showPredictions: boolean;
  setShowPredictions: (value: boolean) => void;

  isAtivo: boolean;
  setIsAtivo: (value: boolean) => void;

  loadingPlaceByIdData: boolean;
  enderecoId: number | undefined;
  enderecoCompleto: string;
}

//Nome, Endereço, Horario, Imagem e Acessibilidade
export function UbsDadosGerais({
  control,
  //   image,
  imagePreview,
  setImage,
  setImagePreview,
  id,
  //   endereco,
  predictions,
  setNewUserEnter,
  searchAutoCompleteAddress,
  setEndereco,
  //   setPredictions,
  setSearchAutoCompleteAddress,
  setShowPredictions,
  showPredictions,
  isAtivo,
  setIsAtivo,
  // enderecoId,
  enderecoCompleto,
  loadingPlaceByIdData,
}: Props) {
  const dispatch = useAppDispatch();
  const theme = useTheme();
  //Função para renderização da Imagem
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];

      if (!["image/png", "image/jpeg"].includes(file.type)) {
        dispatch(
          actions.notification.show({
            message: "Adicione uma imagem PNG, JPG ou JPEG",
            type: "error",
          })
        );
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target) {
          const preview = event.target.result as string;
          setImagePreview(preview);
          setImage(file);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  //Função para remover da Imagem
  const handleRemoveImage = () => {
    setImagePreview(null);
    setImage(null);
  };

  //Função ao selecionar um endereço
  const handleSelect = (option: Prediction) => {
    setSearchAutoCompleteAddress(option.fullAddress);
    setEndereco(option.googleMapsPlaceId);
    setShowPredictions(false);
    setNewUserEnter(false);
  };

  return (
    <>
      <FormField style={{ marginTop: 16 }}>
        <Controller
          name="nome"
          control={control}
          render={({ field, fieldState }) => (
            <Input
              autoFocus={true}
              label="Nome da Unidade"
              errors={fieldState.error?.message}
              {...field}
            />
          )}
        />
      </FormField>

      <FormField>
        <div style={{ position: "relative" }}>
          <Input
            label="Pesquisa do Endereço"
            type="text"
            value={searchAutoCompleteAddress}
            onFocus={() =>
              searchAutoCompleteAddress && setShowPredictions(true)
            }
            onChange={(e) => {
              setNewUserEnter(true);
              setSearchAutoCompleteAddress(e.target.value);
            }}
            required={id === "0"}
          />

          {showPredictions && predictions.length > 0 && (
            <ul
              style={{
                position: "absolute",
                top: "100%",
                left: 0,
                right: 0,
                border: "1px solid #ccc",
                background: "white",
                listStyle: "none",
                margin: 0,
                padding: 0,
                zIndex: 10,
                maxHeight: "200px",
                overflowY: "auto",
              }}
            >
              {predictions.map((option) => (
                <li
                  key={option.googleMapsPlaceId}
                  style={{
                    padding: "8px",
                    cursor: "pointer",
                  }}
                  onClick={() => handleSelect(option)}
                >
                  {option.fullAddress}
                </li>
              ))}
            </ul>
          )}
        </div>
      </FormField>
      <FormField>
        {!loadingPlaceByIdData && !!enderecoCompleto && (
          <InputRow style={{ gap: 10 }}>
            <MapPin color={theme.palette.primary.dark} size={24} />{" "}
            <InputLabel> {enderecoCompleto}</InputLabel>
          </InputRow>
        )}
        {loadingPlaceByIdData && (
          <LoadingContainer>
            <CircularProgress
              sx={{ color: theme.palette.primary.dark }}
              size={20}
            />
          </LoadingContainer>
        )}
      </FormField>

      <FormField>
        <InputLabel>Imagem</InputLabel>
        <Input
          type="file"
          accept="image/png, image/jpeg"
          onChange={(e) => handleFileChange(e)}
          required={id === "0"}
        />

        {!imagePreview && id != "0" && <Fallback />}
        {imagePreview && (
          <ImagePreviewContainer>
            <ImagePreview src={imagePreview} alt="Preview Capa" />
            <RemoveImageButton
              onClick={() => handleRemoveImage()}
              title="Remover imagem"
              // disabled={loading}
            >
              ×
            </RemoveImageButton>
          </ImagePreviewContainer>
        )}
      </FormField>

      <FormField>
        <InputLabel style={{ marginBottom: 8 }}>
          Horário de Funcionamento
        </InputLabel>
        <InputRow>
          <Controller
            control={control}
            name="horarioFuncionamentoInicio"
            render={({ field, fieldState }) => (
              <>
                <TimePicker
                  sx={{ width: "50%" }}
                  label="Inicio"
                  value={field.value ? dayjs(field.value) : null}
                  onChange={(date) =>
                    field.onChange(date ? date.toDate() : null)
                  }
                />
                {fieldState.error?.message && (
                  <span style={{ color: "red", fontSize: "12px" }}>
                    {fieldState.error.message}
                  </span>
                )}
              </>
            )}
          />

          <Controller
            control={control}
            name="horarioFuncionamentoFinal"
            render={({ field, fieldState }) => (
              <>
                <TimePicker
                  sx={{ width: "50%" }}
                  label="Final"
                  value={field.value ? dayjs(field.value) : null}
                  onChange={(date) =>
                    field.onChange(date ? date.toDate() : null)
                  }
                />
                {fieldState.error?.message && (
                  <span style={{ color: "red", fontSize: "12px" }}>
                    {fieldState.error?.message}
                  </span>
                )}
              </>
            )}
          />
        </InputRow>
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
                color: theme.palette.primary.dark,
                "&.Mui-checked": {
                  color: theme.palette.primary.main, // Valor personalizado de primaryColorHover
                },
              }}
            />
          }
          label="UBS acessível para deficientes? "
        />
      </FormField>
    </>
  );
}
