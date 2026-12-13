
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  LockKeyhole,
  Delete,
  Heart,
} from "lucide-react";

import {
  Routes,
  Route,
  Navigate,
  Outlet,
  useLocation,
} from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Tu from "./pages/Tu";
import Viajes from "./pages/Viajes";
import Sentimientos from "./pages/Sentimientos";
import Lluna from "./pages/Lluna.jsx";

const PASSWORD = "030525";

// PANTALLA DE CONTRASEÑA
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
          Hola, bonica <span>♡</span>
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

        <p className="lock-footer">
          Hecho con mucho amor, para ti
          <Heart size={12} fill="currentColor" />
        </p>
      </motion.div>
    </motion.main>
  );
}

// ESTRUCTURA COMÚN DE TODAS LAS PÁGINAS
function Layout() {
  return (
    <motion.div
      className="homepage"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Navbar />

      <main>
        <Outlet />
      </main>
    </motion.div>
  );
}

// CAMBIO DE PÁGINAS CON ANIMACIÓN
function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
      >
        <Routes location={location}>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/tu" element={<Tu />} />
            <Route path="/viajes" element={<Viajes />} />
            <Route path="/sentimientos" element={<Sentimientos />} />
            <Route path="/lluna" element={<Lluna />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

// APLICACIÓN PRINCIPAL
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
        <AnimatedRoutes key="website" />
      )}
    </AnimatePresence>
  );
}
