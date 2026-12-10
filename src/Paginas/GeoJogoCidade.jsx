import { useState } from "react";

export function GeoJogoCidade() {
  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);
  const [local, setLocal] = useState("");
  const [erro, setErro] = useState(null);

  async function pegarLocalizacao() {
    if (!navigator.geolocation) {
      setErro("Seu navegador não suporta geolocalização.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (posicao) => {
        const lat = posicao.coords.latitude;
        const lon = posicao.coords.longitude;

        setLatitude(lat);
        setLongitude(lon);
        setErro(null);

        try {
          // Faz uma consulta reversa (latitude → cidade)
          const resposta = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`
          );
          const dados = await resposta.json();

          const cidade =
            dados.address.city ||
            dados.address.town ||
            dados.address.village ||
            "Local desconhecido";

          const pais = dados.address.country || "";
          setLocal(`${cidade}, ${pais}`);
        } catch {
          setLocal("Não foi possível determinar a cidade.");
        }
      },
      (erro) => {
        setErro("Erro ao obter localização: " + erro.message);
      }
    );
  }

  return (
    <main className="conteiner">
      <h2>Onde está você?</h2>

      <button onClick={pegarLocalizacao}>
        Descobrir minha localização
      </button>

      {erro && <p style={{ color: "red" }}>{erro}</p>}

      {latitude && longitude ? (
        <section className="sessao">
          <p>
             <strong>Latitude:</strong> {latitude.toFixed(5)} <br />
             <strong>Longitude:</strong> {longitude.toFixed(5)}
          </p>
          <p className="mensagem">
             <strong>Você está em:</strong> {local}
          </p>
        </section>
      ) : (
        <p>Clique no botão para descobrir onde você está!</p>
      )}
    </main>
  );
}
