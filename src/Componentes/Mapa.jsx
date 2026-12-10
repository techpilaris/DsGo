import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";

// Componente auxiliar para centralizar o mapa quando as coordenadas mudam
function RecenterMap({ coords }) {
  const map = useMap();
  if (coords.latitude && coords.longitude) {
    map.setView([coords.latitude, coords.longitude], 16); // 16 = zoom
  }
  return null;
}

export function Mapa({ coords }) {
  return (
    <MapContainer 
      center={[0, 0]} 
      zoom={2} 
      style={{ height: "400px", width: "100%" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      {coords.latitude && coords.longitude && (
        <>
          <Marker position={[coords.latitude, coords.longitude]}>
            <Popup>Você está aqui!</Popup>
          </Marker>
          <RecenterMap coords={coords} />
        </>
      )}
    </MapContainer>
  );
}
