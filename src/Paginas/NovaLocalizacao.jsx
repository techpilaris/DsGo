import { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

export function NovaLocalizacao() {
  // Estado da posição atual do jogador
  const [posicao, setPosicao] = useState(null);

  // Mensagem exibida ao jogador
  const [mensagem, setMensagem] = useState("Vá até o tesouro escondido!");

  // Coordenadas do tesouro (exemplo dentro da escola)
  const tesouro = { nome: "Biblioteca", lat: -22.91407, lon: -47.06828 };

  // Ícones personalizados
  const jogadorIcon = L.icon({
    iconUrl: "https://cdn-icons-png.flaticon.com/512/854/854878.png",
    iconSize: [40, 40],
  });

  const tesouroIcon = L.icon({
    iconUrl: "https://cdn-icons-png.flaticon.com/512/616/616490.png",
    iconSize: [40, 40],
  });

  // Função para obter a localização atual
  function obterLocalizacao() {
    if (!navigator.geolocation) {
      setMensagem("Seu navegador não suporta geolocalização.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = {
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        };
        setPosicao(coords);

        // Calcula a distância simples entre jogador e tesouro
        const distancia = Math.sqrt(
          (coords.latitude - tesouro.lat) ** 2 +
          (coords.longitude - tesouro.lon) ** 2
        );

        if (distancia < 0.0005) {
          setMensagem("🏆 Você encontrou o tesouro na Biblioteca!");
        } else {
          setMensagem("Continue procurando o tesouro...");
        }
      },
      () => {
        setMensagem("Erro ao obter localização. Verifique as permissões.");
      }
    );
  }

  // Atualiza a posição automaticamente ao carregar a página
  useEffect(() => {
    obterLocalizacao();
  }, []);

  // Se ainda não tem posição, mostra mensagem de carregamento
  if (!posicao)
    return (
      <section className="localizacao">
        <h2>Caça ao Tesouro Digital</h2>
        <p>Carregando sua localização...</p>
        <button onClick={obterLocalizacao}>Tentar novamente</button>
      </section>
    );

  return (
    <section className="conteiner">
      <h2>Caça ao Tesouro Digital</h2>

      <div className="painel">
        <p>{mensagem}</p>

        <p>
          Sua posição: {posicao.latitude.toFixed(5)},{" "}
          {posicao.longitude.toFixed(5)}
        </p>

        <button onClick={obterLocalizacao}>Atualizar localização</button>

        <MapContainer
          center={[posicao.latitude, posicao.longitude]}
          zoom={18}
          style={{ height: "50vh", width: "100%", borderRadius: "12px", marginTop: "1rem" }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* Marcador do jogador */}
          <Marker
            position={[posicao.latitude, posicao.longitude]}
            icon={jogadorIcon}
          >
            <Popup>Você está aqui </Popup>
          </Marker>

          {/* Marcador do tesouro */}
          <Marker position={[tesouro.lat, tesouro.lon]} icon={tesouroIcon}>
            <Popup>{tesouro.nome}</Popup>
          </Marker>
        </MapContainer>
      </div>
    </section>
  );
}
