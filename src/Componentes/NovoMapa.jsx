import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

export function NovoMapa() {
  const [posicao, setPosicao] = useState(null);
  const tesouro = { nome: "Biblioteca", lat: -23.56789, lon: -46.65432 };
  const [mensagem, setMensagem] = useState("Procure o tesouro...");

  // Ícones personalizados
  const jogadorIcon = L.icon({
    iconUrl: "https://cdn-icons-png.flaticon.com/512/854/854878.png",
    iconSize: [40, 40],
  });
  
  const tesouroIcon = L.icon({
    iconUrl: "https://cdn-icons-png.flaticon.com/512/616/616490.png",
    iconSize: [40, 40],
  });

  // Obter localização atual
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        const coords = {
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        };
        setPosicao(coords);

        const distancia = Math.sqrt(
          (coords.latitude - tesouro.lat) ** 2 +
          (coords.longitude - tesouro.lon) ** 2
        );

        if (distancia < 0.0005) {
          setMensagem("🏆 Você encontrou o tesouro na Biblioteca!");
        }
      });
    }
  }, []);

  if (!posicao) return <p>Carregando sua localização...</p>;

  return (
    <section className="mapa-localizacao">
      <h2>🗺️ Caça ao Tesouro Digital</h2>
      <p>{mensagem}</p>

      <MapContainer
        center={[tesouro.lat, tesouro.lon]}
        zoom={18}
        style={{ height: "70vh", width: "100%", borderRadius: "12px" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Jogador */}
        <Marker
          position={[posicao.latitude, posicao.longitude]}
          icon={jogadorIcon}
        >
          <Popup>Você está aqui 📍</Popup>
        </Marker>

        {/* Tesouro */}
        <Marker position={[tesouro.lat, tesouro.lon]} icon={tesouroIcon}>
          <Popup>{tesouro.nome}</Popup>
        </Marker>
      </MapContainer>
    </section>
  );
}
