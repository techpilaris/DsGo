export const usuarioInicial = {
  id: 1,
  nome: "Fernanda Silva",
  dataNascimento: "1995-04-12",
  email: "fernanda.silva@exemplo.com",
  username: "fernanda_",
  password: "$her221B",
  CEP: "13140000",
  numero: "500",
  endereco: "Parque Brasil 500, Paulínia - SP",
  telefone: "19988887777",
  foto: "",
};

const STORAGE_KEY = "dsgo_usuario_v1";

/**
 * Carrega os dados do usuário salvos no navegador ou retorna o perfil inicial da aula.
 */
export function obterUsuario() {
  try {
    const salvo = localStorage.getItem(STORAGE_KEY);
    if (!salvo) return usuarioInicial;
    const parsed = JSON.parse(salvo);
    return parsed && typeof parsed === "object"
      ? { ...usuarioInicial, ...parsed }
      : usuarioInicial;
  } catch {
    return usuarioInicial;
  }
}

/**
 * Persiste os dados editados do usuário no localStorage.
 */
export function salvarUsuario(dadosAtualizados) {
  const atual = obterUsuario();
  const proximo = {
    ...atual,
    ...dadosAtualizados,
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(proximo));
  return proximo;
}