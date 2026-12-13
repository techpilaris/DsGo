import { useState } from "react";
import { Link } from "react-router-dom";
import { obterMissoes } from "../Dados/dadosMissao";
import { MissaoCard } from "../Componentes/MissaoCard";
import { MissaoModal } from "../Componentes/MissaoModal";

export function Missao() {
  const [listaMissoes, setListaMissoes] = useState(() => obterMissoes());
  const [missaoSelecionada, setMissaoSelecionada] = useState(null);
  const [refresh, setRefresh] = useState(0);

  const concluirMissao = (id) => {
    const inventario = JSON.parse(localStorage.getItem("inventario")) || [];
    const m = listaMissoes.find((ms) => ms.id === id);

    if (!m) return;

    const figurinha = {
      id: m.id,
      nome: m.titulo || `Figurinha ${m.id}`,
      imagem: m.figura || "/src/assets/trofeu.png",
    };

    if (!inventario.some((f) => f.id === id)) {
      inventario.push(figurinha);
      localStorage.setItem("inventario", JSON.stringify(inventario));
    }

    setMissaoSelecionada(null);
    setListaMissoes(obterMissoes());
    setRefresh((r) => r + 1);
  };

  return (
    <section className="conteiner">
      <h2>Missões</h2>
      <Link to="/dsgo/cadMissao" aria-label="Cadastrar nova missão">
        <button type="button">+</button>
      </Link>

      <div className="itens-grid">
        {listaMissoes.map((m) => (
          <MissaoCard
            key={`${m.id}-${refresh}`}
            missao={m}
            onIniciarMissao={setMissaoSelecionada}
          />
        ))}
      </div>

      {missaoSelecionada && (
        <MissaoModal
          missao={missaoSelecionada}
          onClose={() => setMissaoSelecionada(null)}
          onConcluir={concluirMissao}
        />
      )}
    </section>
  );
}