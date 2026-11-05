import { useEffect, useState } from "react";
import styles from "./plan.module.css";

const PIECES = 80;
const COLORS = ["var(--color-confetti-1)", "var(--color-confetti-2)", "var(--color-confetti-3)", "var(--color-confetti-4)"];
// Longest delay plus longest fall, in ms
const DURATION = 2500;

function makePieces() {
  return Array.from({ length: PIECES }, (_, i) => ({
    left: Math.random() * 100,
    delay: Math.random() * 0.5,
    fall: 1.5 + Math.random() * 0.5,
    drift: (Math.random() - 0.5) * 160,
    spin: (Math.random() - 0.5) * 1440,
    color: COLORS[i % COLORS.length],
    wide: Math.random() < 0.5,
  }));
}

// Confetti falling across the whole screen once, then removing itself (hidden when reduce motion is on)
export default function Confetti({ onDone }: { onDone: () => void }) {
  const [pieces] = useState(makePieces);

  useEffect(() => {
    const timer = setTimeout(onDone, DURATION);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <div className={styles.confetti} aria-hidden="true">
      {pieces.map((p, i) => (
        <span
          key={i}
          className={p.wide ? styles.confettiWide : styles.confettiPiece}
          style={
            {
              left: `${p.left}%`,
              background: p.color,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.fall}s`,
              "--drift": `${p.drift}px`,
              "--spin": `${p.spin}deg`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
