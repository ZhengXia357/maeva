
import { Heart, MailOpen } from "lucide-react";

export default function Sentimientos() {
  return (
    <section className="feelings-section page-section">
      <span className="eyebrow">03 — DE CORAZÓN</span>

      <div className="letter-card">
        <MailOpen size={30} />

        <h1>Mi corazón abierto a la mitad servido en bandeja de plata para ti, el AMOR de mi vida.</h1>

        <p>
          A veces me cuesta encontrar las palabras adecuadas
          para expresar lo que siento. Así que voy a intentarlo
          de esta manera.
        </p>

        <div className="letter-divider">
          <Heart size={18} fill="currentColor" />
        </div>

        <div className="letter-text">
          <p>Mi currucucu,</p>

          <p>
            Quiero que sepas que me haces muy feliz.
            Me encanta compartir mis días contigo,
            reírnos por cualquier tontería y pensar
            en todas las cosas que podemos hacer juntos.
          </p>

          <p>
            No quiero que esto sea solamente una colección
            de palabras bonitas. Quiero demostrártelo también
            en los pequeños detalles, en cómo te cuido,
            te escucho y estoy a tu lado.
          </p>

          <p>
            Gracias por formar parte de mi vida.
            Te quiero muchísimo.
          </p>

          <p className="letter-signature">
            Tu chinito ♡
          </p>
        </div>
      </div>
    </section>
  );
}
