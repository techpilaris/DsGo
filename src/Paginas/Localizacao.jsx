// src/App.jsx
import { useState } from "react";
import { MapaEscola } from "../Componentes/MapaEscola";
import { ControleAluno } from "../Paginas/ControleAluno";

export function Localizacao() {
  const [alunoPos, setAlunoPos] = useState([20, 20]); // posição inicial

  const moverAluno = (direcao) => {
    setAlunoPos(([lat, lng]) => {
      switch (direcao) {
        case "cima":
          return [lat + 5, lng];
        case "baixo":
          return [lat - 5, lng];
        case "esquerda":
          return [lat, lng - 5];
        case "direita":
          return [lat, lng + 5];
        default:
          return [lat, lng];
      }
    });
  };

  return (
    <div>
      <h1>Caça ao Pokemon</h1>
      <MapaEscola alunoPos={alunoPos} />
      <ControleAluno mover={moverAluno} />
    </div>
  );
}


