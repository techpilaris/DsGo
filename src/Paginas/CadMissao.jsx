import { useState } from "react";
import { obterMissoes, salvarMissoes } from "../Dados/dadosMissao";

const FIGURA_PADRAO = "/src/assets/Dori.png";

export function CadMissao({ onMissaoCadastrada }) {
  const [titulo, setTitulo] = useState("");
  const [missao, setMissao] = useState("");
  const [descricao, setDescricao] = useState("");
  const [respostaCorreta, setRespostaCorreta] = useState("");
  const [figura, setFigura] = useState("");
  const [mensagem, setMensagem] = useState("");

  const notificarNovaMissao = (tituloMissao) => {
    if (!("Notification" in window)) return;

    if (Notification.permission === "granted") {
      new Notification("Nova Missão Criada", {
        body: `Missão "${tituloMissao}" cadastrada com sucesso!`,
      });
    } else if (Notification.permission !== "denied") {
      Notification.requestPermission().then((permission) => {
        if (permission === "granted") {
          new Notification("Nova Missão Criada", {
            body: `Missão "${tituloMissao}" cadastrada com sucesso!`,
          });
        }
      });
    }
  };

  const cadastrarMissao = (e) => {
    e.preventDefault();

    const atuais = obterMissoes();
    const proximoId =
      atuais.length > 0
        ? Math.max(...atuais.map((item) => Number(item.id) || 0)) + 1
        : 1;

    const novaMissao = {
      id: proximoId,
      titulo: titulo.trim(),
      missao: missao.trim(),
      descricao: descricao.trim(),
      respostaCorreta: respostaCorreta.trim(),
      figura: figura.trim() || FIGURA_PADRAO,
    };

    const atualizadas = [...atuais, novaMissao];
    salvarMissoes(atualizadas);

    setMensagem("Missão cadastrada com sucesso!");
    onMissaoCadastrada && onMissaoCadastrada(novaMissao, atualizadas);
    notificarNovaMissao(novaMissao.titulo);

    setTitulo("");
    setMissao("");
    setDescricao("");
    setRespostaCorreta("");
    setFigura("");
  };

  return (
    <section className="conteiner">
      <h2>Cadastrar Nova Missão</h2>
      <form onSubmit={cadastrarMissao} className="formulario">
        <label htmlFor="titulo-missao">Título / Disciplina:</label>
        <input
          id="titulo-missao"
          type="text"
          placeholder="Ex: Logica de Programação"
          value={titulo}
          className="caixaTexto"
          onChange={(e) => setTitulo(e.target.value)}
          required
        />

        <label htmlFor="tema-missao">Tema da Missão:</label>
        <input
          id="tema-missao"
          type="text"
          placeholder="Ex: Python"
          value={missao}
          className="caixaTexto"
          onChange={(e) => setMissao(e.target.value)}
          required
        />

        <label htmlFor="descricao-missao">Descrição / Pergunta:</label>
        <textarea
          id="descricao-missao"
          placeholder="Ex: Qual estrutura repete um bloco de código?"
          value={descricao}
          className="caixaTexto"
          onChange={(e) => setDescricao(e.target.value)}
          required
        />

        <label htmlFor="resposta-missao">Resposta Correta:</label>
        <input
          id="resposta-missao"
          type="text"
          placeholder="Ex: For"
          className="caixaTexto"
          value={respostaCorreta}
          onChange={(e) => setRespostaCorreta(e.target.value)}
          required
        />

        <label htmlFor="figura-missao">Caminho ou URL da Figura:</label>
        <input
          id="figura-missao"
          type="text"
          placeholder="Ex: /src/assets/Dori.png"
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