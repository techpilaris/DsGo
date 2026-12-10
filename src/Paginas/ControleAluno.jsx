// src/componentes/ControleAluno.jsx
export function ControleAluno({ mover }) {
  return (
    <div style={{ marginTop: "1rem" }}>
      <h3>Controle do Aluno</h3>
      <button onClick={() => mover("cima")}>⬆️ Cima</button>
      <button onClick={() => mover("baixo")}>⬇️ Baixo</button>
      <button onClick={() => mover("esquerda")}>⬅️ Esquerda</button>
      <button onClick={() => mover("direita")}>➡️ Direita</button>
    </div>
  );
}
