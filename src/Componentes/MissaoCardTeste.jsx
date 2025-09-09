export function MissaoCardTeste({ missao, onIniciarMissao }) {
  return (
    <article className='missao-card'>
      <h3 id={missao.id}>{missao.titulo}</h3>
      <p>{missao.missao}</p>
      <button onClick={() => onIniciarMissao(missao)}>Iniciar Missão</button>
    </article>
  )
}
