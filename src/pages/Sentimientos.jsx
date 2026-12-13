
import { useState } from "react";
import { Heart, MailOpen, X } from "lucide-react";

const photos = [
  "sentimientos-1.png",
  "sentimientos-2.png",
  "sentimientos-3.png",
  "sentimientos-4.png",
  "sentimientos-5.png",
  "sentimientos-6.png",
  "sentimientos-7.png",
];

function LetterPhoto({ number, caption, side = "left" }) {
  const [isOpen, setIsOpen] = useState(false);

  const image = `${import.meta.env.BASE_URL}images/${photos[number - 1]}`;

  return (
    <>
      <figure
        className={`letter-photo float-${side}`}
        onClick={() => setIsOpen(true)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setIsOpen(true);
          }
        }}
        role="button"
        tabIndex={0}
        aria-label={`Ampliar fotografía: ${caption}`}
      >
        <img
          src={image}
          alt={caption}
          loading="lazy"
        />
        <figcaption>{caption}</figcaption>
      </figure>

      {isOpen && (
        <div
          className="photo-lightbox"
          onClick={() => setIsOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={caption}
        >
          <button
            className="photo-lightbox-close"
            onClick={() => setIsOpen(false)}
            aria-label="Cerrar fotografía"
          >
            <X size={25} />
          </button>

          <img
            src={image}
            alt={caption}
            className="photo-lightbox-image"
            onClick={(e) => e.stopPropagation()}
          />

          <p onClick={(e) => e.stopPropagation()}>
            {caption}
          </p>
        </div>
      )}
    </>
  );
}

export default function Sentimientos() {
  return (
    <section className="feelings-section page-section">
      <span className="eyebrow">03 — DE CORAZÓN</span>

      <div className="letter-card">
        <MailOpen size={30} />

        <h1>
          Mi corazón abierto a la mitad servido en bandeja de plata
          para ti, el AMOR de mi vida.
        </h1>

        <p>
          A veces me cuesta encontrar las palabras adecuadas
          para expresar lo que siento. Así que voy a intentarlo
          de esta manera.
        </p>

        <div className="letter-divider">
          <Heart size={18} fill="currentColor" />
        </div>

        <div className="letter-text">
          <p>Querida my sheyla,</p>

          <LetterPhoto
            number={3}
            side="left"
            caption="Tú, mi lugar favorito."
          />

          <p>
            Cuando tú estás a mi lado me miro con orgullo y digo
            que pedazo de mujer que tengo acompañándome en este
            camino que es la vida. Lo más que quiero y deseo en
            este mundo es vivir, crecer y envejecer a tu lado,
            aunque suene muy lachoso. Amarnos, cuidarnos,
            respetarnos y sobre todo apoyarnos. Quiero estar para
            ti siempre que lo necesites.
          </p>

          <LetterPhoto
            number={2}
            side="right"
            caption="Cada día quiero ser mejor a tu lado."
          />

          <p>
            Espero que de verdad valores todo lo que me estoy
            esforzándome para ser un hombre distinto al que era,
            un poco más parecido al hombre el cual creías que era
            ya que no te mereces menos eso no lo dudes jamás.
          </p>

          <LetterPhoto
            number={6}
            side="left"
            caption="Gracias por entenderme y escucharme."
          />

          <p>
            Yo por mi parte valoro muchísimo lo mucho que has
            mejorado a comunicar las cosas y la verdad es que
            eso está haciendo que yo pueda abrirme más y poder
            expresarme también.
          </p>

          <LetterPhoto
            number={1}
            side="right"
            caption="Mi cómplice en todas las aventuras."
          />

          <p>
            Me completas Maeva, me haces el hombre más feliz
            del mundo, contigo aprendo una cosa nueva cada día,
            me río contigo, chismeamos juntos, chingamos la
            hostia de bien (sé que tengo que mejorar) y sobre
            todo nos queremos y nos elegimos cada día a pesar
            de la distancia y de los problemas que eso conlleva.
          </p>

          <LetterPhoto
            number={4}
            side="left"
            caption="Te elijo a pesar de la distancia."
          />

          <p>
            Por favor te pido desde el fondo de mi corazón que
            no te rindas conmigo, te prometo que va a valer la
            pena toda la espera, no será fácil pero estando
            juntos se hace todo más ameno.
          </p>

          <LetterPhoto
            number={5}
            side="right"
            caption="Y que todavía nos queden muchísimos momentos así."
          />

          <p>
            Quiero seguir acumulando recuerdos contigo, viajar,
            descubrir lugares, reírnos de cualquier tontería
            y tener mil historias que contar cuando seamos
            viejecitos.
          </p>

          <p>
            Te amo con la vidaaaaaaaaa y de por vidaaaaaaaaaaa
            Maeva Oltra Sanabria.
          </p>

          <p className="letter-signature">
            Tu chinito ♡
          </p>

          <div className="letter-clear"></div>
        </div>
      </div>
    </section>
  );
}
