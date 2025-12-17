import { Stack, LinearProgress, Box, Typography } from "@mui/material";
import { EnqueteResultadoDto } from "../../../../../model/comunicacao/enquete/enqueteResultadoDto";
import { Label } from "../../styled";
import { useTheme } from "@mui/material/styles";

interface Props {
  data: EnqueteResultadoDto;
}

export function EnqueteResultado({ data }: Props) {
  const theme = useTheme();

  return (
    <Box width={400}>
      <Stack spacing={2}>
        <h1>Repostas:</h1>

        {data.resultado.map((opcao) => {
          const porcentagem =
            data.totalVotos > 0 ? (opcao.qtdeVotos / data.totalVotos) * 100 : 0;

          return (
            <Box key={opcao.opcaoIdx}>
              <Label>{opcao.texto}</Label>

              <Box display="flex" alignItems="center">
                <Box flex={1} mr={1}>
                  <LinearProgress
                    variant="determinate"
                    value={porcentagem}
                    sx={{
                      height: 10,
                      borderRadius: 5,
                      "& .MuiLinearProgress-bar": {
                        backgroundColor: `${theme.palette.primary.main}`,
                      },
                      backgroundColor: "#e0e0e0",
                    }}
                  />
                </Box>
                <Typography variant="body2" sx={{ minWidth: 35 }}>
                  {porcentagem.toFixed(0)}%
                </Typography>
              </Box>
            </Box>
          );
        })}

        <Label>Total de votos: {data.totalVotos}</Label>
      </Stack>
    </Box>
  );
}
