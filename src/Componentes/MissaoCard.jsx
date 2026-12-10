
  export function MissaoCard({ missao, onIniciarMissao, concluida }) {
    //Se a prop concluida não foi passada, checa no localStorage
    const inventario = JSON.parse(localStorage.getItem("inventario")) || [];
    const concluidaLocal = inventario.some((f) => f.id === missao.id);

    // Valor final da flag concluida (prioridade para a prop)
    const isConcluida = concluida !== undefined ? concluida : concluidaLocal;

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
            disabled={isConcluida}
            aria-disabled={isConcluida}
            aria-label={isConcluida ? `Missão ${missao.titulo} concluída` : `Iniciar missão ${missao.titulo}`}
          >
            {isConcluida ? "Concluída" : "Iniciar Missão"}
          </button>
        </div>
      </article>
    );
  }
