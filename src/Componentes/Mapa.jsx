import { useEffect } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  ZoomControl,
  LayersControl,
  useMap,
} from "react-leaflet";

const googlePinIcon = L.divIcon({
  className: "custom-google-pin",
  html: `
    <svg width="34" height="44" viewBox="0 0 34 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="17" cy="41" rx="7" ry="2.5" fill="rgba(0,0,0,0.28)"/>
      <path d="M17 1C8.71573 1 2 7.71573 2 16C2 26.5 17 41 17 41C17 41 32 26.5 32 16C32 7.71573 25.2843 1 17 1Z" fill="#EA4335" stroke="#B31412" stroke-width="1.5"/>
      <circle cx="17" cy="16" r="5.5" fill="#811411"/>
    </svg>
  `,
  iconSize: [34, 44],
  iconAnchor: [17, 42],
  popupAnchor: [0, -38],
});

function RecenterMap({ coords }) {
  const map = useMap();

  useEffect(() => {
    const lat = Number(coords?.latitude);
    const lng = Number(coords?.longitude);

    if (
      Number.isFinite(lat) &&
      Number.isFinite(lng) &&
      lat >= -90 &&
      lat <= 90 &&
      lng >= -180 &&
      lng <= 180
    ) {
      map.flyTo([lat, lng], 16, { duration: 1.1 });
    }
  }, [coords, map]);

  return null;
}

/**
 * Componente de mapa estilo Google Maps usando camadas gratuitas sem token:
 * - Padrão: OpenStreetMap
 * - Satélite: Esri World Imagery
 */
export function Mapa({ coords }) {
  const lat = Number(coords?.latitude);
  const lng = Number(coords?.longitude);

  const temCoordenadaValida =
    Number.isFinite(lat) &&
    Number.isFinite(lng) &&
    lat >= -90 &&
    lat <= 90 &&
    lng >= -180 &&
    lng <= 180;

  return (
    <MapContainer
      center={temCoordenadaValida ? [lat, lng] : [-22.7606, -47.1542]}
      zoom={temCoordenadaValida ? 16 : 4}
      zoomControl={false}
      style={{ height: "100%", width: "100%", minHeight: "420px" }}
    >
      <ZoomControl position="bottomright" />

      <LayersControl position="bottomleft">
        <LayersControl.BaseLayer checked name="Mapa">
          <TileLayer
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
        </LayersControl.BaseLayer>

        <LayersControl.BaseLayer name="Satélite">
          <TileLayer
            url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
            attribution="Tiles &copy; Esri"
          />
        </LayersControl.BaseLayer>
      </LayersControl>

      {temCoordenadaValida && (
        <>
          <Marker position={[lat, lng]} icon={googlePinIcon}>
            <Popup>
              <div style={{ fontFamily: "Roboto, Arial, sans-serif", minWidth: "170px" }}>
                <strong style={{ display: "block", fontSize: "14px", marginBottom: "4px" }}>
                  Local Marcado
                </strong>
                <span style={{ display: "block", fontSize: "12px", color: "#5f6368" }}>
                  {lat.toFixed(6)}, {lng.toFixed(6)}
                </span>
                <a
                  href={`https://www.google.com/maps?q=${lat},${lng}`}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: "inline-block",
                    marginTop: "8px",
                    fontSize: "12px",
                    color: "#1a73e8",
                    fontWeight: 500,
                    textDecoration: "none",
                  }}
                >
                  Abrir no Google Maps ↗
                </a>
              </div>
            </Popup>
          </Marker>
          <RecenterMap coords={{ latitude: lat, longitude: lng }} />
        </>
      )}
    </MapContainer>
  );
}