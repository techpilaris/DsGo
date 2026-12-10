import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { Menu } from "../Componentes/Menu";
//import { MissoesLogica } from "./MissoesLogica";
import { GaleriaFotos } from "./GaleriaFotos";
import { GeolocalizacaoMapa } from "./GeolocalizacaoMapa";

export function DSGo() {
  const [abaAtiva, setAbaAtiva] = useState("missoes");
  const navigate = useNavigate();

  return (
    <main className="corpo dsgo-layout">
      <div className="conteudo-principal">
        <Outlet />

        {abaAtiva === "missoes" && <MissoesLogica />}
        {abaAtiva === "galeria" && <GaleriaFotos />}
        {abaAtiva === "geo" && <GeolocalizacaoMapa />}
      </div>

      <Menu />

      <nav className="dock-menu" aria-label="Atalhos principais estilo dock">
        <button
          type="button"
          className={`dock-item ${abaAtiva === "missoes" ? "ativo" : ""}`}
          onClick={() => setAbaAtiva("missoes")}
        >
          🧩 <span>Missões</span>
        </button>
        <button
          type="button"
          className={`dock-item ${abaAtiva === "galeria" ? "ativo" : ""}`}
          onClick={() => setAbaAtiva("galeria")}
        >
          🖼️ <span>Galeria</span>
        </button>
        <button
          type="button"
          className={`dock-item ${abaAtiva === "geo" ? "ativo" : ""}`}
          onClick={() => setAbaAtiva("geo")}
        >
          🧭 <span>Geo &amp; Rota</span>
        </button>
        <button
          type="button"
          className="dock-item"
          onClick={() => navigate("/cadastro")}
        >
          📝 <span>Cadastro</span>
        </button>
      </nav>
    </main>
  );
}