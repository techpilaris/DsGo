import { useRef, useState, useEffect } from "react";

export function Camera({ onFotoTirada }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const [foto, setFoto] = useState(null);

  const desligarCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  const iniciarCamera = async () => {
    desligarCamera();

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (error) {
      console.error("Erro ao acessar a câmera:", error);
    }
  };

  // Inicia a câmera automaticamente e desliga ao sair da tela
  useEffect(() => {
    iniciarCamera();

    return () => {
      desligarCamera();
    };
  }, []);

  const tirarFoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const ctx = canvas.getContext("2d");

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const imagem = canvas.toDataURL("image/png");
    setFoto(imagem);
    desligarCamera();

    if (onFotoTirada) {
      onFotoTirada(imagem); // envia a foto para o componente pai
    }
  };

  const reiniciar = () => {
    setFoto(null);
    iniciarCamera();
  };

  return (
    <section className="camera-box">
      <h2>Captura de Imagem</h2>

      <div className="preview">
        {!foto ? (
          <video ref={videoRef} autoPlay playsInline aria-label="Fluxo da câmera" />
        ) : (
          <img src={foto} alt="Foto capturada" />
        )}
      </div>

      <div className="botoes">
        {!foto ? (
          <button type="button" onClick={tirarFoto} className="btn-acao">
            Tirar Foto
          </button>
        ) : (
          <button type="button" onClick={reiniciar} className="btn-secundario">
            Nova Foto
          </button>
        )}
      </div>

      <canvas ref={canvasRef} style={{ display: "none" }}></canvas>
    </section>
  );
}