
import { Link } from "react-router-dom";
import { Heart, ArrowRight, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">
            ESTA HISTORIA ES NUESTRA
          </span>

          <h1>
            Para ti,
            <br />
            <em>Maeva, el AMOR de mi vida.</em>
          </h1>

          <p>
            No sé muy bien cómo explicar todo lo que significas
            para mí, así que como buen chino informático he
            hecho una página web.
          </p>

          <Link to="/tu" className="primary-button">
            Empezar nuestro viaje <Heart size={16} />
          </Link>
        </div>

        <div className="hero-image">
          <img
            src="/images/beso.png"
            alt="Un recuerdo de nosotros"
            className="hero-photo"
          />
          <span className="image-caption">
            Un poquito de nosotros ♡
          </span>
        </div>
      </section>

      <section className="intro-section">
        <span className="eyebrow">UN PEQUEÑO REGALO</span>

        <h2>He preparado algo para ti.</h2>

        <p>
          No es una web cualquiera. Es un pequeño rincón
          donde guardar recuerdos, decirte cosas bonitas
          y recordarte lo mucho que te quiero.
        </p>

        <Link to="/viajes" className="text-link">
          Tenemos una historia que recordar <ArrowRight size={16} />
        </Link>
      </section>

      <section className="future-section">
        <Sparkles size={28} />

        <h2>Y esto solo acaba de empezar...</h2>

        <p>
          Todavía nos quedan muchísimas cosas por vivir.
          Y tengo ganas de vivirlas contigo.
        </p>

        <Link to="/futuro" className="primary-button">
          Mirar hacia delante ♡
        </Link>
      </section>
    </>
  );
}
