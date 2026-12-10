// src/componentes/MapaEscola.jsx
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { locais } from "../Dados/locais";
import "leaflet/dist/leaflet.css";

export function MapaEscola({ alunoPos }) {
  return (
    <MapContainer
      center={[50, 50]}
      zoom={3}
      style={{ height: "500px", width: "100%" }}
    >
      {/* TileLayer usa OpenStreetMap (pode trocar por imagem da escola com ImageOverlay) */}
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; OpenStreetMap contributors'
      />

      {/* Marcadores dos locais da escola */}
      {locais.map((local, index) => (
        <Marker key={index} position={local.coords}>
          <Popup>
            <strong>{local.nome}</strong>
            <br />
            {local.descricao}
          </Popup>
        </Marker>
      ))}

      {/* Marcador do aluno */}
      <Marker position={alunoPos}>
        <Popup>Você está aqui!</Popup>
      </Marker>
    </MapContainer>
  );
}
