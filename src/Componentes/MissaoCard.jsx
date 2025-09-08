export function MissaoCard({ missao, onIniciarMissao }) {
  return (

    <article
      className="missao-card"
      tabIndex="0"
      aria-labelledby={`missao-titulo-${missao.id}`}
    >
      <div className="missao-icone-container">

      </div>

      <div className="missao-conteudo">
        <h3 id={`missao-titulo-${missao.id}`} className="conteudo">{missao.titulo}</h3>

        <p>{missao.descricao}</p>
        <button className="button" onClick={() => onIniciarMissao(missao)}>
            Iniciar Missão
        </button>
      </div>
    </article>
  );
}