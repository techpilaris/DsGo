import { useEffect, useState } from "react";
import logo from "../assets/logoNovo.png";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocation, useNavigate } from "react-router-dom";

const CHAVE_SESSAO_LISTA = "usuariosCadastrados";
const CHAVE_SESSAO_ATUAL = "usuarioSessao";
const CHAVE_USUARIO_LOGADO = "usuarioLogado";
const CHAVE_PREFILL_USER = "usuarioRecemCadastrado";

const schemaLogin = z.object({
  username: z
    .string()
    .min(1, "Informe um nome")
    .max(25, "Informe no máximo 25 caracteres"),
  password: z
    .string()
    .min(1, "Informe uma senha")
    .max(15, "Informe no máximo 15 caracteres"),
});

function obterUsuariosDaSessao() {
  try {
    const listaRaw = sessionStorage.getItem(CHAVE_SESSAO_LISTA);
    const lista = listaRaw ? JSON.parse(listaRaw) : [];
    if (Array.isArray(lista) && lista.length > 0) {
      return lista;
    }

    const atualRaw = sessionStorage.getItem(CHAVE_SESSAO_ATUAL);
    const atual = atualRaw ? JSON.parse(atualRaw) : null;
    return atual ? [atual] : [];
  } catch (error) {
    console.error("Erro ao ler usuários da sessão:", error);
    return [];
  }
}

export function Inicial() {
  const navigate = useNavigate();
  const location = useLocation();
  const [avisoCadastro, setAvisoCadastro] = useState(
    location.state?.mensagemCadastro || ""
  );

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schemaLogin),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  useEffect(() => {
    const prefill = sessionStorage.getItem(CHAVE_PREFILL_USER);
    if (prefill) {
      setValue("username", prefill);
      sessionStorage.removeItem(CHAVE_PREFILL_USER);
    }
  }, [setValue]);

  function obterDadosFormulario(data) {
    const usuarios = obterUsuariosDaSessao();

    const usuarioEncontrado = usuarios.find(
      (u) => u.username === data.username && u.password === data.password
    );

    if (!usuarioEncontrado) {
      alert(
        "Dados Inválidos, por favor verifique suas credenciais ou faça o cadastro."
      );
      return;
    }

    try {
      sessionStorage.setItem(
        CHAVE_USUARIO_LOGADO,
        JSON.stringify(usuarioEncontrado)
      );
    } catch (error) {
      console.error("Erro ao gravar usuário logado na sessão:", error);
    }

    setAvisoCadastro("");
    navigate("/dsgo");
  }

  return (
    <main className="inicial">
      <img src={logo} className="logo" alt="Logo DS GO" />

      <form className="formulario" onSubmit={handleSubmit(obterDadosFormulario)} noValidate>
        <h2 className="titulo">Login</h2>

        {avisoCadastro && (
          <p className="aviso-sucesso" role="status">
            {avisoCadastro}
          </p>
        )}

        <label htmlFor="username">Usuário:</label>
        <input
          type="text"
          id="username"
          required
          className="caixaTexto"
          placeholder="userName"
          {...register("username")}
        />
        {errors.username && <p role="alert">{errors.username.message}</p>}

        <label htmlFor="password">Senha:</label>
        <input
          type="password"
          id="password"
          className="caixaTexto"
          required
          placeholder="*****"
          {...register("password")}
        />
        {errors.password && <p role="alert">{errors.password.message}</p>}

        <button type="submit" className="btnLogin" aria-label="Entrar no jogo DS Go">
          Entrar
        </button>
        <button
          type="button"
          className="btnLogin"
          aria-label="Cadastre-se"
          onClick={() => navigate("/cadastro")}
        >
          Cadastre-se
        </button>
      </form>
    </main>
  );
}