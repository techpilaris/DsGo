import { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Polyline, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

export function Jogo1() {
  const [posicao, setPosicao] = useState(null);
  const [mostrarRota, setMostrarRota] = useState(false);
  const [mensagem, setMensagem] = useState("🕵️‍♀️ Onde o professor Dorival gosta de correr?");
  
  // Coordenadas do destino (Parque Taquaral)
  const destino = { nome: "Parque Taquaral", lat: -22.87501726778686, lon: -47.052148687943784 };

  // Ícones personalizados
  const jogadorIcon = L.icon({
    iconUrl: "https://cdn-icons-png.flaticon.com/512/854/854878.png",
    iconSize: [40, 40],
  });
  const destinoIcon = L.icon({
    iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
    iconSize: [40, 40],
  });

  // Obter localização atual
  useEffect(() => {
    navigator.geolocation.getCurrentPosition((pos) => {
      setPosicao({
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude,
      });
    });
  }, []);

  if (!posicao) return <p>Carregando sua localização...</p>;

  // Ponto central para mostrar os dois lugares
  const centro = [
    (posicao.latitude + destino.lat) / 2,
    (posicao.longitude + destino.lon) / 2,
  ];

  // Linha entre jogador e destino
  const rota = [
    [posicao.latitude, posicao.longitude],
    [destino.lat, destino.lon],
  ];

  return (
    <section className="localizacao">
      <h2>Missão 1️⃣: Encontre o local secreto!</h2>
      <p>{mensagem}</p>

      <MapContainer
        center={centro}
        zoom={13}
        style={{ height: "70vh", width: "100%", borderRadius: "12px" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Marcador do jogador */}
        <Marker position={[posicao.latitude, posicao.longitude]} icon={jogadorIcon}>
          <Popup>Você está aqui 📍</Popup>
        </Marker>

        {/* Marcador do destino */}
        <Marker position={[destino.lat, destino.lon]} icon={destinoIcon}>
          <Popup>{destino.nome}</Popup>
        </Marker>

        {/* Linha ligando os dois pontos */}
        {mostrarRota && (
          <Polyline positions={rota} pathOptions={{ color: "blue", weight: 5, opacity: 0.7 }} />
        )}
      </MapContainer>

      <button onClick={() => setMostrarRota(true)}>Mostrar rota até o destino</button>
    </section>
  );
}
