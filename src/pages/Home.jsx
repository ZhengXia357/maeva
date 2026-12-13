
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
            para mí, así que como buen chino informático te he
            hecho una página web.
          </p>

        </div>

        <div className="hero-image">
          <img
            src={`${import.meta.env.BASE_URL}images/beso.png`}
            alt="Un recuerdo de nosotros"
            className="hero-photo"
          />
          <span className="image-caption">
            Un poquito de nosotros ♡
          </span>
        </div>
      </section>

      <section className="intro-section">
        <img
            src={`${import.meta.env.BASE_URL}images/surfing-stitch.gif`}
            alt="Un recuerdo de nosotros"
            className="hero-photo"
          />
          <br />
          <Link to="/tu" className="primary-button">
            Follow the lideeeeel
          </Link>
      </section>

    </>
  );
}
