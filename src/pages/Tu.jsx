
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Heart,
  Sparkles,
  Smile,
  PawPrint,
  X,
  ArrowRight,
} from "lucide-react";

export default function Tu() {
  const [selectedQuality, setSelectedQuality] = useState(null);

  const qualities = [
    {
      icon: <Heart />,
      title: "Tu forma de querer",
      image: "querer.png",
      text: "La manera en la que me cuidas, te preocupas de mí, te fijas en los pequeños detalles y me haces sentir especial.",
      details: [
        "Cuando me dices que estoy guapo.",
        "Cuando me abrazas y todos los problemas del mundo se van.",
        "Cuando me hueles y me dices que soy casita.",
        "Cuando te acuerdas de tonterías que me hacen ilusión.",
        "La forma en la que me haces sentirme importante para ti.",
        "Cómo me haces cosas que sabes que me van a hacer ilusión aunque tú te estés muriendo de lache por dentro.",
        "Cuando me mandas besitos por videollamada.",
        "Cuando me pasas el porro si nque te lo tenga que pedir.",
        "Cuando me pasas el humo.",
        "Cuando me duchas, me haces skincare, me quitas los granitos y me haces las cejas.",
        "Siempre me traes el exfoliante porque sabes que tengo mazo granitos en la espalda.",
        "Cuando me cuentas todo lo de tu día.",
        "Cuando me celas, me encanta sentirte tuyo.",
        "Cuando me miras fijamente a los ojos."
      ]
    },
    {
      icon: <Smile />,
      title: "Tu facecard nenaaaa",
      image: "sonrisa2.png",
      text: "Porque tienes esa capacidad de cambiarme el día con una simple sonrisa.",
      details: [
        "ESOS OJAZOSSSSSS.",
        "ESAS PEQUITASSSSS",
        "Esa sonrisa cuando te hace ilusión algo es la gasolina de mi día a día.",
        "Esos labios que me encantan.",
        "Cuando se te ondula el pelo cuando te deshaces una trenza.",
        "Cuando te pones el rímel y el eyeliner.",
        "Tu carita recién levantada y me sonríes.",
        "Tu risa cuando algo te hace muchísima gracia.",
        "Tu mirada cuando te estoy comiendo todo el coño.",
        "Cuando me miras y me dices que soy tuyo.",
        "Cuando me pones ojitos de sheylyyyy para pedirme que te haga algo."
      ]
    },
    {
      icon: <Sparkles />,
      title: "Tu personalidad",
      image: "personalidad.gif",
      text: "Esa mezcla de cosas que te hacen ser Mae, la única y la inigualable Mae.",
      details: [
        "Cuando te dan ataques de felicidad.",
        "La manera en la que hablas que engancha de una manera increíble.",
        "Tu manera de expresarte y expresar lo que sientes.",
        "Tu carácter que aunque a veces sea demasiado te hacen ser tú.",
        "Cómo te escondes en mi cuello cuando algo te da vergüenza.",
        "Lo racista que eres.",
        "Tu humor que me hace reírme hasta que me duele la tripa.",
        "Lo cabezota que eres con algunas cosas que hasta que no consigues lo que quieres no paras.",
        "La forma en la que vives las canciones."
      ]
    },
    {
      icon: "🍑",
      title: "Ese cuerpazo",
      image: "cuerpo.png",
      text: "Tu cuerpito de modelo aunque no te lo creas.",
      details: [
        "Esas curvitas que me vuelven loco.",
        "Ese olor tuyo que es droga pura.",
        "Esas manos con uñitas de princesita.",
        "Tu espalda me encanta, sobre todo si estas a 4 :P.",
        "Lo rico que sabe tu chocho y lo mucho que me gusta comértelo."
      ]
    },
    {
      icon: <PawPrint />,
      title: "Tu corazoncito de oro",
      image: "corazon.png",
      text: "La sensibilidad y el cariño que tienes hacia quienes forman parte de tu vida y el respeto que tienes hacia los que no conoces.",
      details: [
        "El cariño que tienes hacia los animales.",
        "Lo mucho que piensas en cada detalle para cuidar a los que te rodean.",
        "Lo tan empática que eres.",
        "Tu capacidad de sentir y preocuparte por los demás."
      ]
    }
  ];

  return (
    <section className="intro-section page-section">
      <span className="eyebrow">01 — Cosas que me encantan de ti 2.0</span>

      <h1>¿Sabes qué es lo que más me gusta de ti?</h1>

      <p className="page-intro">
        Podría estar horas hablando de todas las cosas
        que me encantan de ti. Pero voy a intentar
        resumir algunas.
      </p>

      <div className="content-card-grid">
        {qualities.map((item, index) => (
          <motion.article
            className="content-card"
            key={item.title}
            onClick={() => setSelectedQuality(item)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setSelectedQuality(item);
              }
            }}
            role="button"
            tabIndex={0}
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.97 }}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="card-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>

            <span className="card-more">
              Descubrir más <ArrowRight size={14} />
            </span>
          </motion.article>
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

      <AnimatePresence>
        {selectedQuality && (
          <motion.div
            className="quality-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedQuality(null)}
          >
            <motion.div
              className="quality-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="quality-modal-title"
              initial={{ opacity: 0, y: 35, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                className="quality-modal-close"
                onClick={() => setSelectedQuality(null)}
                aria-label="Cerrar ventana"
              >
                <X size={20} />
              </button>

              <div className="quality-modal-icon">
                {selectedQuality.icon}
              </div>

              <h2 id="quality-modal-title">
                {selectedQuality.title}
              </h2>
              <img
                className="quality-modal-photo"
                src={`${import.meta.env.BASE_URL}images/${selectedQuality.image}`}
                alt={selectedQuality.title}
            />

              <p className="quality-modal-description">
                {selectedQuality.text}
              </p>

              <div className="quality-modal-divider" />

              <h3>Algunas de las cosas que me encantan...</h3>

              <ul className="quality-detail-list">
                {selectedQuality.details.map((detail, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.08 }}
                  >
                    <Heart size={15} />
                    <span>{detail}</span>
                  </motion.li>
                ))}
              </ul>
              <br />

              <button
                className="quality-modal-button"
                onClick={() => setSelectedQuality(null)}
              >
                Cerrar
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
