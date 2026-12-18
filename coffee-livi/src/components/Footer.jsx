import "../styles/Footer.css";
import footerBeansImg from "../assets/fotter_image.png";

function Footer() {
  return (
    <footer id="contato" className="footer">
      <img
        src={footerBeansImg}
        alt=""
        aria-hidden="true"
        className="footer-bg-beans"
      />

      <div className="footer-container">
        <div className="footer-brand">
          <a href="#" className="footer-logo">
            Coffee Livi
          </a>
          <p>
            Cafés especiais preparados com grãos selecionados, torra artesanal e
            carinho para acompanhar os teus melhores momentos do dia.
          </p>

          <div className="footer-socials" aria-label="Redes sociais">
            <a href="#inicio" aria-label="Facebook">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M13.5 9H16V6h-2.5C11.57 6 10 7.57 10 9.5V11H8v3h2v7h3v-7h2.2l.8-3H13V9.5c0-.28.22-.5.5-.5z" />
              </svg>
            </a>
            <a href="#inicio" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25zM12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
              </svg>
            </a>
            <a href="#inicio" aria-label="YouTube">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46a2.75 2.75 0 0 0-1.94 1.95A28.8 28.8 0 0 0 2 12a28.8 28.8 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.8 28.8 0 0 0 22 12a28.8 28.8 0 0 0-.42-4.81zM10 15V9l5.2 3-5.2 3z" />
              </svg>
            </a>
            <a href="#inicio" aria-label="Twitter">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h3>Sobre</h3>
          <ul>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#sobre">Diferenciais</a></li>
            <li><a href="#morning">Novidades</a></li>
            <li><a href="#contato">Suporte</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Empresa</h3>
          <ul>
            <li><a href="#sobre">Como funciona</a></li>
            <li><a href="#contato">Termos de serviço</a></li>
            <li><a href="#menu">Preços</a></li>
            <li><a href="#contato">Perguntas frequentes</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Contato</h3>
          <ul className="footer-contact">
            <li>Rua das Palmeiras, 420 — Centro, Chapecó - SC</li>
            <li>+55 (49) 3322-4890</li>
            <li>contato@coffeelivi.com.br</li>
            <li>www.coffeelivi.com.br</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;