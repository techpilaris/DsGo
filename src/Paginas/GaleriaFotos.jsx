import { useState } from "react";
import { Camera } from "../Componentes/Camera";
import ImageList from "@mui/material/ImageList";
import ImageListItem from "@mui/material/ImageListItem";
import ImageListItemBar from "@mui/material/ImageListItemBar";

export function GaleriaFotos() {
  const [fotos, setFotos] = useState(() => {
    const salvas = localStorage.getItem("fotos");
    return salvas ? JSON.parse(salvas) : [];
  });
  // const [fotoAtual, setFotoAtual] = useState(null);

  const adicionarFoto = (novaFoto) => {
    const novasFotos = [...fotos, novaFoto];
    setFotos(novasFotos);
    localStorage.setItem("fotos", JSON.stringify(novasFotos));
  };


   const limparGaleria = () => {
      if (!window.confirm("Deseja realmente limpar a galeria?")) return;

    localStorage.removeItem("fotos");
   
    setFotos([]);
  };



  return (
    <main className="conteiner">
      <Camera onFotoTirada={adicionarFoto} />
       <button
         className="sessao"
          onClick={limparGaleria}
          aria-label="Limpar todas as imagens"
        >
          Limpar Galeria
        </button>

      <section className="inventario" aria-label="Galeria de fotos">
        <h2>Minhas Fotos</h2>
        {fotos.length === 0 && <p>Nenhuma foto salva ainda.</p>}

        <ImageList cols={3} gap={8}>
          {fotos.map((f, i) => (
            <ImageListItem key={i} onClick={() => setFotoAtual(f)}>
              <img
                src={f}
                alt={`Foto ${i + 1}`}
                loading="lazy"
                style={{ cursor: "pointer", borderRadius: "8px" }}
              />
              <ImageListItemBar title={`Foto ${i + 1}`} position="below" />
            </ImageListItem>
          ))}
        </ImageList>
      </section>


    </main>
  );
}
