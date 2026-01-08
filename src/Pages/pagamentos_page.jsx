import "../Styles/pagamentos_page.css";
import Header from "../Components/Header";
import {useScrollReveal} from "../hooks/useScrollReveal";

export default function PagamentosPage() {
    useScrollReveal();


    const sobre_recursos = [
        {
            preco_mensal: "R$ 19.90",
            qualidade_video: "Boa",
            resolucao: "720p",
            telas_simultaneas: "1",
            Downloads: "--",
            audio_espacial: "--"
        },
        {
            preco_mensal: "R$ 39.99",
            qualidade_video: "Ótima",
            resolucao: "1080p",
            telas_simultaneas: "2",
            Downloads: "✓",
            audio_espacial: "--"
        },
        {
            preco_mensal: "R$ 50.90",
            qualidade_video: "excepcional",
            resolucao: "4K + HDR",
            telas_simultaneas: "4",
            Downloads: "✓",
            audio_espacial: "✓"
        }
    ]

    return(
        <>
            <div className="pagamentos_menu">
                <Header/>
                <div className="pagamentos_content">
                    <div className="hero_pagamento">
                        <div className="titulo_pagamento">
                            <h1>Encontre o plano perfeito para você</h1>
                            <p>Assista a tudo o que quiser, sem anúncios. Cancele online a qualquer momento.</p>
                        </div>
                    </div>

                    <div className="cards_container reveal">
                        <div className="card_pagamento">
                            <h2>Básico</h2>
                            <p className="valor">R$ 29,90/mês</p>
                            <p>Qualidade de video boa em HD (720p).<br/><span>Assista no celular, computador e no tablet</span></p>
                            <button className="btn_assinar">Assinar</button>
                            <nav className="sobre">
                                <ul>
                                    <li><span>✓</span> Qualidade de video boa (720p)</li>
                                    <li><span>✓</span> Assista em qualquer aparelho</li>
                                    <li><span>✓</span> 1 tela simultânea</li>
                                </ul>
                            </nav>
                        </div>
                        <div className="card_pagamento popular">
                            <div className="badge">Mais Popular</div>
                            <h2>Plano Semestral</h2>
                            <p className="valor">R$ 149,90 a cada 6 meses</p>
                            <p>Economize com o plano semestral. Qualidade 4K e benefícios extras.<br/><span>Assista em até 2 telas simultaneamente</span></p>
                            <button className="btn_assinar">Assinar</button>
                            <nav className="sobre">
                                <ul>
                                    <li><span>✓</span> Qualidade de vídeo 4K</li>
                                    <li><span>✓</span> Assista em qualquer aparelho</li>
                                    <li><span>✓</span> Até 2 telas simultâneas</li>
                                    <li><span>✓</span> Downloads ilimitados</li>
                                </ul>
                            </nav>
                        </div>
                        <div className="card_pagamento">
                            <h2>Plano Anual</h2>
                            <p className="valor">R$ 279,90 por ano</p>
                            <p>O melhor custo-benefício. Acesso completo a todo o catálogo.<br/><span>Assista em até 4 telas simultaneamente</span></p>
                            <button className="btn_assinar">Assinar</button>
                            <nav className="sobre">
                                <ul>
                                    <li><span>✓</span> Qualidade de vídeo 4K</li>
                                    <li><span>✓</span> Assista em qualquer aparelho</li>
                                    <li><span>✓</span> Até 4 telas simultâneas</li>
                                    <li><span>✓</span> Downloads ilimitados</li>
                                    <li><span>✓</span> Acesso antecipado a lançamentos</li>
                                </ul>
                            </nav>
                        </div>
                    </div>

                    <div className="sobre_recursos reveal">
                        <h2>Sobre os recursos</h2>
                        <div className="sobre_recursos_container">
                            <table>
                                <thead>
                                    <tr>
                                        <th style={{textAlign: "justify"}}>Rescursos</th>
                                        <th>Básico</th>
                                        <th>Semestral</th>
                                        <th>Anual</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>Preço mensal</td>
                                        <td>{sobre_recursos[0].preco_mensal}</td>
                                        <td>{sobre_recursos[1].preco_mensal}</td>
                                        <td>{sobre_recursos[2].preco_mensal}</td>
                                    </tr>
                                    <tr>
                                        <td>Qualidade de vídeo</td>
                                        <td>{sobre_recursos[0].qualidade_video}</td>
                                        <td>{sobre_recursos[1].qualidade_video}</td>
                                        <td>{sobre_recursos[2].qualidade_video}</td>
                                    </tr>
                                    <tr>
                                        <td>Resolução</td>
                                        <td>{sobre_recursos[0].resolucao}</td>
                                        <td>{sobre_recursos[1].resolucao}</td>
                                        <td>{sobre_recursos[2].resolucao}</td>
                                    </tr>
                                    <tr>
                                        <td>Telas Simultâneas</td>
                                        <td>{sobre_recursos[0].telas_simultaneas}</td>
                                        <td>{sobre_recursos[1].telas_simultaneas}</td>
                                        <td>{sobre_recursos[2].telas_simultaneas}</td>
                                    </tr>
                                    <tr>
                                        <td>Downloads</td>
                                        <td>{sobre_recursos[0].Downloads}</td>
                                        <td>{sobre_recursos[1].Downloads}</td>
                                        <td>{sobre_recursos[2].Downloads}</td>
                                    </tr>
                                    <tr>
                                        <td>Áudio Espacial</td>
                                        <td>{sobre_recursos[0].audio_espacial}</td>
                                        <td>{sobre_recursos[1].audio_espacial}</td>
                                        <td>{sobre_recursos[2].audio_espacial}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="faq_section reveal">
                        <div className="faq_container">
                            <h2>Perguntas Frequentes</h2>
                            <div className="faq_items">
                                <div className="faq_item">
                                    <h3>Posso mudar de plano depois?</h3>
                                    <p>Sim! Você pode fazer upgrade ou downgrade do seu plano a qualquer momento através da página da sua conta.</p>
                                </div>
                                <div className="faq_item">
                                    <h3>Como cancelo minha assinatura?</h3>
                                    <p>O cancelamento é simples e sem burocracia. Basta acessar as configurações da conta e clicar em "Cancelar Assinatura". Você continuará com acesso até o fim do ciclo de cobrança.</p>
                                </div>
                                <div className="faq_item">
                                    <h3>O que está incluído no StreamFlow?</h3>
                                    <p>Você tem acesso ilimitado a milhares de filmes, séries, documentários e produções originais premiadas. Tudo isso sem comerciais.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}