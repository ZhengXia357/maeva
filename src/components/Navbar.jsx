
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Heart, Menu, X } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Inicio", path: "/" },
    { name: "Tú", path: "/tu" },
    { name: "Nuestros viajes", path: "/viajes" },
    { name: "Lo que siento", path: "/sentimientos" },
    { name: "Nuestro futuro", path: "/futuro" },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo" onClick={closeMenu}>
        para mi currucucu
        <Heart size={15} fill="currentColor" />
      </Link>

      <button
        type="button"
        className="mobile-menu"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={25} /> : <Menu size={25} />}
      </button>

      <div className={`nav-links ${menuOpen ? "open" : ""}`}>
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === "/"}
            onClick={closeMenu}
            className={({ isActive }) =>
              isActive ? "active" : ""
            }
          >
            {link.name}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
