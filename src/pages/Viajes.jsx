
import { Plane, MapPin, Camera } from "lucide-react";

export default function Viajes() {
  const trips = [
    {
      name: "Nuestro primer viaje",
      place: "Por completar",
      image: "/images/viaje-1.jpg",
      description: "Un recuerdo que siempre tendrá un lugar especial."
    },
    {
      name: "Aquella escapada",
      place: "Por completar",
      image: "/images/viaje-2.jpg",
      description: "De esos días que ojalá pudieran durar un poquito más."
    },
    {
      name: "Nuestras aventuras",
      place: "Por completar",
      image: "/images/viaje-3.jpg",
      description: "Y todas las historias que todavía nos quedan."
    }
  ];

  return (
    <section className="travel-section page-section">
      <div className="travel-content">
        <span className="eyebrow">02 — POR EL MUNDO</span>

        <h1>Un poquito de mundo, pero siempre contigo.</h1>

        <p className="page-intro">
          Da igual el destino, lo importante es con quién
          compartes el camino. Y yo quiero seguir recorriéndolo
          contigo.
        </p>
      </div>

      <div className="trip-grid">
        {trips.map((trip, index) => (
          <article className="trip-card" key={index}>
            <img src={trip.image} alt={trip.name} />

            <div className="trip-info">
              <span><MapPin size={14} /> {trip.place}</span>
              <h2>{trip.name}</h2>
              <p>{trip.description}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="letter-card">
        <Camera size={25} />
        <h2>Esto es solo el principio.</h2>
        <p>
          Todavía tenemos muchos sitios que descubrir,
          fotos que hacer y recuerdos que guardar.
        </p>
        <Plane size={22} />
      </div>
    </section>
  );
}
