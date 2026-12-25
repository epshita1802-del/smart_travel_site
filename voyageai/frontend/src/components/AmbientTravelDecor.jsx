import { motion } from "framer-motion";

const AmbientTravelDecor = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0 hidden xl:block"
    >
      {/* Subtle Warm Ambient Glows in Outer Corners */}
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-amber-200/25 blur-3xl" />
      <div className="absolute top-1/3 -right-24 w-80 h-80 rounded-full bg-orange-200/20 blur-3xl" />
      <div className="absolute -bottom-24 left-1/4 w-96 h-96 rounded-full bg-teal-200/20 blur-3xl" />

      {/* Top-Left: Subtle Real Mountain Postcard Frame */}
      <motion.div
        className="absolute top-28 left-4 w-28 p-1.5 bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-ink/5 opacity-60 -rotate-6"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <img
          src="https://unsplash.com"
          alt=""
          className="w-full h-20 object-cover rounded-lg"
        />
        <p className="text-[9px] font-medium text-ink/50 text-center mt-1 tracking-wide uppercase">
          Himalayas
        </p>
      </motion.div>

      {/* Bottom-Left: Subtle Real Coastal Backwaters Postcard */}
      <motion.div
        className="absolute bottom-16 left-5 w-28 p-1.5 bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-ink/5 opacity-60 rotate-3"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <img
          src="https://unsplash.com"
          alt=""
          className="w-full h-20 object-cover rounded-lg"
        />
        <p className="text-[9px] font-medium text-ink/50 text-center mt-1 tracking-wide uppercase">
          Kerala
        </p>
      </motion.div>

      {/* Top-Right: Subtle Real Heritage Palace Postcard */}
      <motion.div
        className="absolute top-32 right-4 w-28 p-1.5 bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-ink/5 opacity-60 rotate-6"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <img
          src="https://unsplash.com"
          alt=""
          className="w-full h-20 object-cover rounded-lg"
        />
        <p className="text-[9px] font-medium text-ink/50 text-center mt-1 tracking-wide uppercase">
          Rajasthan
        </p>
      </motion.div>

      {/* Bottom-Right: Subtle Real Tropical Coast Postcard */}
      <motion.div
        className="absolute bottom-16 right-5 w-28 p-1.5 bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-ink/5 opacity-60 -rotate-3"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <img
          src="https://unsplash.com"
          alt=""
          className="w-full h-20 object-cover rounded-lg"
        />
        <p className="text-[9px] font-medium text-ink/50 text-center mt-1 tracking-wide uppercase">
          Goa Coast
        </p>
      </motion.div>
    </div>
  );
};

export default AmbientTravelDecor;
