import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { redesSociaisSchema, redesSociaisType } from "./schema";
import {
  ButtonsContainer,
  CloseButton,
  FormContainer,
  FormField,
  InputRow,
  SubmitButton,
} from "./styled";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAppDispatch } from "../../../app/store/hooks";
import { actions } from "../../../app/store/rootReducer";
import { RedesSociaisDto } from "../../../model/minhaCidade/redesSociais/redesSociaisDto";
import { SquareArrowOutUpRight } from "lucide-react";
import { CircularProgress, useTheme } from "@mui/material";
import { LoadingContainer } from "../../../components/boardPanel/styled";
import { FormInput as Input } from "../../../components/inputForm/inputForm";
import { ApiError } from "../../../services/app/types.ts/error";

export function RedesSociais() {
  const theme = useTheme();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState<boolean>(false);

  //UseEffect para capturar e exibir os links já salvos
  useEffect(() => {
    async function getRedesSociais() {
      try {
        const response = await dispatch(actions.wa.getRedesSociais({}));
        const data = response.payload as RedesSociaisDto;
        reset({
          facebook: data.facebook ?? "",
          instagram: data.instagram ?? "",
          site: data.site ?? "",
          youtube: data.youtube ?? "",
        });
      } catch (Error: any) {
        console.log("Ocorreu um erro ao tentar carregar dados: ", Error);
      }
    }

    getRedesSociais();
  }, []);

  const onSubmit = async (data: redesSociaisType) => {
    setLoading(true);
    try {
      const payload: RedesSociaisDto = {
        facebook: data.facebook,
        instagram: data.instagram,
        site: data.site,
        youtube: data.youtube,
      };
      let response = await dispatch(
        actions.wa.putRedesSociais({ data: payload })
      );
      if (!(response.payload instanceof ApiError)) {
        goBack();
      }
    } catch (Error: any) {
      console.log("Ocorreu um erro: ", Error);
    } finally {
      setLoading(false);
    }
  };

  const goBack = () => {
    navigate("/");
  };

  const {
    handleSubmit,
    reset,
    control,
    watch,
    formState: {},
  } = useForm<redesSociaisType>({
    resolver: zodResolver(redesSociaisSchema),
    defaultValues: {
      facebook: "",
      instagram: "",
      site: "",
      youtube: "",
    },
  });

  const youtube = watch("youtube");
  const instagram = watch("instagram");
  const facebook = watch("facebook");
  const site = watch("site");

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <FormContainer>
        <h1 style={{ marginBottom: 10 }}>Redes Sociais</h1>

        <FormField>
          <InputRow>
            <Controller
              render={({ field, fieldState }) => (
                <Input
                  inputWidth="100%"
                  label="Facebook"
                  errors={fieldState.error?.message}
                  {...field}
                />
              )}
              name="facebook"
              control={control}
            />
            <SquareArrowOutUpRight
              style={{ cursor: "pointer" }}
              size={26}
              onClick={() => {
                if (facebook) {
                  window.open(facebook, "_blank", "noopener,noreferrer");
                }
              }}
            />
          </InputRow>
        </FormField>

        <FormField>
          <InputRow>
            <Controller
              render={({ field, fieldState }) => (
                <Input
                  inputWidth="100%"
                  label="Instagram"
                  errors={fieldState.error?.message}
                  {...field}
                />
              )}
              name="instagram"
              control={control}
            />
            <SquareArrowOutUpRight
              style={{ cursor: "pointer" }}
              size={26}
              onClick={() => {
                if (instagram) {
                  window.open(instagram, "_blank", "noopener,noreferrer");
                }
              }}
            />
          </InputRow>
        </FormField>

        <FormField>
          <InputRow>
            <Controller
              render={({ field, fieldState }) => (
                <Input
                  inputWidth="100%"
                  label="Youtube"
                  errors={fieldState.error?.message}
                  {...field}
                />
              )}
              name="youtube"
              control={control}
            />
            <SquareArrowOutUpRight
              style={{ cursor: "pointer" }}
              size={26}
              onClick={() => {
                if (youtube) {
                  window.open(youtube, "_blank", "noopener,noreferrer");
                }
              }}
            />
          </InputRow>
        </FormField>

        <FormField>
          <InputRow>
            <Controller
              render={({ field, fieldState }) => (
                <Input
                  inputWidth="100%"
                  label="Site"
                  errors={fieldState.error?.message}
                  {...field}
                />
              )}
              name="site"
              control={control}
            />
            <SquareArrowOutUpRight
              style={{ cursor: "pointer" }}
              size={26}
              onClick={() => {
                if (site) {
                  window.open(site, "_blank", "noopener,noreferrer");
                }
              }}
            />
          </InputRow>
        </FormField>
      </FormContainer>

      <ButtonsContainer>
        <CloseButton theme={theme} onClick={() => goBack()} type="button">
          Fechar
        </CloseButton>
        <SubmitButton theme={theme} type="submit">
          {loading && (
            <LoadingContainer>
              <CircularProgress
                sx={{ color: theme.palette.primary.contrastText }}
                size={20}
              />
            </LoadingContainer>
          )}

          {!loading && "Salvar"}
        </SubmitButton>
      </ButtonsContainer>
    </form>
  );
}
