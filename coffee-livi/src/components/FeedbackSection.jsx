import { useState } from "react";
import { testimonialsData } from "../data/coffeeData";
import coffeeBlast from "../assets/coffee_blast.png";
import "../styles/FeedbackSection.css";

function FeedbackSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? testimonialsData.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev === testimonialsData.length - 1 ? 0 : prev + 1
    );
  };

  const currentTestimonial = testimonialsData[currentIndex];

  return (
    <section className="feedback-section">
      <div className="feedback-container">
        <div className="feedback-header">
          <h2>O que os nossos clientes dizem</h2>
          <p>
            Os nossos clientes têm coisas incríveis para dizer sobre a nossa
            experiência.
          </p>
        </div>

        <div className="feedback-card-wrapper">
          <button
            type="button"
            className="feedback-arrow feedback-arrow-prev"
            aria-label="Depoimento anterior"
            onClick={handlePrev}
          >
            ←
          </button>

          <article className="feedback-card">
            <span className="feedback-quote" aria-hidden="true">
              “
            </span>

            <p className="feedback-text">{currentTestimonial.text}</p>

            <div className="feedback-author">
              <h3>{currentTestimonial.name}</h3>
              <span>{currentTestimonial.role}</span>
            </div>

            <div className="feedback-avatar-wrapper">
              <img
                src={currentTestimonial.avatar}
                alt={currentTestimonial.name}
                className="feedback-avatar"
              />
            </div>
          </article>

          <button
            type="button"
            className="feedback-arrow feedback-arrow-next"
            aria-label="Próximo depoimento"
            onClick={handleNext}
          >
            →
          </button>
        </div>
      </div>

      {/* Agora colados diretamente nos cantos da secção */}
      <img
        src={coffeeBlast}
        alt=""
        aria-hidden="true"
        className="feedback-blast feedback-blast-top"
      />
      <img
        src={coffeeBlast}
        alt=""
        aria-hidden="true"
        className="feedback-blast feedback-blast-bottom"
      />
    </section>
  );
}

export default FeedbackSection;