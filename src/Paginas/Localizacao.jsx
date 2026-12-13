import { useState } from "react";
import { Mapa } from "../Componentes/Mapa";


/**
 * Página de GeoLocalização para aulas iniciais de React.
 * Permite digitar latitude e longitude ou obter a localização atual
 * com alta precisão (enableHighAccuracy) e renderizar no mapa gratuito.
 */
export function Localizacao() {
  const [latitudeInput, setLatitudeInput] = useState("");
  const [longitudeInput, setLongitudeInput] = useState("");
  const [coordenadasMapa, setCoordenadasMapa] = useState({
    latitude: null,
    longitude: null,
  });
  const [erro, setErro] = useState("");
  const [carregandoGps, setCarregandoGps] = useState(false);

  const validarEExibirCoordenadas = (latRaw, lngRaw) => {
    const lat = Number(String(latRaw).replace(",", ".").trim());
    const lng = Number(String(lngRaw).replace(",", ".").trim());

    if (!Number.isFinite(lat) || lat < -90 || lat > 90) {
      setErro("Informe uma latitude válida entre -90 e 90.");
      return;
    }

    if (!Number.isFinite(lng) || lng < -180 || lng > 180) {
      setErro("Informe uma longitude válida entre -180 e 180.");
      return;
    }

    setErro("");
    setCoordenadasMapa({ latitude: lat, longitude: lng });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    validarEExibirCoordenadas(latitudeInput, longitudeInput);
  };

  const usarLocalizacaoAtual = () => {
    if (!navigator.geolocation) {
      setErro("Seu navegador não suporta geolocalização.");
      return;
    }

    setErro("");
    setCarregandoGps(true);

    navigator.geolocation.getCurrentPosition(
      (posicao) => {
        const lat = posicao.coords.latitude.toFixed(6);
        const lng = posicao.coords.longitude.toFixed(6);

        setLatitudeInput(lat);
        setLongitudeInput(lng);
        setCoordenadasMapa({
          latitude: Number(lat),
          longitude: Number(lng),
        });
        setCarregandoGps(false);
      },
      (err) => {
        setCarregandoGps(false);
        setErro(
          `Não foi possível obter sua localização exata (${err.message}). Preencha latitude e longitude manualmente.`
        );
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  return (
    <section className="conteiner gmaps-layout">
      <div className="gmaps-wrapper">
        {/* Barra flutuante estilo Google Maps */}
        <div className="gmaps-search-card">
          <form onSubmit={handleSubmit} className="gmaps-form">
            <div className="gmaps-field">
              <label htmlFor="latitude">Latitude</label>
              <input
                id="latitude"
                type="text"
                inputMode="decimal"
                placeholder="Ex: -22.7606"
                value={latitudeInput}
                onChange={(e) => setLatitudeInput(e.target.value)}
                required
              />
            </div>

            <div className="gmaps-divider" aria-hidden="true" />

            <div className="gmaps-field">
              <label htmlFor="longitude">Longitude</label>
              <input
                id="longitude"
                type="text"
                inputMode="decimal"
                placeholder="Ex: -47.1542"
                value={longitudeInput}
                onChange={(e) => setLongitudeInput(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="gmaps-btn-primary"
              title="Pesquisar coordenadas no mapa"
            >
              Buscar
            </button>

            <button
              type="button"
              className="gmaps-btn-gps"
              onClick={usarLocalizacaoAtual}
              disabled={carregandoGps}
              title="Usar minha localização atual"
              aria-label="Usar minha localização atual"
            >
              {carregandoGps ? "..." : "◎"}
            </button>
          </form>

          {erro && <p className="gmaps-erro">{erro}</p>}
        </div>

        {/* Área do Mapa */}
        <div className="gmaps-canvas">
          <Mapa coords={coordenadasMapa} />
        </div>
      </div>
    </section>
  );
}