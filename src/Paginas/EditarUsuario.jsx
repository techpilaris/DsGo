import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Camera } from "../Componentes/Camera";
import { obterUsuario, salvarUsuario } from "../Dados/dadosUsuario";


const nomeRegex = /^(?!\s)(?!.*\s$)(?!.*\s{2,})[A-Za-zÀ-ÖØ-öø-ÿ\s]{3,100}$/;
const telefoneRegex = /^\d{10,11}$/;
const usernameRegex = /^[^\s]{3,30}$/;
const senhaRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{8,16}$/;

const schemaEdicao = z.object({
  nome: z
    .string()
    .trim()
    .min(3, "O nome deve ter pelo menos 3 caracteres")
    .max(100, "O nome deve ter no máximo 100 caracteres")
    .regex(
      nomeRegex,
      "O nome só pode ter espaços entre os nomes e não deve ter caracteres especiais"
    ),
  dataNascimento: z
    .string()
    .refine(
      (val) => {
        if (!val) return false;
        const hoje = new Date();
        const data = new Date(val);
        return data >= new Date("1900-01-01") && data <= hoje;
      },
      { message: "A data não pode ser anterior a 1900 e não pode ser futura" }
    ),
  email: z
    .string()
    .trim()
    .email("E-mail inválido")
    .max(80, "E-mail deve ter no máximo 80 caracteres"),
  username: z
    .string()
    .trim()
    .min(3, "Usuário deve ter no mínimo 3 caracteres")
    .max(30, "Usuário deve ter no máximo 30 caracteres")
    .regex(usernameRegex, "Usuário não pode conter espaços"),
  password: z
    .string()
    .refine(
      (val) => val === "" || senhaRegex.test(val),
      "A senha deve ter entre 8 e 16 caracteres, conter letras maiúsculas, minúsculas, números e caracteres especiais, sem espaços"
    ),
  CEP: z.string().trim().regex(/^\d{8}$/, "CEP deve conter 8 números"),
  numero: z
    .string()
    .trim()
    .min(1, "Número é obrigatório")
    .max(10, "Número deve ter no máximo 10 caracteres"),
  endereco: z
    .string()
    .trim()
    .max(120, "O endereço deve ter no máximo 120 caracteres")
    .optional(),
  telefone: z.string().trim().regex(telefoneRegex, "Telefone inválido"),
  foto: z.string().optional(),
});

/**
 * Página de edição de cadastro de usuário para aulas iniciais de React.
 * Demonstra pré-preenchimento de formulário, validação com Zod,
 * captura de foto com componente filho e persistência local sem backend.
 */
