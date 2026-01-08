import "./Footer.css";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-section">
                    <h4>Navegação</h4>
                    <a href="#">Início</a>
                    <a href="#">Séries</a>
                    <a href="#">Filmes</a>
                </div>
                <div className="footer-section">
                    <h4>Ajuda</h4>
                    <a href="#">Central de Ajuda</a>
                    <a href="#">Termos de Uso</a>
                </div>
                <div className="footer-section">
                    <h4>Conta</h4>
                    <a href="#">Minha Conta</a>
                    <a href="#">Dispositivos</a>
                </div>
            </div>
            <p className="footer-bottom">© 2024 Flix Inc. Todos os direitos reservados.</p>
        </footer>
    );
}