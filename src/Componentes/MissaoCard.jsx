export function MissaoCard({ missao, onIniciarMissao }) {
  // lê inventário do localStorage sempre que renderiza
  const inventario = JSON.parse(localStorage.getItem("inventario")) || [];
  const concluida = inventario.some((f) => f.id === missao.id);

  return (
    <article
      className="missao-card"
      tabIndex="0"
      aria-labelledby={`missao-titulo-${missao.id}`}
    >
      <div className="missao-conteudo">
        <h3 id={`missao-titulo-${missao.id}`} className="conteudo">
          {missao.titulo}
        </h3>

        <p>{missao.missao}</p>

        <button
          className="button"
          onClick={() => onIniciarMissao(missao)}
          disabled={concluida}
          aria-disabled={concluida}
        >
          {concluida ? "Concluída" : "Iniciar Missão"}
        </button>
      </div>
    </article>
  );
}
