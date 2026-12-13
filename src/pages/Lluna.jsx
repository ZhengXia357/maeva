
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, PawPrint, X } from "lucide-react";

const photos = Array.from({ length: 21 }, (_, index) => ({
  id: index + 1,
  src: `${import.meta.env.BASE_URL}images/lluna/lluna${index + 1}.png`,
  alt: `Recuerdo de Lluna ${index + 1}`,
}));

export default function Lluna() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  return (
    <section className="lluna-page page-section">

      {/* CABECERA */}
      <motion.div
        className="lluna-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >

        <div className="lluna-icon">
          <PawPrint size={25} />
        </div>

        <h1>Para Lluni Pruni, con todo nuestro cariño.</h1>

        <p className="lluna-intro">
          Gran perra mejor persona (mucho mejor que la mayoría de las personas).
        </p>

        <p className="lluna-subtitle">
          Porque los recuerdos más bonitos merecen quedarse para siempre y con este collage estará en la web a parte de estar en las estrellas y en nuestros corazones.
        </p>

        <div className="lluna-heart">
          <Heart size={17} fill="currentColor" />
        </div>
      </motion.div>

      {/* COLLAGE DE FOTOGRAFÍAS */}
      <div className="lluna-gallery">
        {photos.map((photo, index) => (
          <motion.button
            className={`lluna-photo lluna-photo-${(index % 6) + 1}`}
            key={photo.id}
            onClick={() => setSelectedPhoto(photo)}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.45,
              delay: (index % 4) * 0.06,
            }}
            whileHover={{ scale: 1.025 }}
            aria-label={`Ampliar fotografía ${photo.id} de Lluna`}
          >
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
            />
          </motion.button>
        ))}
      </div>

      {/* MENSAJE FINAL */}
      <motion.div
        className="lluna-message"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <Heart size={27} fill="currentColor" />

        <h2>Una huella que nunca se irá.</h2>

        <p>
          Aunque ya no podamos tenerte a nuestro lado,
          siempre habrá un rinconcito reservado para ti.
          En cada fotografía, en cada recuerdo y en todo
          el cariño que dejaste.
        </p>

        <span>Siempre serás parte de la familia, Lluna. ♡</span>
      </motion.div>

      {/* FOTOGRAFÍA AMPLIADA */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            className="lluna-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
          >
            <button
              className="lluna-lightbox-close"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Cerrar fotografía"
            >
              <X size={25} />
            </button>

            <motion.img
              src={selectedPhoto.src}
              alt={selectedPhoto.alt}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
            />

            <span>Lluna ♡</span>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
