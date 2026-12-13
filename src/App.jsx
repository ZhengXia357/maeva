
import { useState, useEffect, useRef, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  LockKeyhole,
  Delete,
  Heart,
  Music2,
  Play,
  Pause,
  ChevronUp,
  ChevronDown,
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

// CANCIONES DE VUESTRA PLAYLIST
const TRACKS = [
  {
    id: "suerte",
    title: "La Suerte de Mi Vida (2021)",
    artist: "Dani Martín",
    src: `${import.meta.env.BASE_URL}music/la-suerte-de-mi-vida.mp3`,
  },
  {
    id: "quizas",
    title: "Quizás",
    artist: "Afaz Natural",
    src: `${import.meta.env.BASE_URL}music/quizas.mp3`,
  },
  {
    id: "aprender",
    title: "Aprender A Quererte",
    artist: "Morat",
    src: `${import.meta.env.BASE_URL}music/aprender-a-quererte.mp3`,
  },
  {
    id: "cristina",
    title: "Cristina",
    artist: "Sebastián Yatra",
    src: `${import.meta.env.BASE_URL}music/cristina.mp3`,
  },
  {
    id: "no-necesito-mas",
    title: "No Necesito Más",
    artist: "Demarco Flamenco",
    src: `${import.meta.env.BASE_URL}music/no-necesito-mas.mp3`,
  },
  {
    id: "aiunii",
    title: "Aiunii",
    artist: "Jay Wheeler",
    src: `${import.meta.env.BASE_URL}music/aiunii.mp3`,
  },
  {
    id: "si-supieran",
    title: "Si Supieran",
    artist: "Serko y Dilas",
    src: `${import.meta.env.BASE_URL}music/si-supieran.mp3`,
  },
  {
    id: "emocional",
    title: "Emocional",
    artist: "Dani Martín",
    src: `${import.meta.env.BASE_URL}music/emocional.mp3`,
  },
];

// CANCIÓN ESPECIAL DE LLUNA
const LLUNA_TRACK = {
  id: "lluna",
  title: "El cielo de los perros",
  artist: "Dani Martín",
  src: `${import.meta.env.BASE_URL}music/el-cielo-de-los-perros.mp3`,
};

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
        onUnlock();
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

// REPRODUCTOR DE MÚSICA
function MusicPlayer({
  audioRef,
  currentTrack,
  isPlaying,
  playTrack,
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="music-player">
      <AnimatePresence>
        {expanded && (
          <motion.div
            className="music-panel"
            initial={{ opacity: 0, y: 15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
          >
            <div className="music-panel-header">
              <div>
                <span className="music-eyebrow">
                  NUESTRA BANDA SONORA
                </span>
                <h3>Un poquito de música ♡</h3>
              </div>

              <button
                className="music-close"
                onClick={() => setExpanded(false)}
                aria-label="Cerrar reproductor"
              >
                <ChevronDown size={20} />
              </button>
            </div>

            <div className="music-current">
              <div className="music-note">
                <Music2 size={22} />
              </div>

              <div className="music-track-info">
                <strong>{currentTrack.title}</strong>
                <span>{currentTrack.artist}</span>
              </div>

              <button
                className="music-play-button"
                onClick={() => {
                  if (isPlaying) {
                    audioRef.current?.pause();
                  } else {
                    audioRef.current?.play().catch(() => {});
                  }
                }}
                aria-label={isPlaying ? "Pausar" : "Reproducir"}
              >
                {isPlaying ? (
                  <Pause size={19} />
                ) : (
                  <Play size={19} />
                )}
              </button>
            </div>

            <div className="music-list">
              <span className="music-list-title">
                ELIGE UNA CANCIÓN
              </span>

              {TRACKS.map((track) => (
                <button
                  key={track.id}
                  className={`music-track ${
                    currentTrack.id === track.id ? "active" : ""
                  }`}
                  onClick={() => playTrack(track)}
                >
                  <Music2 size={16} />

                  <span>{track.title}</span>

                  {currentTrack.id === track.id && (
                    <span className="music-playing">♫</span>
                  )}
                </button>
              ))}

              <button
                className={`music-track ${
                  currentTrack.id === LLUNA_TRACK.id ? "active" : ""
                }`}
                onClick={() => playTrack(LLUNA_TRACK)}
              >
                <Heart size={16} />

                <span>Para Lluna ♡</span>

                {currentTrack.id === LLUNA_TRACK.id && (
                  <span className="music-playing">♫</span>
                )}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        className="music-floating-button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-label="Abrir reproductor"
      >
        <Music2 size={19} />

        <span className="music-floating-text">
          {currentTrack.title}
        </span>

        {expanded ? (
          <ChevronDown size={17} />
        ) : (
          <ChevronUp size={17} />
        )}
      </button>
    </div>
  );
}

// APLICACIÓN PRINCIPAL
export default function App() {
  const [unlocked, setUnlocked] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(TRACKS[0]);
  const [isPlaying, setIsPlaying] = useState(false);

  const audioRef = useRef(null);
  const currentTrackRef = useRef(TRACKS[0]);
  const previousTrackRef = useRef(TRACKS[0]);
  const wasOnLlunaRef = useRef(false);

  const location = useLocation();

  // CAMBIAR DE CANCIÓN
  const playTrack = useCallback((track) => {
    currentTrackRef.current = track;
    setCurrentTrack(track);

    const audio = audioRef.current;

    if (!audio) return;

    audio.src = track.src;
    audio.load();

    audio.play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  }, []);

  // PASAR AUTOMÁTICAMENTE A LA SIGUIENTE CANCIÓN
  const handleEnded = useCallback(() => {
    const currentId = currentTrackRef.current.id;

    // Si termina la canción de Lluna,
    // vuelve a la primera canción de la playlist.
    if (currentId === "lluna") {
      playTrack(TRACKS[0]);
      return;
    }

    const currentIndex = TRACKS.findIndex(
      (track) => track.id === currentId
    );

    const nextIndex = (currentIndex + 1) % TRACKS.length;

    playTrack(TRACKS[nextIndex]);
  }, [playTrack]);

  // DETECTAR ENTRADA Y SALIDA DE LA PÁGINA DE LLUNA
  useEffect(() => {
    const isOnLluna = location.pathname === "/lluna";

    // Entramos en Lluna
    if (isOnLluna && !wasOnLlunaRef.current) {
      previousTrackRef.current = currentTrackRef.current;
      playTrack(LLUNA_TRACK);
    }

    // Salimos de Lluna
    if (!isOnLluna && wasOnLlunaRef.current) {
      playTrack(previousTrackRef.current);
    }

    wasOnLlunaRef.current = isOnLluna;
  }, [location.pathname, playTrack]);

  // DESBLOQUEO Y PRIMERA REPRODUCCIÓN
  const handleUnlock = () => {
    setUnlocked(true);
    playTrack(TRACKS[0]);
  };

  return (
    <>
      {/* AUDIO GLOBAL: NO SE REINICIA AL CAMBIAR DE PÁGINA */}
      <audio
        ref={audioRef}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={handleEnded}
        preload="auto"
      />

      <AnimatePresence mode="wait">
        {!unlocked ? (
          <LockScreen
            key="lock"
            onUnlock={handleUnlock}
          />
        ) : (
          <AnimatedRoutes key="website" />
        )}
      </AnimatePresence>

      {unlocked && (
        <MusicPlayer
          audioRef={audioRef}
          currentTrack={currentTrack}
          isPlaying={isPlaying}
          playTrack={playTrack}
        />
      )}
    </>
  );
}
