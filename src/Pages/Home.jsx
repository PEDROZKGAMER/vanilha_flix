import "../Styles/Home.css";
import Header from "../Components/Header";
import { useContext } from "react";
import {AuthContext} from "../context/AuthContext";

export default function Home() {
    const { logado } = useContext(AuthContext);

    const filmes = [
        {
            Nome: "CyberPunk: Neon City",
            url_capa: "https://files.passeidireto.com/ad3dc669-5bd3-4834-944c-f70325973000/ad3dc669-5bd3-4834-944c-f70325973000.jpeg",
            Temporada: 2,
        },
        {
            Nome: "The Last of Us",
            url_capa: "https://upload.wikimedia.org/wikipedia/pt/b/be/The_Last_of_Us_capa.png",
            Temporada: 1,
        },
        {
            Nome: "Stranger Things",
            url_capa: "https://upload.wikimedia.org/wikipedia/commons/3/38/Stranger_Things_logo.png",
            Temporada: 4,
        }
    ]

    return (
        <div className="Home">
            <Header />
            <div className="Home_content">
                <div className="exibidor">
                    <span>Top 10 hoje</span>
                    <p>#1 em séries</p>
                </div>

                <div className="title">
                    <p className="titulo_filme">CyberPunk:</p>
                    <span>Neon City</span>

                    <p>Em uma distopia repleta de corrupção e implantes cibernéticos, um mercenário talentoso arrisca tudo para salvar o que resta de sua humanidade.</p>
                </div>

                <div className="informacoes_filme">
                    <button className="assitir">Assistir</button>
                    <button className="mais_info">Ver Informações</button>
                </div>

                <div className="categorias">
                    <span>Ação</span>
                    <span>Anime</span>
                    <span>Ficção Científica</span>
                    <span>Comédia</span>
                    <span>Aventura</span>
                    <span>Suspense</span>
                    <span>Terror</span>
                    <span>Drama</span>
                    <span>Documentários</span>
                </div>
                <div className="continuar_assistindo">
                    <button className="continuar_titulo">
                    <h2>Continuar assistindo</h2>
                    <span>&gt;</span>
                    </button>
                </div>
                <div className="filmes_continuar_assistindo">
                    {filmes.map((filme, idex) => (
                        <div key={idex} className="filme_continuar_assistindo">
                            <img src={filme.url_capa} alt={filme.Nome} />
                            <span className="texto_assistir">Assistir &gt;</span>
                            <p>{filme.Nome} - Temporada {filme.Temporada}</p>
                        </div>
                    ))}
                </div>

                <div className="tops_assistindo">
                    <button className="tops_titulo">
                    <h2>Tops Filmes</h2>
                    <span>&gt;</span>
                    </button>
                </div>
                <div className="filmes_tops_assistindo">
                    {logado ? (
                        filmes.map((filme, index) => (
                            <div key={index} className="filme_tops_assistindo">
                            <img src={filme.url_capa} alt={filme.Nome} />
                            <span className="texto_assistir">{"Assistir >"}</span>
                            <p>{filme.Nome} - Temporada {filme.Temporada}</p>
                            </div>
                        ))
                    ) : (
                    filmes.map((filme, index) => (
                        <div key={index} className="filme_tops_assistindo">
                        <img src={filme.url_capa} alt={filme.Nome} />
                        <span className="texto_assistir">{"Entrar ou Cadastrar >"}</span>
                        <p>{filme.Nome} - Temporada {filme.Temporada}</p>
                        </div>
                    ))
                )}
                </div>
                <div className="escolhidos_assistindo">
                    <button className="escolhidos_titulo">
                    <h2>Escolhidos para você</h2>
                    <span>&gt;</span>
                    </button>
                </div>
                <div className="filmes_escolhidos_assistindo">
                    {filmes.map((filme, index) => (
                        <div key={index} className="filme_escolhidos_assistindo">
                            <img src={filme.url_capa} alt={filme.Nome} />
                            <span className="texto_assistir">Assistir {'>'}</span>
                            <p>{filme.Nome} - Temporada {filme.Temporada}</p>
                        </div>
                    ))}
                </div>
                <div className="personalizadas_assistindo">
                    <button className="personalizadas_titulo">
                    <h2>Recomendações Personalizadas</h2>
                    <span>&gt;</span>
                    </button>
                </div>
                <div className="filmes_personalizadas_assistindo">
                    {filmes.map((filme, index) => (
                        <div key={index} className="filme_personalizadas_assistindo">
                            <img src={filme.url_capa} alt={filme.Nome} />
                            <span className="texto_assistir">Assistir {'>'}</span>
                            <p>{filme.Nome} - Temporada {filme.Temporada}</p>
                        </div>
                    ))}
                </div>
                <div className="tendencias_assistindo">
                    <button className="tendencias_titulo">
                    <h2>Tendências agora</h2>
                    <span>&gt;</span>
                    </button>
                </div>
                <div className="filmes_tendencias_assistindo">
                    {filmes.map((filme, index) => (
                        <div key={index} className="filme_tendencias_assistindo">
                            <img src={filme.url_capa} alt={filme.Nome} />
                            <span className="texto_assistir">Assistir {'>'}</span>
                            <p>{filme.Nome} - Temporada {filme.Temporada}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}