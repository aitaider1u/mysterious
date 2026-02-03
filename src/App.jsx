import { useEffect, useMemo, useState } from "react";
import "./App.css";

function App() {
  const [noPosition, setNoPosition] = useState({ top: "55%", left: "60%" });
  const [showPopup, setShowPopup] = useState(false);

  // Particules background: coeurs + étincelles
  const [particles, setParticles] = useState([]);

  const symbols = useMemo(
    () => ({
      heart: ["💜", "💖", "💗", "💘", "💕"],
      sparkle: ["✨", "✦", "✧", "⋆"],
    }),
    []
  );

  useEffect(() => {
    const makeParticle = () => {
      const isHeart = Math.random() < 0.65;
      const type = isHeart ? "heart" : "sparkle";
      const iconList = symbols[type];
      const icon = iconList[Math.floor(Math.random() * iconList.length)];

      const id = crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;
      const left = Math.random() * 100; // vw
      const size = isHeart ? 14 + Math.random() * 22 : 10 + Math.random() * 18; // px
      const duration = 6 + Math.random() * 7; // seconds
      const drift = (Math.random() * 2 - 1) * (isHeart ? 60 : 90); // px
      const rotate = (Math.random() * 2 - 1) * 35; // deg
      const opacity = isHeart ? 0.35 + Math.random() * 0.35 : 0.25 + Math.random() * 0.35;

      setParticles((prev) => [
        ...prev,
        { id, type, icon, left, size, duration, drift, rotate, opacity },
      ]);

      // cleanup après animation
      window.setTimeout(() => {
        setParticles((prev) => prev.filter((p) => p.id !== id));
      }, (duration + 0.2) * 1000);
    };

    // Démarrage: petit burst
    for (let i = 0; i < 10; i++) {
      window.setTimeout(makeParticle, i * 120);
    }

    // Puis génération continue
    const interval = window.setInterval(makeParticle, 220);

    return () => window.clearInterval(interval);
  }, [symbols]);

  const moveNoButton = () => {
    const top = Math.random() * 80 + "%";
    const left = Math.random() * 80 + "%";
    setNoPosition({ top, left });
  };

  return (
    <div className="container">
      {/* Background animé */}
      <div className="bg" aria-hidden="true">
        {particles.map((p) => (
          <span
            key={p.id}
            className={`particle ${p.type}`}
            style={{
              left: `${p.left}vw`,
              fontSize: `${p.size}px`,
              animationDuration: `${p.duration}s`,
              "--drift": `${p.drift}px`,
              "--rot": `${p.rotate}deg`,
              opacity: p.opacity,
            }}
          >
            {p.icon}
          </span>
        ))}
        <div className="glow" />
      </div>

      {/* Carte centrale */}
      <div className="card">
        <h1>
          Would you be my <span>Valentine</span> Tina 💖 ? 
        </h1>

        <div className="buttons">
          <button className="yes" onClick={() => setShowPopup(true)}>
            Oui 💕
          </button>

          <button
            className="no"
            style={{ top: noPosition.top, left: noPosition.left }}
            onMouseEnter={moveNoButton}
          >
            Non 😈
          </button>
        </div>
      </div>

      {/* Popup */}
      {showPopup && (
        <div className="popup" role="dialog" aria-modal="true">
          <div className="popup-content">
            <h2>💩 Zut…</h2>
            <p>Je dois aller à Amsterdam en fait 😭🇳🇱</p>
            <button onClick={() => setShowPopup(false)}>OK 😅</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
