import { motion } from "framer-motion";

const AmbientTravelDecor = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0 hidden lg:block"
    >
      {/* Top-Left: Gently Drifting Cloud + Sun Ring */}
      <motion.svg
        viewBox="0 0 160 120"
        className="absolute top-28 left-2 w-28 h-20 opacity-45"
        animate={{ y: [0, -8, 0], x: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        fill="none"
        stroke="#E86A33"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <circle cx="48" cy="44" r="16" strokeDasharray="3 4" />
        <path d="M36 78h68a16 16 0 0 0 2-31.8A22 22 0 0 0 63 40a18 18 0 0 0-27 38Z" />
      </motion.svg>

      {/* Bottom-Left: Softly Bobbing Boat on Waves */}
      <motion.svg
        viewBox="0 0 160 120"
        className="absolute bottom-16 left-2 w-28 h-20 opacity-45"
        animate={{ y: [0, -7, 0], rotate: [-2, 2, -2] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        fill="none"
        stroke="#0F4C5C"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M78 24v44" />
        <path d="M78 26L108 58H78Z" />
        <path d="M74 32L50 58h24Z" />
        <path d="M40 68h76l-10 14H50L40 68Z" />
        <path d="M26 92c12-4 24 4 36 0s24 4 36 0 24 4 36 0" />
        <path d="M38 102c10-3 20 3 30 0s20 3 30 0 20 3 24 0" />
      </motion.svg>

      {/* Top-Right: Dotted Flight Path & Paper Plane */}
      <motion.svg
        viewBox="0 0 160 140"
        className="absolute top-32 right-2 w-28 h-24 opacity-45"
        animate={{ y: [0, 7, 0], x: [0, -5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        fill="none"
        stroke="#0F4C5C"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M24 112C45 85 75 95 95 62" strokeDasharray="4 6" />
        <path d="M132 32L90 50l16 8 6 16 20-42Z" />
        <path d="M106 58l26-26" />
      </motion.svg>

      {/* Bottom-Right: Gently Swaying Palm Trees */}
      <motion.svg
        viewBox="0 0 160 160"
        className="absolute bottom-14 right-2 w-28 h-28 opacity-45 origin-bottom"
        animate={{ rotate: [-2.5, 2.5, -2.5] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        fill="none"
        stroke="#E86A33"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <path d="M84 142c-4-32-2-62 6-86" />
        <path d="M90 142c-3-30-1-58 6-84" />
        <path d="M92 56c-18-10-36-6-46 6" />
        <path d="M92 56c-14-20-32-22-46-14" />
        <path d="M92 56c16-12 34-10 44 2" />
        <path d="M92 56c12-20 28-24 42-16" />
        <path d="M92 56c0-20 8-32 18-38" />
        <path d="M46 144c26-6 62-6 86 0" />
      </motion.svg>
    </div>
  );
};

export default AmbientTravelDecor;
