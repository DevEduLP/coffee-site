import "../styles/MorningBanner.css";
import morningCupImg from "../assets/cup.png"; 
import morningBeansImg from "../assets/coffee_bean.png";

function MorningBanner() {
  return (
    <section id="morning" className="morning-banner">
      <div className="morning-banner-overlay" aria-hidden="true" />

      <div className="morning-banner-container">
        <div className="morning-banner-content">
          <h2>Tenha uma manhã incrível</h2>
          <p>
            Oferecemos uma manhã incrível para melhorar ainda mais a sua
            produtividade no dia a dia.
          </p>
          <a href="#menu" className="morning-banner-btn">
            Pedir agora
          </a>
        </div>

        <div className="morning-banner-visual">
          <img
            src={morningBeansImg}
            alt=""
            aria-hidden="true"
            className="morning-banner-beans"
          />
          <img
            src={morningCupImg}
            alt="Copo de café"
            className="morning-banner-cup"
          />
        </div>
      </div>
    </section>
  );
}

export default MorningBanner;