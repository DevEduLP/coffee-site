import { coffeeMenu } from "../data/coffeeData";
import "../styles/CoffeeMenuSection.css";

function CoffeeMenuSection() {
  const formatPrice = (value) => {
    return value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  };

  return (
    <section id="menu" className="coffee-menu">
      <div className="coffee-menu-container">
        <div className="coffee-menu-header">
          <h2>Experimente um novo estilo de café</h2>
          <p>
            Explore todos os sabores de café com a gente. Sempre há uma xícara
            nova que vale a pena experimentar.
          </p>
        </div>

        <div className="coffee-menu-grid">
          {coffeeMenu.map((item) => (
            <article key={item.id} className="coffee-card">
              <div className="coffee-card-image">
                <img src={item.image} alt={item.name} />
              </div>

              <div className="coffee-card-info">
                <h3>{item.name}</h3>
                <p className="coffee-ratio">{item.ratio}</p>
                <span className="coffee-price">{formatPrice(item.price)}</span>
              </div>

              <button type="button" className="coffee-card-btn">
                Pedir agora
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CoffeeMenuSection;