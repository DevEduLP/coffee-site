import { useEffect, useState } from "react";
import "../styles/Navbar.css";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="navbar-container">
        <a href="#inicio" className="navbar-logo" onClick={handleLinkClick}>
          Coffee Livi
        </a>

        <button
          type="button"
          className={`navbar-toggle ${menuOpen ? "is-open" : ""}`}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="navbar-drawer"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>

        <div
          id="navbar-drawer"
          className={`navbar-menu ${menuOpen ? "is-open" : ""}`}
        >
          <nav className="navbar-links" aria-label="Navegação principal">
            <a href="#" onClick={handleLinkClick}>Início</a>
            <a href="#menu" onClick={handleLinkClick}>Menu</a>
            <a href="#sobre" onClick={handleLinkClick}>Sobre nós</a>
            <a href="#contato" onClick={handleLinkClick}>Contato</a>
          </nav>

          <div className="navbar-actions">
            <a
              href="#login"
              className="navbar-login"
              onClick={handleLinkClick}
            >
              Entrar
            </a>
            <a
              href="#menu"
              className="navbar-cta"
              onClick={handleLinkClick}
            >
              Pedir agora
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;