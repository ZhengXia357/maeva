
import { Heart, Home, Plane, Sparkles, PawPrint } from "lucide-react";

export default function Futuro() {
  const dreams = [
    {
      icon: <Plane />,
      title: "Viajar juntos",
      text: "Conocer lugares nuevos, perdernos por ciudades y descubrir rincones."
    },
    {
      icon: <Home />,
      title: "Nuestro hogar",
      text: "Construir nuestro pequeño mundo, con nuestras cosas y nuestras manías."
    },
    {
      icon: <PawPrint />,
      title: "Nuestra familia",
      text: "Seguir compartiendo la vida con nuestros peluditos."
    },
    {
      icon: <Sparkles />,
      title: "Mil aventuras",
      text: "Hacer planes improvisados y crear recuerdos que nos acompañen siempre."
    }
  ];

  return (
    <section className="future-section page-section">
      <span className="eyebrow">04 — LO QUE NOS ESPERA</span>

      <h1>Y todavía nos queda toda una vida por delante...</h1>

      <p className="page-intro">
        No sé exactamente qué nos espera, pero hay algo
        que tengo claro: quiero seguir descubriéndolo contigo.
      </p>

      <div className="content-card-grid">
        {dreams.map((dream, index) => (
          <article className="content-card" key={index}>
            <div className="card-icon">{dream.icon}</div>
            <h3>{dream.title}</h3>
            <p>{dream.text}</p>
          </article>
        ))}
      </div>

      <div className="letter-card">
        <Heart size={28} fill="currentColor" />

        <h2>Lo mejor todavía está por llegar.</h2>

        <p>
          Esta página algún día se quedará pequeña
          para todos los recuerdos que nos quedan por crear.
        </p>

        <span>Te quiero, currucucu. ♡</span>
      </div>
    </section>
  );
}
