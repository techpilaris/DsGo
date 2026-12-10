import { useEffect, useState } from "react";
import { Camera } from "../Componentes/Camera";
import ImageList from "@mui/material/ImageList";
import ImageListItem from "@mui/material/ImageListItem";
import ImageListItemBar from "@mui/material/ImageListItemBar";

export function GaleriaFotos() {
  const [fotos, setFotos] = useState(() => {
    const salvas = localStorage.getItem("fotos");
    return salvas ? JSON.parse(salvas) : [];
  });
  const [fotoSelecionada, setFotoSelecionada] = useState(null);
  const [toastVisivel, setToastVisivel] = useState(false);
  const [mensagemToast, setMensagemToast] = useState("");

  useEffect(() => {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
  }, []);

  const dispararAviso = (quantidade) => {
    if ("Notification" in window && Notification.permission === "granted") {
      new Notification("🎉 Continue assim!", {
        body: `Você já tem ${quantidade} fotos na galeria!`,
      });
    }
    setMensagemToast(`🎉 Você já tem ${quantidade} fotos na galeria!`);
    setToastVisivel(true);
    setTimeout(() => setToastVisivel(false), 3000);
  };

  const adicionarFoto = (novaFoto) => {
    const novasFotos = [...fotos, novaFoto];
    setFotos(novasFotos);
    localStorage.setItem("fotos", JSON.stringify(novasFotos));

    if (novasFotos.length % 3 === 0) {
      dispararAviso(novasFotos.length);
    }
  };

  const excluirFoto = (indiceAlvo) => {
    const atualizadas = fotos.filter((_, i) => i !== indiceAlvo);
    setFotos(atualizadas);
    localStorage.setItem("fotos", JSON.stringify(atualizadas));
    if (fotoSelecionada === atualizadas[indiceAlvo]) {
      setFotoSelecionada(null);
    }
  };

  const limparGaleria = () => {
    if (!window.confirm("Deseja realmente limpar a galeria?")) return;
    localStorage.removeItem("fotos");
    setFotos([]);
    setFotoSelecionada(null);
  };

  return (
    <main className="conteiner">
      <Camera onFotoTirada={adicionarFoto} />

      <div className="acoes-galeria">
        <button
          type="button"
          className="sessao"
          onClick={limparGaleria}
          aria-label="Limpar todas as imagens"
        >
          Limpar Galeria
        </button>
      </div>

      {fotoSelecionada && (
        <div className="visualizador-foto" role="region" aria-label="Foto ampliada">
          <img src={fotoSelecionada} alt="Foto selecionada" />
          <button type="button" onClick={() => setFotoSelecionada(null)}>
            Fechar visualização
          </button>
        </div>
      )}

      <section className="inventario" aria-label="Galeria de fotos">
        <h2>Minhas Fotos</h2>
        {fotos.length === 0 && <p>Nenhuma foto salva ainda.</p>}

        {/* Mesmo padrão de inventário em grid de 3 fotos por linha */}
        <ImageList cols={3} gap={12} className="grade-tres-colunas">
          {fotos.map((f, i) => (
            <ImageListItem key={i}>
              <img
                src={f}
                alt={`Foto ${i + 1}`}
                loading="lazy"
                onClick={() => setFotoSelecionada(f)}
                style={{ cursor: "pointer", borderRadius: "8px" }}
              />
              <ImageListItemBar
                title={`Foto ${i + 1}`}
                position="below"
                actionIcon={
                  <button
                    type="button"
                    className="btn-excluir-foto"
                    aria-label={`Excluir Foto ${i + 1}`}
                    onClick={() => excluirFoto(i)}
                  >
                    Excluir
                  </button>
                }
              />
            </ImageListItem>
          ))}
        </ImageList>
      </section>

      {toastVisivel && (
        <div className="toast" role="status">
          <p>{mensagemToast}</p>
        </div>
      )}
    </main>
  );
}