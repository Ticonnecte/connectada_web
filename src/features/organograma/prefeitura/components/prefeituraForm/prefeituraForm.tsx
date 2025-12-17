import { InputLabel } from "@mui/material";
import { FormInput as Input } from "../../../../../components/inputForm/inputForm";
import { X } from "lucide-react";
import { Controller } from "react-hook-form";
import {
  FormField,
  ImagePreviewContainer,
  ImagePreview,
  RemoveImageButton,
} from "../../styled";
import { Prediction } from "../../../../../model/endereco/PredictionDto";
import { useAppDispatch } from "../../../../../app/store/hooks";
import { actions } from "../../../../../app/store/rootReducer";

interface PrefeituraProps {
  id: string | undefined;
  control: any;

  logoHeader: File | null;
  setLogoHeader: (value: File | null) => void;
  logoHeaderPreview: string | null;
  setLogoHeaderPreview: (value: string | null) => void;

  logoHorizontal: File | null;
  setLogoHorizontal: (value: File | null) => void;
  logoHorizontalPreview: string | null;
  setLogoHorizontalPreview: (value: string | null) => void;

  logoVertical: File | null;
  setLogoVertical: (value: File | null) => void;
  logoVerticalPreview: string | null;
  setLogoVerticalPreview: (value: string | null) => void;

  searchAutoCompleteAddress: string;
  setSearchAutoCompleteAddress: (value: string) => void;

  setPredictions: (value: Prediction[]) => void;
  predictions: Prediction[];

  endereco: string;
  setEndereco: (value: string) => void;

  showPredictions: boolean;
  setShowPredictions: (value: boolean) => void;
}

export function PrefeituraForm({
  control,
  logoHeaderPreview,
  logoHorizontalPreview,
  logoVerticalPreview,
  predictions,
  searchAutoCompleteAddress,
  setEndereco,
  setLogoHeader,
  setLogoHeaderPreview,
  setLogoHorizontal,
  setLogoHorizontalPreview,
  setLogoVertical,
  setLogoVerticalPreview,
  setSearchAutoCompleteAddress,
  setShowPredictions,
  showPredictions,
  id,
}: PrefeituraProps) {
  const dispatch = useAppDispatch();

  //Função ao selecionar um endereço
  const handleSelect = (option: Prediction) => {
    setSearchAutoCompleteAddress(option.fullAddress);
    setEndereco(option.googleMapsPlaceId);
    setShowPredictions(false);
  };

  //Function para Imagens
  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: "header" | "horizontal" | "vertical"
  ) => {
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

          switch (type) {
            case "header":
              setLogoHeader(file);
              setLogoHeaderPreview(preview);
              break;
            case "horizontal":
              setLogoHorizontal(file);
              setLogoHorizontalPreview(preview);
              break;
            case "vertical":
              setLogoVertical(file);
              setLogoVerticalPreview(preview);
              break;
          }
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = (type: "header" | "horizontal" | "vertical") => {
    switch (type) {
      case "header":
        setLogoHeader(null);
        setLogoHeaderPreview(null);
        break;
      case "horizontal":
        setLogoHorizontal(null);
        setLogoHorizontalPreview(null);
        break;
      case "vertical":
        setLogoVertical(null);
        setLogoVerticalPreview(null);
        break;
    }
  };

  return (
    <>
      <FormField style={{ marginTop: "16px" }}>
        <Controller
          render={({ field, fieldState }) => (
            <Input
              inputWidth="100%"
              label="Nome"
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
              label="Domínio"
              disabled={id !== "new"}
              maxLength={50}
              errors={fieldState.error?.message}
              {...field}
            />
          )}
          name="dominio"
          control={control}
        />
      </FormField>

      <FormField>
        <div style={{ position: "relative" }}>
          <Input
            label="Endereço da Prefeitura"
            type="text"
            value={searchAutoCompleteAddress}
            onFocus={() =>
              searchAutoCompleteAddress && setShowPredictions(true)
            }
            onChange={(e) => setSearchAutoCompleteAddress(e.target.value)}
            required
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
        <InputLabel>Logo da Header:</InputLabel>
        <Input
          type="file"
          accept="image/png, image/jpeg"
          onChange={(e) => handleFileChange(e, "header")}
          required={id === "new"}
        />
        {logoHeaderPreview && (
          <ImagePreviewContainer>
            <ImagePreview src={logoHeaderPreview} alt="Preview Logo Header" />
            <RemoveImageButton
              onClick={() => handleRemoveImage("header")}
              title="Remover imagem"
            >
              ×
            </RemoveImageButton>
          </ImagePreviewContainer>
        )}
      </FormField>

      <FormField>
        <InputLabel>Logo Horizontal:</InputLabel>
        <Input
          type="file"
          accept="image/png, image/jpeg"
          onChange={(e) => handleFileChange(e, "horizontal")}
          required={id === "new"}
        />
        {logoHorizontalPreview && (
          <ImagePreviewContainer>
            <ImagePreview
              src={logoHorizontalPreview}
              alt="Preview Logo Header"
            />
            <RemoveImageButton
              onClick={() => handleRemoveImage("horizontal")}
              title="Remover imagem"
              // disabled={loading}
            >
              ×
            </RemoveImageButton>
          </ImagePreviewContainer>
        )}
      </FormField>

      <FormField>
        <InputLabel>Logo Vertical:</InputLabel>
        <Input
          type="file"
          accept="image/png, image/jpeg"
          onChange={(e) => handleFileChange(e, "vertical")}
          required={id === "new"}
        />
        {logoVerticalPreview && (
          <ImagePreviewContainer>
            <ImagePreview src={logoVerticalPreview} alt="Preview Logo Header" />
            <RemoveImageButton
              onClick={() => handleRemoveImage("vertical")}
              title="Remover imagem"
              // disabled={loading}
            >
              <X size={16} color="black" />
            </RemoveImageButton>
          </ImagePreviewContainer>
        )}
      </FormField>
    </>
  );
}
