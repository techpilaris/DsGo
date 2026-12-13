import missao from '../assets/missao_tratado.png';
import mapa from '../assets/mapa_tratado.png';
import bau from '../assets/bau_tratado.png';
import camera from '../assets/camera_tratado.png';
import { Link } from 'react-router-dom'
export function Menu() {
    return (
        <nav className='menu' aria-label="Menu principal do jogo">
            <ul>
                <Link to='missao'>
                    <li>
                        <figure>
                            <img src={missao} alt="Missões" />
                            <figcaption>Missões</figcaption>
                        </figure>
                    </li>
                </Link>

                <li> <Link to='inventario'>
                    <figure>
                        <img src={bau} alt="Inventário" />
                        <figcaption>Inventário</figcaption>
                    </figure>
                </Link>
                </li>

                <li>
                    <Link to='perfil'>
                        <figure>
                            <img src={camera} alt="perfil" />
                            <figcaption>Perfil</figcaption>
                        </figure>
                    </Link>
                </li>

                <li>
                    <Link to='localizacao'>
                        <figure>
                            <img src={mapa} alt="GeoLocalização" />
                            <figcaption>GeoLocalização</figcaption>
                        </figure>
                    </Link>
                </li>

                <li>
                    <Link to='galeria'>
                        <figure>
                            <img src={camera} alt="galeria" />
                            <figcaption>Galeria</figcaption>
                        </figure>
                    </Link>

                </li>
            </ul>
        </nav>
    )
}