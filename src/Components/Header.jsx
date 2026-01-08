import "./Header.css";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import { useContext, useState } from "react";
import {AuthContext} from "../context/AuthContext";

import Logo from "../assets/vanilha_logo.png";

export default function Header() {
    const { logado, login, logout } = useContext(AuthContext);
    const [menuativo, setMenuAtivo] = useState(false);


    return (
        <header>
            <img src={Logo} className="Logo" alt="" />

            <nav className="navegacao">
                <ul>
                    <li><Link to="/">Início</Link></li>
                    <li><Link to="/Home">Home</Link></li>

                    <li><Link to="/Bombandos">Bombando</Link></li>
                    <li><Link to="/MyList">Minha Lista</Link></li>
                </ul>
            </nav>

            <div className="barra_navegacao">
                <button><Search size={20} color="#666"/></button>
                <input type="text" placeholder="O que deseja ver?" className="pesquisa" />
            </div>

            <div className="conta_usuario">
    {logado ? (
        <div className="dropdown_usuario">
            <button
                className="btn_usuario"
                onClick={() => setMenuAtivo(!menuativo)}
            >
                👤 Pedro Xavier
            </button>

            {menuativo && (
                <div className="dropdown_menu">
                    <button>Meu perfil</button>
                    <button>Configurações</button>
                    <button onClick={logout}>Sair</button>
                </div>
            )}
        </div>
    ) : (
        <div className="btn_L_C">
            <button className="btn_login" onClick={login}>Login</button>
            <button className="btn_cadastro" onClick={login}>Cadastrar</button>
        </div>
    )}
</div>

        </header>
        
    )
}