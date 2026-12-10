import { useState, useEffect } from "react";
import { Mapa } from "../Componentes/Mapa";

export function GeolocalizacaoMapa() {
  const [coordenadas, setCoordenadas] = useState({ latitude: null, longitude: null });
  const [cidadeAtual, setCidadeAtual] = useState("");
  const [destino, setDestino] = useState("");
  const [rota, setRota] = useState(null);
  const [erro, setErro] = useState(null);
  const [carregandoRota, setCarregandoRota] = useState(false);

  const obterLocalizacao = () => {
    setErro(null);
    if (!navigator.geolocation) {
      setErro("Geolocalização não é suportada pelo seu navegador");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        setCoordenadas({ latitude, longitude });

        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
          );
          const data = await res.json();
          const cidade =
            data?.address?.city ||
            data?.address?.town ||
            data?.address?.village ||
            "Local atual";
          setCidadeAtual(cidade);
        } catch {
          setCidadeAtual("");
        }
      },
      (err) => setErro(err.message),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  useEffect(() => {
    obterLocalizacao();
  }, []);

  const calcularRotaGratuita = async (e) => {
    e.preventDefault();
    setErro(null);
    setRota(null);

    if (!coordenadas.latitude || !coordenadas.longitude) {
      setErro("Aguarde a obtenção da sua latitude e longitude.");
      return;
    }
    if (!destino.trim()) {
      setErro("Informe um endereço de destino.");
      return;
    }

    setCarregandoRota(true);
    try {
      const consulta = encodeURIComponent(destino.trim());
      const geoRes = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${consulta}`,
        { headers: { Accept: "application/json" } }
      );
      const geoData = await geoRes.json();

      if (!Array.isArray(geoData) || geoData.length === 0) {
        throw new Error("Endereço de destino não encontrado.");
      }

      const destLat = parseFloat(geoData[0].lat);
      const destLon = parseFloat(geoData[0].lon);

      const osrmRes = await fetch(
        `https://router.project-osrm.org/route/v1/driving/${coordenadas.longitude},${coordenadas.latitude};${destLon},${destLat}?overview=false`
      );
      const osrmData = await osrmRes.json();

      if (!osrmData.routes || osrmData.routes.length === 0) {
        throw new Error("Não foi possível calcular a rota.");
      }

      const trajeto = osrmData.routes[0];
      setRota({
        nomeDestino: geoData[0].display_name,
        latDestino: destLat.toFixed(5),
        lonDestino: destLon.toFixed(5),
        distanciaKm: (trajeto.distance / 1000).toFixed(2),
        duracaoMin: Math.ceil(trajeto.duration / 60),
      });
    } catch (err) {
      setErro(err.message);
    } finally {
      setCarregandoRota(false);
    }
  };

  return (
    <div className="conteiner">
      <h2>Minha Localização e Rota</h2>

      <div className="dados-geo">
        <p>
          <strong>Latitude:</strong>{" "}
          {coordenadas.latitude !== null ? coordenadas.latitude.toFixed(5) : "Carregando..."}
        </p>
        <p>
          <strong>Longitude:</strong>{" "}
          {coordenadas.longitude !== null ? coordenadas.longitude.toFixed(5) : "Carregando..."}
        </p>
        {cidadeAtual && (
          <p>
            <strong>Cidade:</strong> {cidadeAtual}
          </p>
        )}
        <button type="button" onClick={obterLocalizacao}>
          Atualizar Localização
        </button>
      </div>

      {erro && (
        <p className="error" role="alert">
          {erro}
        </p>
      )}

      <form onSubmit={calcularRotaGratuita} className="formulario-rota">
        <label htmlFor="destino-rota">Endereço de destino:</label>
        <input
          id="destino-rota"
          type="text"
          className="caixaTexto"
          placeholder="Ex.: Praça da Sé, São Paulo"
          value={destino}
          onChange={(e) => setDestino(e.target.value)}
        />
        <button type="submit" disabled={carregandoRota}>
          {carregandoRota ? "Calculando rota..." : "Traçar Rota (Gratuito)"}
        </button>
      </form>

      {rota && (
        <section className="resumo-rota" role="status" aria-label="Detalhes da rota">
          <h3>Rota Calculada</h3>
          <p>
            <strong>Destino:</strong> {rota.nomeDestino}
          </p>
          <p>
            <strong>Coordenadas:</strong> {rota.latDestino}, {rota.lonDestino}
          </p>
          <p>
            <strong>Distância:</strong> {rota.distanciaKm} km
          </p>
          <p>
            <strong>Tempo estimado:</strong> {rota.duracaoMin} min
          </p>
        </section>
      )}

      <Mapa coords={coordenadas} />
    </div>
  );
}