export function EditarUsuario() {
  const { id } = useParams();
  const [usuarioSalvo, setUsuarioSalvo] = useState(() => obterUsuario());
  const [mensagemSucesso, setMensagemSucesso] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schemaEdicao),
    defaultValues: {
      nome: usuarioSalvo.nome || "",
      dataNascimento: usuarioSalvo.dataNascimento || "",
      email: usuarioSalvo.email || "",
      username: usuarioSalvo.username || "",
      password: "",
      CEP: usuarioSalvo.CEP || "",
      numero: usuarioSalvo.numero || "",
      endereco: usuarioSalvo.endereco || "",
      telefone: usuarioSalvo.telefone || "",
      foto: usuarioSalvo.foto || "",
    },
  });

  useEffect(() => {
    const atual = obterUsuario();
    setUsuarioSalvo(atual);
    reset({
      nome: atual.nome || "",
      dataNascimento: atual.dataNascimento || "",
      email: atual.email || "",
      username: atual.username || "",
      password: "",
      CEP: atual.CEP || "",
      numero: atual.numero || "",
      endereco: atual.endereco || "",
      telefone: atual.telefone || "",
      foto: atual.foto || "",
    });
  }, [id, reset]);

  const buscarEndereco = async (cepValue) => {
    const cepLimpo = String(cepValue || "").replace(/\D/g, "");
    if (cepLimpo.length !== 8) return;

    try {
      const response = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
      const data = await response.json();
      if (!data.erro) {
        const enderecoCompleto = `${data.logradouro}, ${data.bairro}, ${data.localidade} - ${data.uf}`;
        setValue("endereco", enderecoCompleto, { shouldValidate: true });
      }
    } catch (error) {
      console.error("Erro ao buscar endereço:", error);
    }
  };

  const onSubmit = (data) => {
    const atualizado = salvarUsuario({
      ...(id ? { id: Number(id) || usuarioSalvo.id } : {}),
      nome: data.nome,
      dataNascimento: data.dataNascimento,
      email: data.email,
      username: data.username,
      ...(data.password ? { password: data.password } : {}),
      CEP: data.CEP,
      numero: data.numero,
      endereco: data.endereco || "",
      telefone: data.telefone,
      foto: data.foto || usuarioSalvo.foto || "",
    });

    setUsuarioSalvo(atualizado);
    setMensagemSucesso("Cadastro atualizado com sucesso!");
  };

  return (
    <main className="corpo">
      <section className="perfil">
        <h2>Perfil — Editar Cadastro</h2>

        <div className="area-camera">
          <Camera
            onFotoTirada={(imagem) => {
              setValue("foto", imagem, { shouldValidate: true });
              setUsuarioSalvo((prev) => ({ ...prev, foto: imagem }));
            }}
          />

          {usuarioSalvo.foto && (
            <div className="foto-capturada">
              <p>Foto tirada:</p>
              <img
                src={usuarioSalvo.foto}
                alt="Foto capturada do perfil"
                width={160}
              />
            </div>
          )}
        </div>

        <form
          className="formularioCadastro"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          <fieldset>
            <legend>Informações Pessoais</legend>

            <label htmlFor="nome">Nome:</label>
            <input
              id="nome"
              type="text"
              placeholder="Ex: Maria Oliveira"
              className="caixaTexto"
              aria-required="true"
              {...register("nome")}
            />
            {errors.nome && <p className="error">{errors.nome.message}</p>}

            <label htmlFor="dataNascimento">Data de Nascimento:</label>
            <input
              id="dataNascimento"
              type="date"
              placeholder="AAAA-MM-DD"
              className="caixaTexto"
              aria-required="true"
              {...register("dataNascimento")}
            />
            {errors.dataNascimento && (
              <p className="error">{errors.dataNascimento.message}</p>
            )}

            <label htmlFor="email">E-mail:</label>
            <input
              id="email"
              type="email"
              placeholder="Ex: maria@exemplo.com"
              className="caixaTexto"
              aria-required="true"
              {...register("email")}
            />
            {errors.email && <p className="error">{errors.email.message}</p>}

            <label htmlFor="username">Nome de Usuário:</label>
            <input
              id="username"
              type="text"
              placeholder="Ex: maria_oliveira"
              className="caixaTexto"
              aria-required="true"
              {...register("username")}
            />
            {errors.username && (
              <p className="error">{errors.username.message}</p>
            )}

            <label htmlFor="password">Nova Senha (opcional):</label>
            <input
              id="password"
              type="password"
              placeholder="Deixe em branco para manter a atual"
              className="caixaTexto"
              {...register("password")}
            />
            {errors.password && (
              <p className="error">{errors.password.message}</p>
            )}
          </fieldset>

          <fieldset>
            <legend>Endereço e Contato</legend>

            <label htmlFor="CEP">CEP (somente números):</label>
            <input
              id="CEP"
              type="text"
              placeholder="Ex: 13140000"
              className="caixaTexto"
              maxLength={8}
              {...register("CEP")}
              onBlur={(e) => buscarEndereco(e.target.value)}
            />
            {errors.CEP && <p className="error">{errors.CEP.message}</p>}

            <label htmlFor="numero">Número:</label>
            <input
              id="numero"
              type="text"
              placeholder="Ex: 120"
              className="caixaTexto"
              maxLength={10}
              {...register("numero")}
            />
            {errors.numero && <p className="error">{errors.numero.message}</p>}

            <label htmlFor="endereco">Endereço:</label>
            <input
              id="endereco"
              type="text"
              placeholder="Ex: Rua das Flores, Centro, Cidade - UF"
              className="caixaTexto"
              {...register("endereco")}
            />
            {errors.endereco && (
              <p className="error">{errors.endereco.message}</p>
            )}

            <label htmlFor="telefone">Telefone (DDD + número):</label>
            <input
              id="telefone"
              type="text"
              placeholder="Ex: 19988887777"
              className="caixaTexto"
              {...register("telefone")}
            />
            {errors.telefone && (
              <p className="error">{errors.telefone.message}</p>
            )}
          </fieldset>

          {mensagemSucesso && <p className="sucesso">{mensagemSucesso}</p>}

          <button
            type="submit"
            className="btn-acao"
            aria-label="Salvar alterações do cadastro"
          >
            Salvar Alterações
          </button>
        </form>
      </section>
    </main>
  );
}