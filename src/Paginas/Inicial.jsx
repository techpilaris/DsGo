import logo from '../assets/logoNovo.png';
import axios from 'axios';
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';

const schemaLogin = z.object({
  username: z.string()
    .min(1, 'Informe um nome')
    .max(25, 'Informe no máximo 25 caracteres'),
  password: z.string()
    .min(1, 'Informe uma senha')
    .max(15, 'Informe no máximo 15 caracteres')
});


export function Inicial() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(schemaLogin)
  });

  async function obterDadosFormulario(data) {
    console.log(data.username)
   console.log(data.password)
   navigate('/dsgo');
  //   try {

  //     const response = await axios.post('http://127.0.0.1:8000/login/', {
  //       username: data.username,
  //       password: data.password
  //     });

  //     const { access, refresh } = response.data;
  //     localStorage.setItem('access_token', access);
  //     localStorage.setItem('refresh_token', refresh);

  //     console.log('Login bem-sucedido!');
  //     navigate('/dsgo');

  //   } catch (error) {
  //     console.error('Erro de autenticação', error);
  //     alert("Dados Inválidos, por favor verifique suas credenciais");
  //   }
  }


  return (
    <main className="inicial">
      <img src={logo} className="logo" alt="Logo DS GO" />

      <form className='formulario' onSubmit={handleSubmit(obterDadosFormulario)}>
        <h2 className='titulo'>Login</h2>
        <label htmlFor='user'>Usuário:</label>
        <input
          type='text'
          id='username'
          required
          className='caixaTexto'
          placeholder='userName'
          {...register('username')} />
        {errors.username && <p>{errors.username.message}</p>}

        <label htmlFor='password'>Senha:</label>
        <input
          type='password'
          id='password'
          className='caixaTexto'
          required
          placeholder='*****'
          {...register('password')} />
        {errors.password && <p>{errors.password.message}</p>}

        <button type='submit' className='btnLogin' aria-label='Entrar no jogo DS Go'>
          Entrar
        </button>
        <button type="button"
          className="btnLogin"
          aria-label="Cadastre-se"
          onClick={() => navigate('/cadastro')}>
          Cadastre-se
        </button>
      </form>


    </main>
  );
}
