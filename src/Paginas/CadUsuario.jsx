  import { useState } from "react";
  import { useForm } from "react-hook-form";
  import { z } from "zod";
  import { zodResolver } from "@hookform/resolvers/zod";
  import axios from "axios";
  import { Camera } from "../Componentes/Camera";

  const nomeRegex = /^(?!\s)(?!.*\s$)(?!.*\s{2,})[A-Za-zÀ-ÖØ-öø-ÿ\s]{3,100}$/;
  const telefoneRegex = /^\d{10,11}$/;
  const usernameRegex = /^[^\s]{3,30}$/;
  const senhaRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{8,16}$/;

  const schema = z.object({
    nome: z
      .string()
      .min(3, "O nome deve ter pelo menos 3 caracteres")
      .max(100, "O nome deve ter no máximo 100 caracteres")
      .regex(
        nomeRegex,
        "O nome só pode ter espaços entre os nomes e não deve ter caracteres especiais"
      ),
    dataNascimento: z
      .string()
      .refine((val) => {
        if (!val) return false;
        const hoje = new Date();
        const data = new Date(val);
        return data >= new Date("1900-01-01") && data <= hoje;
      }, { message: "A data não pode ser anterior a 1900" }),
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
    telefone: z.string()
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
      .regex(senhaRegex, "A senha deve ter entre 8 e 16 caracteres, conter letras maiúsculas, minúsculas, números e caracteres especiais, e não conter espaços"),
    foto: z.string().optional()
  });

  export function CadUsuario() {
    const [endereco, setEndereco] = useState("");

    const {
      register,
      handleSubmit,
      setValue,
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
        foto: ""
      },
    });

    const CEP = watch("CEP");

    const buscarEndereco = async (CEPValue) => {
      if (CEPValue.length === 8) {
        try {
          const response = await fetch(`https://viacep.com.br/ws/${CEPValue}/json/`);
          const data = await response.json();
          if (!data.erro) {
            const enderecoCompleto = `${data.logradouro}, ${data.bairro}, ${data.localidade} - ${data.uf}`;
            setEndereco(enderecoCompleto);
            setValue("endereco", enderecoCompleto);
          } else {
            setEndereco("");
            setValue("endereco", "");
          }
        } catch (error) {
          console.error("Erro ao buscar endereço:", error);
        }
      }
    };

  const onSubmit = async (data) => {
      console.log("Form data coletado pelo React Hook Form:", data);

      const formData = new FormData();

      // ANTES de adicionar ao FormData, verifique os valores
      console.log("Valores antes de adicionar ao FormData:");
      console.log("Nome:", data.nome);
      console.log("Data Nascimento:", data.dataNascimento);
      console.log("Email:", data.email);
      console.log("CEP:", data.CEP);
      console.log("Endereco:", data.endereco);
      console.log("Numero:", data.numero);
      console.log("Telefone:", data.telefone);
      console.log("Username:", data.username);
      console.log("Password:", data.password);
      console.log("Foto (data.foto):", data.foto);


      formData.append("nome", data.nome);
      formData.append("dataNascimento", data.dataNascimento);
      formData.append("email", data.email);
      formData.append("CEP", data.CEP);
      // Verifique se o backend espera 'endereco' ou algo diferente.
      // O seu modelo tem `endereco = models.CharField(max_length=400)`.
      // Se o `data.endereco` estiver vazio ou nulo, e o campo não for null=True/blank=True no backend, pode ser um problema.
      // Pelo seu erro `400 Bad Request`, isso é bem provável.
      formData.append("endereco", data.endereco);
      formData.append("numero", data.numero);
      formData.append("telefone", data.telefone);
      formData.append("username", data.username);
      formData.append("password", data.password);

      // Adicione esta parte para logar o conteúdo do FormData novamente,
      // e se não funcionar, usaremos o debugger
      console.log("--- Conteúdo do FormData para envio ---");
      for (let pair of formData.entries()) {
        console.log(pair[0] + ': ' + pair[1]);
      }
      console.log("---------------------------------------");

      // Certifique-se de que a foto está sendo anexada corretamente como um Blob
      if (data.foto) {
        console.log("Anexando foto ao FormData...");
        try {
          const blob = await (await fetch(data.foto)).blob();
          formData.append("foto", blob, "foto.png");
          console.log("Foto anexada como blob.");
        } catch (fotoError) {
          console.error("Erro ao converter foto para blob:", fotoError);
          alert("Erro ao processar a imagem da foto. Tente novamente.");
          return; // Não envia o formulário se a foto falhar
        }
      } else {
        console.log("Nenhuma foto para anexar.");
        // Se a foto for obrigatória no backend e não estiver sendo enviada, isso causará 400.
        // SE a foto for opcional, tudo bem.
        // Se não for opcional e data.foto for vazio, podemos enviar um valor nulo ou vazio string
        // formData.append("foto", ""); // Isso depende de como o backend lida com 'ImageField' sem arquivo
      }

      try {
        const response = await axios.post("http://127.0.0.1:8000/cadastro/", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        if (response.status === 201 || response.status === 200) {
          alert("Usuário cadastrado com sucesso!");
        }
      } catch (error) {
        console.error("Erro na inserção (Axios Catch):", error);
        if (error.response) {
          // O servidor respondeu com um status de erro (4xx ou 5xx)
          console.error("Dados da resposta de erro do Backend:", error.response.data);
          console.error("Status da resposta de erro do Backend:", error.response.status);
          console.error("Cabeçalhos da resposta de erro do Backend:", error.response.headers);
          alert(`Erro do servidor: ${JSON.stringify(error.response.data || "Erro desconhecido")}`);
        } else if (error.request) {
          // A requisição foi feita mas nenhuma resposta foi recebida
          console.error("Requisição enviada, mas sem resposta:", error.request);
          alert("Erro: Nenhuma resposta do servidor. Verifique a conexão.");
        } else {
          // Algo mais aconteceu ao configurar a requisição
          console.error("Erro na configuração da requisição:", error.message);
          alert(`Erro inesperado: ${error.message}`);
        }
      }
    };

    return (
      <main className="corpo">
        <section className="perfil">
          <Camera onFotoTirada={(imagem) => setValue("foto", imagem)} />
          <form className="formularioCadastro" onSubmit={handleSubmit(onSubmit)}>
            <fieldset>
              <legend>Informações Pessoais</legend>

              <label htmlFor="nome">Nome:</label>
              <input id="nome" type="text" placeholder="Nome Sobrenome" className="caixaTexto" aria-required="true" {...register("nome")} />
              {errors.nome && <p className="error">{errors.nome.message}</p>}

              <label htmlFor="dataNascimento">Data de Nascimento:</label>
              <input id="dataNascimento" type="date" className="caixaTexto" aria-required="true" {...register("dataNascimento")} />
              {errors.dataNascimento && <p className="error">{errors.dataNascimento.message}</p>}

              <label htmlFor="email">E-mail:</label>
              <input id="email" type="email" placeholder="email@email.com" className="caixaTexto" aria-required="true" {...register("email")} />
              {errors.email && <p className="error">{errors.email.message}</p>}

              <label htmlFor="username">Nome de Usuário:</label>
              <input id="username" type="text" placeholder="nomeSobrenome" className="caixaTexto" aria-required="true" {...register("username")} />
              {errors.username && <p className="error">{errors.username.message}</p>}

              <label htmlFor="password" aria-label="Informações sobre os requisitos da senha" aria-describedby="tooltip-senha">
                password:
                <button type="button" className="info-icon">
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
              <input id="password" type="password" placeholder="Senha" className="caixaTexto" {...register("password")} />
              {errors.password && <p className="error">{errors.password.message}</p>}
            </fieldset>

            <fieldset>
              <legend>Endereço</legend>
              <label htmlFor="CEP">CEP: *só números</label>
              <input id="CEP" type="text" placeholder="00000000" className="caixaTexto" maxLength={8} {...register("CEP")} onBlur={(e) => buscarEndereco(e.target.value)} />
              {errors.CEP && <p className="error">{errors.CEP.message}</p>}

              <label htmlFor="numero">Número:</label>
              <input id="numero" type="text" placeholder="10" className="caixaTexto" maxLength={10} {...register("numero")} />
              {errors.numero && <p className="error">{errors.numero.message}</p>}

              <label htmlFor="endereco">Endereço:</label>
              <input id="endereco" type="text" className="caixaTexto" value={endereco} readOnly {...register("endereco")} />
              {errors.endereco && <p className="error">{errors.endereco.message}</p>}

              <label htmlFor="telefone">Telefone:</label>
              <input id="telefone" type="text" className="caixaTexto" placeholder="11988887777" {...register("telefone")} />
              {errors.telefone && <p className="error">{errors.telefone.message}</p>}
            </fieldset>

            <button type="submit" className="btn-acao" aria-label="Enviar formulário">
              Enviar
            </button>
          </form>
        </section>
      </main>
    );
  }
