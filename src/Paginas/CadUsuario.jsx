import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { Camera } from "../Componentes/Camera";

const nomeRegex = /^(?!\s)(?!.*\s$)(?!.*\s{2,})[A-Za-zÀ-ÖØ-öø-ÿ\s]{3,100}$/;
const telefoneRegex = /^\d{10,11}$/;
const usernameRegex = /^[^\s]{3,30}$/;
const senhaRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{8,16}$/;

const CHAVE_SESSAO_LISTA = "usuariosCadastrados";
const CHAVE_SESSAO_ATUAL = "usuarioSessao";
const CHAVE_PREFILL_USER = "usuarioRecemCadastrado";

const schema = z.object({
  nome: z
    .string()
    .min(3, "O nome deve ter pelo menos 3 caracteres")
    .max(100, "O nome deve ter no máximo 100 caracteres")
    .regex(
      nomeRegex,
      "O nome só pode ter espaços entre os nomes e não deve ter caracteres especiais"
    ),
  dataNascimento: z.string().refine(
    (val) => {
      if (!val) return false;
      const hoje = new Date();
      const data = new Date(val);
      return data >= new Date("1900-01-01") && data <= hoje;
    },
    { message: "A data não pode ser anterior a 1900" }
  ),
  email: z
    .string()
    .email("E-mail inválido")
    .max(80, "E-mail deve ter no máximo 80 caracteres"),
  CEP: z.string().regex(/^\d{8}$/, "CEP deve conter 8 números"),
  endereco: z
    .string()
    .max(100, "O endereço deve ter no máximo 100 caracteres")
    .optional(),
  numero: z
    .string()
    .min(1, "Número é obrigatório")
    .max(10, "Número deve ter no máximo 10 caracteres"),
  telefone: z
    .string()
    .regex(telefoneRegex, "Telefone inválido")
    .min(1, "Preencha seu telefone"),
  username: z
    .string()
    .min(3, "Usuário deve ter no mínimo 3 caracteres")
    .max(30, "Usuário deve ter no máximo 30 caracteres")
    .regex(usernameRegex, "Usuário não pode conter espaços"),
  password: z
    .string()
    .min(1, "Informe sua senha")
    .regex(
      senhaRegex,
      "A senha deve ter entre 8 e 16 caracteres, conter letras maiúsculas, minúsculas, números e caracteres especiais, e não conter espaços"
    ),
  foto: z.string().optional(),
});

