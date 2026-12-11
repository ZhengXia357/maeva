
import { Heart, Sparkles, Smile, PawPrint } from "lucide-react";

export default function Tu() {
  const qualities = [
    {
      icon: <Heart />,
      title: "Tu forma de querer",
      text: "La manera en la que cuidas, te preocupas y haces sentir especial a alguien."
    },
    {
      icon: <Smile />,
      title: "Tu sonrisa",
      text: "Porque tienes esa capacidad de cambiarme el día con una simple sonrisa."
    },
    {
      icon: <Sparkles />,
      title: "Tu personalidad",
      text: "Esa mezcla de cosas que te hacen ser tú. Y que no cambiaría por nada."
    },
    {
      icon: <PawPrint />,
      title: "Tu corazoncito",
      text: "La sensibilidad y el cariño que tienes hacia quienes forman parte de tu vida."
    }
  ];

  return (
    <section className="intro-section page-section">
      <span className="eyebrow">01 — SIEMPRE TÚ</span>

      <h1>¿Sabes qué es lo que más me gusta de ti?</h1>

      <p className="page-intro">
        Podría estar horas hablando de todas las cosas
        que me encantan de ti. Pero voy a intentar
        resumir algunas.
      </p>

      <div className="content-card-grid">
        {qualities.map((item, index) => (
          <article className="content-card" key={index}>
            <div className="card-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>

      <div className="letter-card">
        <Heart size={25} />

        <h2>Y podría seguir...</h2>

        <p>
          Porque cuanto más te conozco, más motivos encuentro
          para quererte.
        </p>
      </div>
    </section>
  );
}
