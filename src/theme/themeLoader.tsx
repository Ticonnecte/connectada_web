import { createTheme, ThemeProvider } from "@mui/material/styles";
import { useEffect, useState } from "react";

export function ThemeLoader({
  tenant,
  children,
}: {
  tenant: string;
  children: React.ReactNode;
}) {
  const [theme, setTheme] = useState<
    import("@mui/material/styles").Theme | undefined
  >(undefined);

  // useEffect(() => {
  //   fetch(`tenants/${tenant}/theme.json`)
  //     .then((dataB) => console.log(JSON.parse()))
  //     .then((response) => response.json())
  //     .then((data) => setTheme(createTheme(data)))
  //     .catch(() => setTheme(createTheme())); // Usa um tema padrão se houver erro
  // }, [tenant]);

  useEffect(() => {
    if (tenant) {
      fetch(`tenants/${tenant}/theme.json`)
        .then((response) => {
          if (!response.ok) {
            throw new Error("Erro ao buscar o theme.json");
          }
          return response.json();
        })
        .then((data) => {
          console.log("📦 Tema carregado:", data); // Aqui o conteúdo do response será exibido no console
          setTheme(createTheme(data));
        })
        .catch((error) => {
          console.error("❌ Erro ao carregar tema:", error);
          setTheme(createTheme());
        });
    }
  }, [tenant]);

  if (theme === undefined || theme === null) {
    return null;
  }

  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
