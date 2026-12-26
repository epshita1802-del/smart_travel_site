import { motion } from "framer-motion";
import { useSeasonalTheme } from "../context/SeasonalThemeContext";

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${(i * 5.7) % 100}%`,
  size: 6 + (i % 4) * 3,
  duration: 7 + (i % 5) * 2.2,
  delay: (i % 6) * 0.8,
}));

const FestiveOverlay = () => {
  const { themeId, isFestive } = useSeasonalTheme();

  if (!isFestive) return null;

  const symbol = themeId === "christmas" ? "❄" : themeId === "diwali" ? "✦" : "☀";
  const colorClass =
    themeId === "christmas"
      ? "text-sky-200/80"
      : themeId === "diwali"
      ? "text-amber-400/75"
      : "text-amber-300/75";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-40"
    >
      {PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          initial={{ y: -30, opacity: 0 }}
          animate={{
            y: ["0vh", "105vh"],
            x: [0, p.id % 2 === 0 ? 18 : -18, 0],
            opacity: [0, 0.85, 0.85, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{ left: p.left, fontSize: `${p.size}px` }}
          className={`absolute top-0 select-none ${colorClass}`}
        >
          {symbol}
        </motion.span>
      ))}
    </div>
  );
};

export default FestiveOverlay;
