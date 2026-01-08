import "../Styles/landingpage.css";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { Link } from "react-router-dom";

export default function LandingPage() {
    useScrollReveal();
    return (
        <div className="landing-page">
            <Header />

            <section className="hero">
                <div className="hero-overlay"></div>
                <div className="hero-content">
                    <h1>O Cinema que te <span>Entende.</span></h1>
                    <p>Assista a milhares de filmes e séries com recomendações personalizadas por nossa IA exclusiva. Cancele quando quiser.</p>
                    <div className="email-form">
                        <input type="email" placeholder="Seu melhor e-mail" />
                        <button>Começar Agora</button>
                    </div>
                    <small>Teste grátis por 30 dias. Cancele online a qualquer momento.</small>
                </div>
            </section>

            <section className="features">
                <div className="features-container reveal">
                    <h2>Por que escolher a Flix?</h2>
                    <p>Tecnologia de ponta para a melhor experiência de entretenimento.</p>
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="icon">4K</div>
                            <img src="" alt="" />
                            <h3>Qualidade 4K HDR</h3>
                            <p>Imagens cristalinas e cores vibrantes como no cinema.</p>
                        </div>
                        <div className="feature-card">
                            <h3>Assista onde quiser</h3>
                            <p>Disponível na sua TV, computador, tablet e smartphone.</p>
                        </div>
                        <div className="feature-card">
                            <h3>IA Integrada</h3>
                            <p>Descubra novos favoritos conversando com nosso chatbot.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="trending">
                <div className="trending-container reveal">
                    <h3>Tendências agora</h3>
                    <div className="movies-grid">
                        <div className="movie-card">
                            <div className="movie-poster" style={{backgroundImage: "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-K7e4Ewq8dn1phisD47Zup7CsbohLvnrl2w&s')"}}></div>
                            <p>Coringa</p>
                            <small>Comedia • 2024</small>
                        </div>
                        <div className="movie-card">
                            <div className="movie-poster" style={{backgroundImage: "url('https://play-lh.googleusercontent.com/kHt8qbche40zkE6yZwA8IUe5ARINp4PjrJ5mi622GEzQFYWCaGTQDAl58rrRKRKyhnD2')"}}></div>
                            <p>Cars 1</p>
                            <small>Ação • 2023</small>
                        </div>
                        <div className="movie-card">
                            <div className="movie-poster" style={{backgroundImage: "url('https://br.web.img3.acsta.net/medias/nmedia/18/97/52/82/20534159.jpg')"}}></div>
                            <p>As Branquelas</p>
                            <small>Comedia • Novo</small>
                        </div>
                    </div>
                </div>
            </section>

            <section className="cta">
                <div className="cta-content reveal">
                    <h2>Pronto para assistir?</h2>
                    <p>Crie sua conta agora e tenha acesso ilimitado.</p>
                    <div className="cta-buttons">
                        <Link to={"/pagamentos"} className="primary-btn">Assinar agora</Link>
                        <button className="secondary-btn">Saiba Mais</button>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}