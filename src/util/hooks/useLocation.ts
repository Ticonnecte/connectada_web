import { useState, useEffect } from "react";

interface LocationError {
  message: string;
  code: number;
}

export function useLocation() {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(
    null
  );
  const [error, setError] = useState<LocationError | null>(null);

  useEffect(() => {
    let watchId: number;

    if (!navigator.geolocation) {
      setError({
        message: "Geolocalização não é suportada pelo navegador.",
        code: 0,
      });
      return;
    }

    watchId = navigator.geolocation.watchPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      (err) => {
        let errorMessage = "Erro desconhecido ao obter localização.";
        if (err.code === err.PERMISSION_DENIED) {
          errorMessage = "Permissão de localização negada.";
        } else if (err.code === err.POSITION_UNAVAILABLE) {
          errorMessage = "Localização indisponível.";
        } else if (err.code === err.TIMEOUT) {
          errorMessage = "Tempo limite ao tentar obter localização.";
        }

        setError({
          message: errorMessage,
          code: err.code,
        });
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );

    return () => {
      if (watchId) {
        navigator.geolocation.clearWatch(watchId);
      }
    };
  }, []);

  return { location, error };
}
