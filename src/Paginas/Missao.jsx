import { useState } from "react";
import { MissaoCard } from "../Componentes/MissaoCard";
import { missoes } from "../Dados/dadosMissao";
import sucesso from "../assets/win.png";
import erro from "../assets/raios.png";

// Importa imagens das figurinhas
import figurinha1 from "../assets/mandouBem.png";
import figurinha2 from "../assets/hihi.png";
import figurinha3 from "../assets/heart.png";
import figurinha4 from "../assets/onFire.png";

// Mapeia ID da missão para imagem da figurinha
const imagensFigurinhas = {
  1: figurinha1,
  2: figurinha2,
  3: figurinha3,
  4: figurinha4,
};

// Função auxiliar para normalizar texto (ignora acentos e espaços extras)
function normalizarTexto(txt = "") {
  return txt
    .trim()
    .toLowerCase()
    .normalize("NFD") // separa acentos
    .replace(/[\u0300-\u036f]/g, ""); // remove acentos
}

export function Missao() {
  const [missaoAtiva, setMissaoAtiva] = useState(null);
  const [resposta, setResposta] = useState("");
  const [resultado, setResultado] = useState(null); // null | "sucesso" | "erro"

  // checa se missão já foi concluída (localStorage)
  function isMissaoConcluidaById(id) {
    const inventario = JSON.parse(localStorage.getItem("inventario")) || [];
    return inventario.some((f) => f.id === id);
  }

  // abre a missão
  function iniciarMissao(m) {
    setMissaoAtiva(m);
    setResposta("");
    // se já tiver no inventário, já marca como sucesso (mostra estado concluído)
    setResultado(isMissaoConcluidaById(m.id) ? "sucesso" : null);
  }

  // confere a resposta do jogador
  function verificarResposta() {
    if (!missaoAtiva) return;

    if (normalizarTexto(resposta) === normalizarTexto(missaoAtiva.respostaCorreta)) {
      setResultado("sucesso");

      // Criar figurinha vinculada à missão
      const novaFigurinha = {
        id: missaoAtiva.id,
        nome: `Figurinha ${missaoAtiva.respostaCorreta}`,
        imagem: imagensFigurinhas[missaoAtiva.id],
      };

      // Recupera inventário atual do localStorage
      let inventarioAtual = JSON.parse(localStorage.getItem("inventario")) || [];

      // Evita duplicar a mesma figurinha
      const jaExiste = inventarioAtual.some((f) => f.id === novaFigurinha.id);

      if (!jaExiste) {
        inventarioAtual = [...inventarioAtual, novaFigurinha];
        localStorage.setItem("inventario", JSON.stringify(inventarioAtual));
        // Força re-render com o resultado — já fizemos setResultado acima
      } else {
        // já existe — apenas garante estado de sucesso
        setResultado("sucesso");
      }
    } else {
      setResultado("erro");
    }
  }

  // fecha o modal
  function fecharModal() {
    setMissaoAtiva(null);
    setResposta("");
    setResultado(null);
  }

  return (
    <section className="conteiner">
      <h2>Missões</h2>

      {/* Lista de missões */}
      <div className="missoes-grid">
        {missoes.map((m) => (
          <MissaoCard key={m.id} missao={m} onIniciarMissao={iniciarMissao} />
        ))}
      </div>

      {/* Modal da missão ativa */}
      {missaoAtiva && (
        <div className="modal" role="dialog" aria-modal="true">
          <div className="modal-conteudo">
            {/* Mostra só a descrição da missão */}
            <p className="descricao-missao">{missaoAtiva.descricao}</p>

            {/* Área de resposta — sempre renderizada, mas desabilitada quando concluída */}
            <div className="responder-area">
              <input
                type="text"
                value={resposta}
                onChange={(e) => setResposta(e.target.value)}
                placeholder="Digite sua resposta"
                disabled={resultado === "sucesso"} // desabilita quando já acertou
                aria-disabled={resultado === "sucesso"}
              />

              <button
                onClick={verificarResposta}
                disabled={resultado === "sucesso"}
                aria-disabled={resultado === "sucesso"}
                className={resultado === "sucesso" ? "btn-disabled" : ""}
              >
                {resultado === "sucesso" ? "Concluído" : "Responder"}
              </button>
            </div>

            {/* Mensagens */}
            {resultado === "sucesso" && (
              <div className="sucesso">
                <img src={sucesso} alt="Missão concluída com sucesso" />
                <p>Parabéns, você acertou!</p>
              </div>
            )}

            {resultado === "erro" && (
              <div className="erro">
                <img src={erro} alt="Resposta incorreta" />
                <p>Ops, tente novamente!</p>
              </div>
            )}

            {/* Botão de fechar */}
            <button onClick={fecharModal} className="fechar-btn">
              Fechar
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
