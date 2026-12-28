"use client";

import { useEffect, useState, type CSSProperties } from "react";
import styles from "./snowfall.module.scss";

const flakes = Array.from({ length: 28 }, (_, index) => ({
  id: index,
  left: (index * 37 + 11) % 100,
  delay: -((index * 7) % 24),
  duration: 16 + ((index * 5) % 13),
  size: 7 + ((index * 3) % 8),
  drift: ((index * 17) % 81) - 40,
}));

function isSnowPeriod() {
  const now = new Date();
  const end = new Date(2027, 0, 12);
  return now < end;
}

export function Snowfall() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setVisible(isSnowPeriod());
    updateVisibility();
    const timer = window.setInterval(updateVisibility, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className={styles.snowfall} aria-hidden="true">
      {flakes.map((flake) => (
        <span
          className={styles.flake}
          key={flake.id}
          style={{
            left: `${flake.left}%`,
            animationDelay: `${flake.delay}s`,
            animationDuration: `${flake.duration}s`,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            "--drift": `${flake.drift}px`,
          } as CSSProperties}
        />
      ))}
    </div>
  );
}
