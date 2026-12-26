import { motion } from "framer-motion";
import { useSeasonalTheme } from "../context/SeasonalThemeContext";

const PARTICLE_SLOTS = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  left: `${(i * 6.2) % 98}%`,
  size: 11 + (i % 3) * 4,
  duration: 8 + (i % 4) * 2.5,
  delay: (i % 5) * 0.9,
}));

const FestiveOverlay = () => {
  const { currentTheme } = useSeasonalTheme();

  if (!currentTheme?.isFestive || !currentTheme.particles?.length) return null;

  return (
    <>
      {/* Subtle Floating Festival / Season Particles */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden z-40"
      >
        {PARTICLE_SLOTS.map((p) => {
          const symbol = currentTheme.particles[p.id % currentTheme.particles.length];
          return (
            <motion.span
              key={`${currentTheme.id}-${p.id}`}
              initial={{ y: -25, opacity: 0 }}
              animate={{
                y: ["0vh", "104vh"],
                x: [0, p.id % 2 === 0 ? 16 : -16, 0],
                opacity: [0, 0.75, 0.75, 0],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{ left: p.left, fontSize: `${p.size}px` }}
              className="absolute top-0 select-none"
            >
              {symbol}
            </motion.span>
          );
        })}
      </div>

      {/* Bottom-Right Floating Festive Sticker Pill */}
      {currentTheme.sticker && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed bottom-5 right-5 z-40 hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/90 backdrop-blur-md shadow-lg border border-ink/10 text-xs font-bold text-ink"
        >
          <span className="text-base">{currentTheme.sticker}</span>
          <span>{currentTheme.name.split("—")[0].trim()}</span>
        </div>
      )}
    </>
  );
};

export default FestiveOverlay;
