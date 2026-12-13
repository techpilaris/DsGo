import { useState, useEffect } from "react";
import { Mapa } from "../Componentes/Mapa";

export function GeolocalizacaoMapa() {
  const [coordenadas, setCoordenadas] = useState({ latitude: null, longitude: null });
  const [erro, setErro] = useState(null);

  useEffect(() => {
    function sucesso(pos) {
      const { latitude, longitude } = pos.coords;
      setCoordenadas({ latitude, longitude });
    }

    function falha(err) {
      setErro(err.message);
    }

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(sucesso, falha);
    } else {
      setErro("Geolocalização não é suportada pelo seu navegador");
    }
  }, []);

  return (
    <div className="conteiner">
      <h2>Minha Localização no Mapa</h2>
      {erro && <p>{erro}</p>}
      <Mapa coords={coordenadas} />
    </div>
  );
}
