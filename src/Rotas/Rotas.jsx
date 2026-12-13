import { Routes, Route } from "react-router-dom";
import { Inicial } from "../Paginas/Inicial";
import { DSGo } from "../Paginas/DSGo";
import { Missao } from "../Paginas/Missao";
import { Inventario } from "../Paginas/Inventario";
import { Localizacao } from "../Paginas/Localizacao";
import { CadUsuario } from "../Paginas/CadUsuario";
import { EditarUsuario } from "../Paginas/EditarUsuario";
import { CadMissao } from "../Paginas/CadMissao";
import { GaleriaNotificacao } from "../Paginas/GaleriaNotificacao";

export function Rotas() {
  return (
    <Routes>
      <Route path="/" element={<Inicial />} />
      <Route path="cadastro" element={<CadUsuario />} />

      <Route path="/dsgo" element={<DSGo />}>
        <Route path="missao" element={<Missao />} />
        <Route path="inventario" element={<Inventario />} />
        <Route path="perfil" element={<EditarUsuario />} />
        <Route path="perfil/:id" element={<EditarUsuario />} />
        <Route path="localizacao" element={<Localizacao />} />
        <Route path="galeria" element={<GaleriaNotificacao />} />
        <Route path="cadUsuario" element={<CadUsuario />} />
        <Route path="cadMissao" element={<CadMissao />} />
      </Route>
    </Routes>
  );
}