import { useState } from "react";
import { missoes } from '../Dados/dadosMissao';
import { MissaoCard } from '../Componentes/MissaoCard';
import { MissaoModal } from '../Componentes/MissaoModal';
import { Link } from 'react-router-dom';

export function Missao() {

  const [missaoSelecionada, setMissaoSelecionada] = useState(null);
  const [refresh, setRefresh] = useState(0);

  const concluirMissao = (id) => {
    // lê o inventário existente; se não houver, usa array vazio
    const inventario = JSON.parse(localStorage.getItem("inventario")) || [];

    // encontra os dados da missão pe los dados estáticos
    const m = missoes.find((ms) => ms.id === id);

    // cria objeto figurinha (pode usar m.titulo / m.figura se existirem)
    const figurinha = {
      id: m.id,
      nome: m.titulo || `Figurinha ${m.id}`,
      imagem: m.figura || "/src/assets/trofeu.png",
    };

    // evita duplicar a mesma figurinha
    if (!inventario.some((f) => f.id === id)) {
      inventario.push(figurinha);
      localStorage.setItem("inventario", JSON.stringify(inventario));
    }

    // fecha modal
    setMissaoSelecionada(null);    
    setRefresh((r) => r + 1);
  };

  return (
    <section className='conteiner'>
      <h2>Missões</h2>
      <Link to='/dsgo/cadMissao'><button>+</button></Link>

      <div className="itens-grid">
        {missoes.map((m) => (
          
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
