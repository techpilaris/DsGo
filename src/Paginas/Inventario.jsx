import { useEffect, useState } from "react";

export function Inventario() {
  const [figurinhas, setFigurinhas] = useState([]);

  useEffect(() => {
    // Carrega o inventário salvo no localStorage ao abrir a página
    const armazenado = JSON.parse(localStorage.getItem("inventario")) || [];
    setFigurinhas(armazenado);
  }, []);

  const limparInventario = () => {
    // pede confirmação ao usuário
    if (!window.confirm("Deseja realmente limpar o inventário?")) return;

    // remove o item do localStorage
    localStorage.removeItem("inventario");

    // atualiza o estado local para refletir a limpeza na UI
    setFigurinhas([]);
  };


  return (
    <main className="conteiner">
      <section >
        <h2>Inventário</h2>
        <button
         className="sessao"
          onClick={limparInventario}
          aria-label="Limpar todas as figurinhas do inventário"
        >
          Limpar Inventário
        </button>
        {
          figurinhas.length === 0 ? (
            <p className="sessao">Sem Figurinhas ainda</p>
          ) : (
            <ul className="itens-grid">
              {figurinhas.map((f) => (
                <li key={f.id} >
                  <figure className="figurinha">
                    <img src={f.imagem} />
                    <figcaption>{f.nome}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>

          )
        }
      </section>
    </main>
  );
}
