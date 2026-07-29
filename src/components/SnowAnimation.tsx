use client";
import { useEffect, useState } from "react";
export default function SnowAnimation() {
  const [snowflakes, setSnowflakes] = useState<
    { id: number; left: number; size: number; duration: number; delay: number; char: string }[]
  >([]);
  useEffect(() => {
    const chars = ["❄", "❅", "❆", "✦", "•"];
    const flakes = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 14 + 8,
      duration: Math.random() * 8 + 5,
      delay: Math.random() * 10,
      char: chars[Math.floor(Math.random() * chars.length)],
    }));
    setSnowflakes(flakes);
  }, []);
  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden" aria-hidden="true">
      {snowflakes.map((flake) => (
        <div
          key={flake.id}
          className="snowflake"
          style={{
            left: `${flake.left}%`,
            fontSize: `${flake.size}px`,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
            opacity: Math.random() * 0.6 + 0.2,
          }}
        >
          {flake.char}
        </div>
      ))}
    </div>
  );
}