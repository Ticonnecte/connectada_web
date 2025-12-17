import { InputLabel, TextField } from "@mui/material";
import { ColorInputRow, FormField } from "../../styled";

interface ThemeFormProps {
  primaryMain: string;
  setPrimaryMain: (value: string) => void;

  primaryLight: string;
  setPrimaryLight: (value: string) => void;

  primaryDark: string;
  setPrimaryDark: (value: string) => void;

  secondaryMain: string;
  setSecondaryMain: (value: string) => void;

  secondaryLight: string;
  setSecondaryLight: (value: string) => void;

  secondaryDark: string;
  setSecondaryDark: (value: string) => void;
}

export function ThemeForm({
  primaryDark,
  primaryLight,
  primaryMain,
  secondaryDark,
  secondaryLight,
  secondaryMain,
  setPrimaryDark,
  setPrimaryLight,
  setPrimaryMain,
  setSecondaryDark,
  setSecondaryLight,
  setSecondaryMain,
}: ThemeFormProps) {
  return (
    <>
      <InputLabel style={{ marginBottom: 20, marginTop: 20 }}>
        Escolha as Cores Primárias:
      </InputLabel>

      <ColorInputRow>
        <FormField
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <InputLabel>Principal:</InputLabel>
          <input
            type="color"
            value={primaryMain}
            onChange={(e) => setPrimaryMain(e.target.value)}
            style={{
              width: 80,
              height: 60,
              border: "none",
              padding: 0,
              marginBottom: 6,
            }}
          />
          <TextField
            label="Cor"
            value={primaryMain}
            onChange={(e) => setPrimaryMain(e.target.value)}
          />
        </FormField>

        <FormField
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",

            justifyContent: "center",
          }}
        >
          <InputLabel>Dark:</InputLabel>
          <input
            type="color"
            value={primaryDark}
            onChange={(e) => setPrimaryDark(e.target.value)}
            style={{
              width: 80,
              height: 60,
              border: "none",
              padding: 0,
              marginBottom: 6,
            }}
          />
          <TextField
            label="Cor"
            value={primaryDark}
            onChange={(e) => setPrimaryDark(e.target.value)}
          />
        </FormField>

        <FormField
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <InputLabel>Light</InputLabel>
          <input
            type="color"
            value={primaryLight}
            onChange={(e) => setPrimaryLight(e.target.value)}
            style={{
              width: 80,
              height: 60,
              border: "none",
              padding: 0,
              marginBottom: 6,
            }}
          />
          <TextField
            label="Cor"
            value={primaryLight}
            onChange={(e) => setPrimaryLight(e.target.value)}
          />
        </FormField>
      </ColorInputRow>

      <InputLabel style={{ marginBottom: 20 }}>
        Escolha as Cores Secundárias
      </InputLabel>
      <ColorInputRow>
        <FormField
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <InputLabel>Principal</InputLabel>
          <input
            type="color"
            value={secondaryMain}
            onChange={(e) => setSecondaryMain(e.target.value)}
            style={{
              width: 80,
              height: 60,
              border: "none",
              padding: 0,
              marginBottom: 6,
            }}
          />
          <TextField
            label="Cor"
            value={secondaryMain}
            onChange={(e) => setSecondaryMain(e.target.value)}
          />
        </FormField>

        <FormField
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <InputLabel>Dark</InputLabel>
          <input
            type="color"
            value={secondaryDark}
            onChange={(e) => setSecondaryDark(e.target.value)}
            style={{
              width: 80,
              height: 60,
              border: "none",
              padding: 0,
              marginBottom: 6,
            }}
          />
          <TextField
            label="Cor"
            value={secondaryDark}
            onChange={(e) => setSecondaryDark(e.target.value)}
          />
        </FormField>

        <FormField
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <InputLabel>Light</InputLabel>
          <input
            type="color"
            value={secondaryLight}
            onChange={(e) => setSecondaryLight(e.target.value)}
            style={{
              width: 80,
              height: 60,
              border: "none",
              padding: 0,
              marginBottom: 6,
            }}
          />
          <TextField
            label="Cor"
            value={secondaryLight}
            onChange={(e) => setSecondaryLight(e.target.value)}
          />
        </FormField>
      </ColorInputRow>
    </>
  );
}
