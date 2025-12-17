import { Box } from "@mui/material";
import { GoogleMap, Marker, useJsApiLoader } from "@react-google-maps/api";

interface Props {
  lat: number;
  lng: number;
}

export default function DialogoMap({ lat, lng }: Props) {
  const coordinates = { lat, lng };

  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: "AIzaSyBZI1vGDUEzJF_2vudSeIUQenrCtKqsG5U",
  });

  if (loadError) return <div>Erro ao carregar o mapa</div>;
  if (!isLoaded) return <div>Carregando mapa...</div>;

  return (
    <Box sx={{ width: "100%", height: "400px" }}>
      <GoogleMap
        mapContainerStyle={{ width: "100%", height: "100%" }}
        center={coordinates}
        zoom={12}
      >
        <Marker position={coordinates} />
      </GoogleMap>
    </Box>
  );
}
