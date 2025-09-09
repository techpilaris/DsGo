import { useState } from "react";
import { missoes } from '../Dados/dadosMissao';
import { MissaoCardTeste } from '../Componentes/MissaoCardTeste';
import { MissaoModal } from '../Componentes/MissaoModal';

export function MissaoTeste() {
  const [missaoSelecionada, setMissaoSelecionada] = useState(null);

  return (
    <section className='conteiner'>
      <h2>Missões</h2>
      <div className="missoes-grid">
        {missoes.map((m) => (
          <MissaoCardTeste 
            key={m.id} 
            missao={m}  
            onIniciarMissao={setMissaoSelecionada} 
          />
        ))}
      </div>

      {missaoSelecionada && (
        <MissaoModal 
          missao={missaoSelecionada} 
          onClose={() => setMissaoSelecionada(null)} 
        />
      )}
    </section>
  )
}
