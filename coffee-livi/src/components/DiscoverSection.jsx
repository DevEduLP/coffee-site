import "../styles/DiscoverSection.css";
import xicaraGraosImg from "../assets/xicara-graos.png";
import coffeeBlast from "../assets/coffee_blast.png";

function DiscoverSection() {
  return (
    <section id="sobre" className="discover">
      <div className="discover-content">
        <div className="discover-text">
          <h1>Descubra o melhor café</h1>
          <p>
            A Coffee Livi é uma cafeteria que oferece café de qualidade para
            impulsionar a sua produtividade e melhorar o seu humor. Tomar um
            café já é bom, mas tomar um café de verdade é ainda melhor. Sem
            dúvida, você vai curtir esse café mais do que qualquer outro que já
            provou.
          </p>
          <button type="button" className="discover-btn">
            Saiba mais
          </button>
        </div>
      </div>

      <img
        src={xicaraGraosImg}
        alt="Xícara formada por grãos de café"
        className="imagem-xicara"
      />

      <img src={coffeeBlast} alt="" aria-hidden="true" className="coffee-blast" />
    </section>
  );
}

export default DiscoverSection;