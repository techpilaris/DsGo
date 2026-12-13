export const missoesIniciais = [
  {
    id: 1,
    titulo: "Logica de Programação",
    missao: "Python",
    descricao: "Qual o nome do operador que retorna o resto de uma divisão inteira?",
    respostaCorreta: "Módulo",
    figura: "/src/assets/Dori.png",
  },
  {
    id: 2,
    titulo: "Logica de Programação",
    missao: "Python",
    descricao: "Qual o resultado de 10 % 3",
    respostaCorreta: "1",
    figura: "/src/assets/marciaMochila.png",
  },
  {
    id: 3,
    titulo: "Logica de Programação",
    missao: "Python",
    descricao: "Qual o tipo de dado usado para armazenar números inteiros sem casas decimais?",
    respostaCorreta: "Inteiro",
    figura: "/src/assets/ferAvatar.png",
  },
  {
    id: 4,
    titulo: "Logica de Programação",
    missao: "Lógica",
    descricao: "Qual o nome do espaço na memória cujo valor pode mudar durante a execução do programa?",
    respostaCorreta: "Variável",
    figura: "/src/assets/maryAvatar.png",
  },
  {
    id: 5,
    titulo: "Logica de Programação",
    missao: "Lógica",
    descricao: "Qual estrutura condicional executa um bloco apenas quando uma condição é verdadeira?",
    respostaCorreta: "If",
    figura: "/src/assets/ferAvatar.png",
  },
  {
    id: 6,
    titulo: "Logica de Programação",
    missao: "Lógica",
    descricao: "Qual estrutura de repetição é mais indicada quando se sabe previamente quantas vezes repetir?",
    respostaCorreta: "For",
    figura: "/src/assets/maryAvatar.png",
  },
  {
    id: 7,
    titulo: "Banco de dados",
    missao: "O que eu sou?",
    descricao: "Toda tabela tem?",
    respostaCorreta: "Chave Primaria",
    figura: "/src/assets/marciaMochila.png",
  },
  {
    id: 8,
    titulo: "Logica de Programação",
    missao: "Boas Práticas",
    descricao: "Um codigo de excelecia tem .... code",
    respostaCorreta: "Clean",
    figura: "/src/assets/Dori.png",
  },
  {
    id: 9,
    titulo: "Logica de Programação",
    missao: "Python",
    descricao: "Qual bloco de código reutilizável executa uma tarefa específica e pode receber entradas?",
    respostaCorreta: "Função",
    figura: "/src/assets/michel.png",
  },
];

export const missoes = missoesIniciais;

const STORAGE_KEY = "dsgo_missoes_v1";

/**
 * Carrega as missões salvas no navegador ou retorna as missões iniciais da aula.
 */
export function obterMissoes() {
  try {
    const salvo = localStorage.getItem(STORAGE_KEY);
    if (!salvo) return missoesIniciais;
    const parsed = JSON.parse(salvo);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : missoesIniciais;
  } catch {
    return missoesIniciais;
  }
}

export function salvarMissoes(listaMissoes) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(listaMissoes));
}