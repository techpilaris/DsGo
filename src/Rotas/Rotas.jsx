
import { Routes, Route } from "react-router-dom";
import { Inicial } from "../Paginas/Inicial";
import { DSGo } from "../Paginas/DSGo";
import { Missao} from "../Paginas/Missao";
import { Inventario } from "../Paginas/Inventario";
import { Camera } from "../Componentes/Camera";
///import { GeolocalizacaoMapa } from "../Paginas/GeolocalizacaoMapa";
//import {Localizacao } from '../Paginas/Localizacao';
import { CadUsuario } from '../Paginas/CadUsuario';
//import { GaleriaFotos } from '../Paginas/GaleriaFotos';
import { EditarUsuario } from "../Paginas/EditarUSuario";
import { CadMissao } from '../Paginas/CadMissao';
//import { NovaLocalizacao } from '../Paginas/NovaLocalizacao';
import { Jogo1 } from '../Paginas/Jogo1';
import { GaleriaNotificacao } from "../Paginas/GaleriaNotificacao";
import { GeoJogoCidade } from "../Paginas/GeoJogoCidade";

export function Rotas() {
    return (
        <Routes>
            <Route path="cadastro" element={<CadUsuario/>} />
            <Route path="/" element={<Inicial />} />
            <Route path="/dsgo" element={<DSGo />} >  
                
                <Route path="missao" element={<Missao />} /> 
                  <Route path="inventario" element={<Inventario/>} />
                  <Route path='localizacao' element={<GeoJogoCidade/>}/>
                  <Route path='galeria' element={<GaleriaNotificacao/>}/>
                  <Route path="editarUsuario/:id" element={<EditarUsuario />} />
                  <Route path="cadUsuario" element={<CadUsuario />} />
                  <Route path="cadMissao" element={<CadMissao />} />
            </Route>   
        </Routes>
    );
}       