export function CadUsuario({ rotaLogin = "/" }) {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      nome: "",
      dataNascimento: "",
      email: "",
      CEP: "",
      endereco: "",
      telefone: "",
      username: "",
      password: "",
      numero: "",
      foto: "",
    },
  });

  const fotoAtual = watch("foto");

  const buscarEndereco = async (CEPValue) => {
    const cepLimpo = (CEPValue || "").replace(/\D/g, "");
    if (cepLimpo.length === 8) {
      try {
        const response = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
        const data = await response.json();
        if (!data.erro) {
          const enderecoCompleto = `${data.logradouro}, ${data.bairro}, ${data.localidade} - ${data.uf}`;
          setValue("endereco", enderecoCompleto.slice(0, 100), {
            shouldValidate: true,
          });
        } else {
          setValue("endereco", "", { shouldValidate: true });
        }
      } catch (error) {
        console.error("Erro ao buscar endereço:", error);
      }
    }
  };

  const onSubmit = (data) => {
    try {
      const novoUsuario = {
        id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
        ...data,
        criadoEm: new Date().toISOString(),
      };

      const existentesRaw = sessionStorage.getItem(CHAVE_SESSAO_LISTA);
      const existentes = existentesRaw ? JSON.parse(existentesRaw) : [];
      const listaAtualizada = Array.isArray(existentes)
        ? [...existentes, novoUsuario]
        : [novoUsuario];

      sessionStorage.setItem(CHAVE_SESSAO_LISTA, JSON.stringify(listaAtualizada));
      sessionStorage.setItem(CHAVE_SESSAO_ATUAL, JSON.stringify(novoUsuario));
      sessionStorage.setItem(CHAVE_PREFILL_USER, novoUsuario.username);

      reset();
      // Redireciona direto para a tela de login após concluir o cadastro
      navigate(rotaLogin, {
        state: { mensagemCadastro: "Cadastro concluído! Faça login para entrar." },
      });
    } catch (error) {
      console.error("Erro ao salvar no sessionStorage:", error);
      if (error?.name === "QuotaExceededError") {
        alert(
          "Limite de espaço da sessão atingido (a foto pode ser muito grande para o sessionStorage)."
        );
      } else {
        alert("Não foi possível salvar os dados na sessão.");
      }
    }
  };

  return (
    <main className="corpo">
      <section className="perfil">
        <h2>Cadastro de Usuário</h2>
        <Camera onFotoTirada={(imagem) => setValue("foto", imagem, { shouldValidate: true })} />
        {fotoAtual && (
          <div className="preview-foto">
            <img src={fotoAtual} alt="Foto de perfil capturada" width={120} />
          </div>
        )}

        <form className="formularioCadastro" onSubmit={handleSubmit(onSubmit)} noValidate>
          <fieldset>
            <legend>Informações Pessoais</legend>

            <label htmlFor="nome">Nome:</label>
            <input
              id="nome"
              type="text"
              placeholder="Nome Sobrenome"
              className="caixaTexto"
              aria-required="true"
              {...register("nome")}
            />
            {errors.nome && (
              <p className="error" role="alert">
                {errors.nome.message}
              </p>
            )}

            <label htmlFor="dataNascimento">Data de Nascimento:</label>
            <input
              id="dataNascimento"
              type="date"
              className="caixaTexto"
              aria-required="true"
              {...register("dataNascimento")}
            />
            {errors.dataNascimento && (
              <p className="error" role="alert">
                {errors.dataNascimento.message}
              </p>
            )}

            <label htmlFor="email">E-mail:</label>
            <input
              id="email"
              type="email"
              placeholder="email@email.com"
              className="caixaTexto"
              aria-required="true"
              {...register("email")}
            />
            {errors.email && (
              <p className="error" role="alert">
                {errors.email.message}
              </p>
            )}

            <label htmlFor="username">Nome de Usuário:</label>
            <input
              id="username"
              type="text"
              placeholder="nomeSobrenome"
              className="caixaTexto"
              aria-required="true"
              {...register("username")}
            />
            {errors.username && (
              <p className="error" role="alert">
                {errors.username.message}
              </p>
            )}

            <label htmlFor="password">
              Senha:
              <button
                type="button"
                className="info-icon"
                aria-label="Requisitos da senha: 8 a 16 caracteres, maiúscula, minúscula, número, caractere especial e sem espaços"
              >
                i
                <span className="tooltip" role="tooltip">
                  A senha deve conter:
                  <ul>
                    <li>8 a 16 caracteres</li>
                    <li>1 letra maiúscula</li>
                    <li>1 letra minúscula</li>
                    <li>1 número</li>
                    <li>1 caractere especial</li>
                    <li>Sem espaços</li>
                  </ul>
                </span>
              </button>
            </label>
            <input
              id="password"
              type="password"
              placeholder="Senha"
              className="caixaTexto"
              aria-required="true"
              {...register("password")}
            />
            {errors.password && (
              <p className="error" role="alert">
                {errors.password.message}
              </p>
            )}
          </fieldset>

          <fieldset>
            <legend>Endereço</legend>
            <label htmlFor="CEP">CEP: *só números</label>
            <input
              id="CEP"
              type="text"
              placeholder="00000000"
              className="caixaTexto"
              maxLength={8}
              {...register("CEP")}
              onBlur={(e) => buscarEndereco(e.target.value)}
            />
            {errors.CEP && (
              <p className="error" role="alert">
                {errors.CEP.message}
              </p>
            )}

            <label htmlFor="numero">Número:</label>
            <input
              id="numero"
              type="text"
              placeholder="10"
              className="caixaTexto"
              maxLength={10}
              {...register("numero")}
            />
            {errors.numero && (
              <p className="error" role="alert">
                {errors.numero.message}
              </p>
            )}

            <label htmlFor="endereco">Endereço:</label>
            <input
              id="endereco"
              type="text"
              className="caixaTexto"
              readOnly
              {...register("endereco")}
            />
            {errors.endereco && (
              <p className="error" role="alert">
                {errors.endereco.message}
              </p>
            )}

            <label htmlFor="telefone">Telefone:</label>
            <input
              id="telefone"
              type="text"
              placeholder="11988887777"
              className="caixaTexto"
              {...register("telefone")}
            />
            {errors.telefone && (
              <p className="error" role="alert">
                {errors.telefone.message}
              </p>
            )}
          </fieldset>

          <button type="submit" className="btn-acao" aria-label="Concluir cadastro e ir para login">
            Cadastrar e Ir para Login
          </button>
        </form>
      </section>
    </main>
  );
}