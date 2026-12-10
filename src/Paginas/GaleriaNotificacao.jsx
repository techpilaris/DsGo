import { useState, useEffect } from "react";
import { Camera } from "../Componentes/Camera";

export function GaleriaNotificacao() {
  const [fotos, setFotos] = useState(() => {
    const salvas = localStorage.getItem("fotos");
    return salvas ? JSON.parse(salvas) : [];
  });

  const [toastVisivel, setToastVisivel] = useState(false);
  const [mensagemToast, setMensagemToast] = useState("");

  // Solicita permissão para notificações do navegador
  useEffect(() => {
    if (Notification.permission === "default") {
      Notification.requestPermission();
    }
  }, []);

  // 📸 Adiciona uma nova foto
  const adicionarFoto = (novaFoto) => {
    const novasFotos = [...fotos, novaFoto];
    setFotos(novasFotos);
    localStorage.setItem("fotos", JSON.stringify(novasFotos));

    // A cada 3 fotos, dispara uma notificação
    if (novasFotos.length % 3 === 0) {
      mostrarNotificacao(novasFotos.length);
    }
  };

  // 🧹 Limpa a galeria
  const limparGaleria = () => {
    if (!window.confirm("Deseja realmente limpar a galeria?")) return;
    localStorage.removeItem("fotos");
    setFotos([]);
  };

  //  Mostra notificação (navegador + interna)
  const mostrarNotificacao = (quantidade) => {
    // Notificação do navegador (externa)
    if (Notification.permission === "granted") {
      new Notification("🎉 Continue assim!", {
        body: `Você já tirou ${quantidade} fotos incríveis!`,
        icon: "https://cdn-icons-png.flaticon.com/512/1829/1829586.png",
      });
    }

    // Toast interno (feito na mão)
    setMensagemToast(`🎉 Uau! Você já tirou ${quantidade} fotos!`);
    setToastVisivel(true);

    // Esconde automaticamente após 3 segundos
    setTimeout(() => setToastVisivel(false), 3000);
  };

  return (
    <main className="conteiner">
      <Camera onFotoTirada={adicionarFoto} />

      <button className="sessao" onClick={limparGaleria}>
        Limpar Galeria
      </button>

      <section className="inventario">
        <h2>Minhas Fotos</h2>
        {fotos.length === 0 && <p>Nenhuma foto salva ainda.</p>}

        <div className="grade-fotos">
          {fotos.map((f, i) => (
            <div className="foto-item" key={i}>
              <img src={f} alt={`Foto ${i + 1}`} />
              <span>Foto {i + 1}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Toast (notificação interna) */}
      {toastVisivel && (
        <div className="toast">
          <p>{mensagemToast}</p>
        </div>
      )}
    </main>
  );
}
