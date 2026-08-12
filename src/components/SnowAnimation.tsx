"use client";
import { useEffect, useState } from "react";

export default function SnowAnimation() {
  const [snowflakes, setSnowflakes] = useState(
    Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 14 + 6,
      duration: Math.random() * 8 + 6,
      delay: Math.random() * 10,
      char: ["❄", "❅", "❆"][Math.floor(Math.random() * 3)],
    }))
  );

  useEffect(() => {
    // re-seed subtle random positions on mount
    setSnowflakes((s) => s.map((f) => ({ ...f, left: Math.random() * 100 })));
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none">
      {snowflakes.map((f) => (
        <div
          key={f.id}
          className="snowflake"
          style={{
            left: `${f.left}%`,
            fontSize: `${f.size}px`,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
            position: "fixed",
            top: "-5vh",
            opacity: 0.9,
          }}
        >
          {f.char}
        </div>
      ))}
    </div>
  );
}
