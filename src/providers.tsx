import { ReactNode, useEffect, useState } from "react";
import { Provider } from "react-redux";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { store } from "./app/store/store";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { CssBaseline } from "@mui/material";
import { AppNotification } from "./components/notification";
import { ThemeLoader } from "./theme/themeLoader";
import LocalStorageService from "./services/app/localStorageService";

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  const [tenantParam, setTenantParam] = useState<string>("");

  //Captura do TenantID no localhost
  // const tenantId = window.location.search.split("=")[1];

  //Captura do TenantID para produção (captura pelo domínio)
  //TODO
  useEffect(() => {
    const url = window.location.hostname.split(".");
    const dominioUrl = url.length > 1 ? url[0] : "machados"; // padrão
    setTenantParam(dominioUrl);
    async function getTenantId() {
      try {
        const response = await fetch(`tenants/${dominioUrl}/config.json`);
        if (!response.ok)
          throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();

        if (
          !LocalStorageService.contains("tenant") ||
          (data.tenantId &&
            LocalStorageService.getItem("tenant") !== data.tenantId)
        ) {
          LocalStorageService.setItem("tenant", data.tenantId);
        }

        if (
          !LocalStorageService.contains("tenantName") ||
          (dominioUrl &&
            LocalStorageService.getItem("tenantName") !== dominioUrl)
        ) {
          LocalStorageService.setItem("tenantName", dominioUrl);
        }
      } catch (error) {
        console.error("Erro ao buscar config.json:", error);
      }
    }

    getTenantId();
  }, []);

  if (!tenantParam) {
    // Enquanto carrega o tenantId será exibido isso
    //TODO Pode-se colocar um loading
    return <div>Carregando tema...</div>;
  }

  return (
    <Provider store={store}>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <ThemeLoader tenant={tenantParam}>
          <AppNotification />
          <CssBaseline />
          {children}
        </ThemeLoader>
      </LocalizationProvider>
    </Provider>
  );
}
