import { featuresData } from "../data/coffeeData";
import "../styles/WhyUsSection.css";

function WhyUsSection() {
  return (
    <section className="why-us">
      <div className="why-us-container">
        <div className="why-us-header">
          <h2>Por que somos diferentes?</h2>
          <p>
            Não fazemos apenas café — fazemos o teu dia melhorar desde o
            primeiro gole.
          </p>
        </div>

        <div className="why-us-grid">
          {featuresData.map((item) => (
            <article key={item.id} className="why-us-card">
              <div className="why-us-icon">
                <img src={item.icon} alt={item.title} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>

        <div className="why-us-cta">
          <p className="why-us-cta-sub">
            Grandes ideias começam com uma boa xícara de café.
          </p>
          <h3>Começa hoje</h3>
          <a href="#menu" className="why-us-btn">
            Junta-te a nós
          </a>
        </div>
      </div>
    </section>
  );
}

export default WhyUsSection;