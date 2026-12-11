
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Heart,
  LockKeyhole,
  Delete,
  ArrowDown,
  Plane,
  PawPrint,
  Sparkles,
  Menu,
  X
} from "lucide-react";
import "./index.css";

const PASSWORD = "030525";

function LockScreen({ onUnlock }) {
  const [code, setCode] = useState("");
  const [error, setError] = useState(false);

  const enterNumber = (number) => {
    if (code.length >= 6) return;

    const newCode = code + number;
    setCode(newCode);
    setError(false);

    if (newCode.length === 6) {
      if (newCode === PASSWORD) {
        setTimeout(onUnlock, 350);
      } else {
        setError(true);

        setTimeout(() => {
          setCode("");
          setError(false);
        }, 700);
      }
    }
  };

  const deleteNumber = () => {
    setCode((prev) => prev.slice(0, -1));
    setError(false);
  };

  return (
    <motion.main
      className="lock-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
    >
      <div className="lock-decoration decoration-one">✿</div>
      <div className="lock-decoration decoration-two">♡</div>

      <motion.div
        className="lock-content"
        initial={{ y: 25, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="lock-icon">
          <LockKeyhole size={25} strokeWidth={1.4} />
        </div>

        <span className="eyebrow">
          ACCESO RESTRINGIDO
        </span>

        <h1>
          Hola, bonita <span>♡</span>
        </h1>

        <p className="lock-description">
          Hay una fecha que siempre será nuestra. 
          <br />
          (La primera xd)
        </p>

        <div className={`password-dots ${error ? "error" : ""}`}>
          {Array.from({ length: 6 }).map((_, index) => (
            <span
              key={index}
              className={index < code.length ? "filled" : ""}
            />
          ))}
        </div>

        <p className={`lock-message ${error ? "error-text" : ""}`}>
          {error
            ? "Uy... esa no era. Inténtalo otra vez ❤️"
            : ""}
        </p>

        <div className="keypad">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((number) => (
            <button
              key={number}
              type="button"
              className="key"
              onClick={() => enterNumber(String(number))}
              aria-label={`Número ${number}`}
            >
              {number}
            </button>
          ))}

          <span />

          <button
            type="button"
            className="key"
            onClick={() => enterNumber("0")}
            aria-label="Número 0"
          >
            0
          </button>

          <button
            type="button"
            className="key delete-key"
            onClick={deleteNumber}
            aria-label="Borrar último número"
          >
            <Delete size={20} />
          </button>
        </div>
      </motion.div>
    </motion.main>
  );
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["Inicio", "#inicio"],
    ["Tú", "#tu"],
    ["Nuestros viajes", "#viajes"],
    ["Lo que siento", "#sentimientos"],
    ["Nuestro futuro", "#futuro"]
  ];

  return (
    <nav className="navbar">
      <a href="#inicio" className="nav-logo">
        para nosotros <Heart size={15} fill="currentColor" />
      </a>

      <button
        type="button"
        className="mobile-menu"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>

      <div className={`nav-links ${menuOpen ? "open" : ""}`}>
        {links.map(([label, href]) => (
          <a
            key={href}
            href={href}
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}

function HomePage() {
  return (
    <motion.div
      className="homepage"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <Navbar />

      <section className="hero" id="inicio">
        <div className="hero-content">
          <span className="eyebrow">
            ESTA HISTORIA ES NUESTRA
          </span>

          <h1>
            Para ti,
            <br />
            <em>Maeva.</em>
          </h1>

          <p>
            No sé muy bien cómo explicar todo lo que significas
            para mí, así que he pensado que lo mejor sería
            intentarlo por aquí.
          </p>

          <a href="#tu" className="primary-button">
            Empezar nuestro viaje <Heart size={16} />
          </a>
        </div>

        <div className="hero-image">
          <div className="image-placeholder">
            <Heart size={38} />
            <span>Nuestra fotografía favorita</span>
            <small>Aquí irá una foto vuestra</small>
          </div>

          <span className="image-caption">
            Un poquito de nosotros ♡
          </span>
        </div>

        <a href="#tu" className="scroll-indicator">
          <ArrowDown size={18} />
          <span>Desliza, que hay cosas que contarte</span>
        </a>
      </section>

      <section className="intro-section" id="tu">
        <span className="eyebrow">01 — SIEMPRE TÚ</span>

        <h2>Hay muchas cosas que me gustan de ti.</h2>

        <p>
          Algunas son bastante evidentes y otras seguramente
          ni siquiera te das cuenta de que las haces.
          Pero todas ellas forman parte de esa persona
          de la que tengo tanta suerte de disfrutar.
        </p>

        <div className="content-card-grid">
          <article className="content-card">
            <div className="card-icon"><Heart /></div>
            <h3>Tu forma de ser</h3>
            <p>Aquí hablaremos de todo eso que te hace especial.</p>
          </article>

          <article className="content-card">
            <div className="card-icon"><Sparkles /></div>
            <h3>Tus pequeñas manías</h3>
            <p>Porque sí, también me gustan hasta tus tonterías.</p>
          </article>

          <article className="content-card">
            <div className="card-icon"><PawPrint /></div>
            <h3>Lo que te hace única</h3>
            <p>Esas cosas que hacen que seas tú y nadie más.</p>
          </article>
        </div>
      </section>

      <section className="travel-section" id="viajes">
        <div className="travel-content">
          <span className="eyebrow">02 — POR EL MUNDO</span>

          <h2>
            Todos esos lugares que ya forman parte de nosotros.
          </h2>

          <p>
            Viajes, escapadas, aventuras, fotografías
            y alguna que otra anécdota que probablemente
            todavía nos haga reír.
          </p>

          <span className="coming-soon">
            NUESTROS RECUERDOS ♡
          </span>
        </div>

        <div className="travel-image image-placeholder">
          <Plane size={38} />
          <span>Nuestros viajes</span>
          <small>Aquí irán nuestras fotografías</small>
        </div>
      </section>

      <section className="feelings-section" id="sentimientos">
        <span className="eyebrow">03 — DE CORAZÓN</span>

        <div className="letter-card">
          <Heart size={25} />

          <h2>Hay cosas que a veces no sé cómo decirte.</h2>

          <p>
            Y otras que quizá debería decirte mucho más a menudo.
            Esta parte es para todas ellas.
          </p>

          <button type="button" className="primary-button">
            Una carta para ti ♡
          </button>
        </div>
      </section>

      <section className="future-section" id="futuro">
        <span className="eyebrow">04 — LO QUE NOS ESPERA</span>

        <h2>
          Y todavía nos quedan tantas cosas por vivir...
        </h2>

        <p>
          Lugares por conocer, planes por cumplir,
          sueños que construir y muchísimas historias
          que todavía no sabemos que vamos a contar.
        </p>

        <div className="future-image image-placeholder">
          <Sparkles size={38} />
          <span>Nuestra próxima aventura</span>
        </div>
      </section>

      <footer className="footer">
        <Heart size={22} fill="currentColor" />
        <h2>Continuará...</h2>
        <p>
          Lo mejor de nuestra historia todavía está por escribir.
        </p>
        <span>Hecho para ti, con mucho amor.</span>
      </footer>
    </motion.div>
  );
}

export default function App() {
  const [unlocked, setUnlocked] = useState(false);

  return (
    <AnimatePresence mode="wait">
      {!unlocked ? (
        <LockScreen
          key="lock"
          onUnlock={() => setUnlocked(true)}
        />
      ) : (
        <HomePage key="home" />
      )}
    </AnimatePresence>
  );
}
