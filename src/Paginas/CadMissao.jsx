  import { useState } from "react";
  import axios from "axios";

  export function CadMissao({ onMissaoCadastrada }) {
    const [titulo, setTitulo] = useState("");
    const [missao, setMissao] = useState("");
    const [descricao, setDescricao] = useState("");
    const [respostaCorreta, setRespostaCorreta] = useState("");
    const [figura, setFigura] = useState("");
    const [mensagem, setMensagem] = useState("");

    const cadastrarMissao = async (e) => {
      e.preventDefault();

      try {
        const response = await axios.post("http://localhost:8000/missao/", {
          titulo,
          missao,
          descricao,
          respostaCorreta,
          figura,
        });

        if (response.status === 201) {
          setMensagem("Missão cadastrada com sucesso!");
          // Chama callback para atualizar lista
          onMissaoCadastrada && onMissaoCadastrada();
          // Notificação
          if ("Notification" in window) {
            Notification.requestPermission().then((permission) => {
              if (permission === "granted") {
                new Notification("Nova Missão Criada", {
                  body: `Missão "${titulo}" cadastrada com sucesso!`,
                });
              }
            });
          }
        }

        // Limpar formulário
        setTitulo("");
        setMissao("");
        setDescricao("");
        setRespostaCorreta("");
        setFigura("");
      } catch (error) {
        console.error(error);
        setMensagem("Erro ao cadastrar missão.");
      }
    };

    return (
      <section className="conteiner">
        <h2>Cadastrar Nova Missão</h2>
        <form onSubmit={cadastrarMissao}className="formulario">
          <input
            type="text"
            placeholder="Título"
            value={titulo}
            className="caixaTexto"
            onChange={(e) => setTitulo(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Missão"
            value={missao}
            className="caixaTexto"
            onChange={(e) => setMissao(e.target.value)}
            required
          />
          <textarea
            placeholder="Descrição"
            value={descricao}
            className="caixaTexto"
            onChange={(e) => setDescricao(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Resposta Correta"
            className="caixaTexto"
            value={respostaCorreta}
            onChange={(e) => setRespostaCorreta(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="URL da Figura"
            value={figura}
            className="caixaTexto"
            onChange={(e) => setFigura(e.target.value)}
          />
          <button type="submit">Cadastrar Missão</button>
        </form>
        {mensagem && <p>{mensagem}</p>}
      </section>
    );
  }
