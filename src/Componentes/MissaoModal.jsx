import { useState } from "react";
import sucesso from "../assets/win.png";
import erro from "../assets/raios.png";

export function MissaoModal({ missao, onClose }) {
  const [resposta, setResposta] = useState("");
  const [resultado, setResultado] = useState(null);
  const [status, setStatus] = useState(null); // "sucesso" ou "erro"

  const verificarResposta = () => {
    if (resposta.trim().toLowerCase() === missao.respostaCorreta.trim().toLowerCase()) {
      setResultado(" Resposta correta! Parabéns!");
      setStatus("sucesso");
    } else {
      setResultado("Resposta incorreta. Tente novamente!");
      setStatus("erro");
    }
  };

  return (
    <dialog open className="modal">
      <h3>{missao.titulo}</h3>
      <p>{missao.descricao}</p>

      <input
        type="text"
        placeholder="Digite sua resposta..."
        value={resposta}
        onChange={(e) => setResposta(e.target.value)}
        required
      />

      <div>
        <button onClick={verificarResposta}>Enviar</button>
        <button onClick={onClose}>Fechar</button>
      </div>

      {resultado && (
        <div style={{ marginTop: "1rem", textAlign: "center" }}>
          <p>{resultado}</p>
          {status === "sucesso" && <img src={sucesso} alt="Sucesso" width="100" />}
          {status === "erro" && <img src={erro} alt="Erro" width="100" />}
        </div>
      )}
    </dialog>
  );
}
