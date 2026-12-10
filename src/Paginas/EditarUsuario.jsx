import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useParams } from "react-router-dom";
import axios from "axios";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Camera } from "../Componentes/Camera";

const schema = z.object({
  nome: z.string(),
  dataNascimento: z.string(),
  email: z.string().email(),
  CEP: z.string(),
  endereco: z.string(),
  numero: z.string(),
  telefone: z.string(),
  username: z.string(),
  senha: z.string(),
  foto: z.string().optional()
});

export function EditarUsuario() {
  const { id } = useParams();
  const [endereco, setEndereco] = useState("");
  const [fotoAtual, setFotoAtual] = useState(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(schema)
  });

  useEffect(() => {
    axios.get(`http://127.0.0.1:8000/cadastro/${id}/`)
      .then(res => {
        const usuario = res.data;
        setValue("nome", usuario.nome);
        setValue("dataNascimento", usuario.dataNascimento);
        setValue("email", usuario.email);
        setValue("CEP", usuario.CEP);
        setValue("endereco", usuario.endereco);
        setValue("numero", usuario.numero);
        setValue("telefone", usuario.telefone);
        setValue("username", usuario.username);
        setValue("senha", usuario.senha);
        setFotoAtual(usuario.foto); // Foto atual
      })
      .catch(err => console.error(err));
  }, [id]);

  const CEP = watch("CEP");

  const buscarEndereco = async (CEPValue) => {
    if (CEPValue.length === 8) {
      const res = await fetch(`https://viacep.com.br/ws/${CEPValue}/json/`);
      const data = await res.json();
      if (!data.erro) {
        const enderecoCompleto = `${data.logradouro}, ${data.bairro}, ${data.localidade} - ${data.uf}`;
        setEndereco(enderecoCompleto);
        setValue("endereco", enderecoCompleto);
      }
    }
  };

  const onSubmit = async (data) => {
    const formData = new FormData();
    for (let key in data) {
      formData.append(key, data[key]);
    }

    if (data.foto && data.foto.startsWith("data:image")) {
      const blob = await (await fetch(data.foto)).blob();
      formData.append("foto", blob, "foto.png");
    }

    try {
      await axios.put(`http://127.0.0.1:8000/cadastro/${id}/`, formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      alert("Cadastro atualizado com sucesso!");
    } catch (error) {
      console.error("Erro:", error.response?.data || error);
    }
  };

  return (
    <main className="corpo">
      <section className="perfil">
        <h2>Editar Cadastro</h2>
        <Camera onFotoTirada={(imagem) => setValue("foto", imagem)} />
        {fotoAtual && (
          <div>
            <h4>Foto atual:</h4>
            <img src={fotoAtual} alt="Foto atual" width={150} />
          </div>
        )}
        <form onSubmit={handleSubmit(onSubmit)}>
          <input {...register("nome")} placeholder="Nome" />
          {errors.nome && <p>{errors.nome.message}</p>}

          <input {...register("dataNascimento")} type="date" />
          {errors.dataNascimento && <p>{errors.dataNascimento.message}</p>}

          <input {...register("email")} type="email" />
          {errors.email && <p>{errors.email.message}</p>}

          <input {...register("CEP")} onBlur={(e) => buscarEndereco(e.target.value)} />
          {errors.CEP && <p>{errors.CEP.message}</p>}

          <input {...register("endereco")} value={endereco} readOnly />
          {errors.endereco && <p>{errors.endereco.message}</p>}

          <input {...register("numero")} />
          {errors.numero && <p>{errors.numero.message}</p>}

          <input {...register("telefone")} />
          {errors.telefone && <p>{errors.telefone.message}</p>}

          <input {...register("username")} />
          {errors.username && <p>{errors.username.message}</p>}

          <input {...register("senha")} type="password" />
          {errors.senha && <p>{errors.senha.message}</p>}

          <button type="submit">Salvar Alterações</button>
        </form>
      </section>
    </main>
  );
}
