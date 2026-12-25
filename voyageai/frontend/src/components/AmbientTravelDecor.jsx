import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BG_IMAGES = [
  "/bg/bg1.png",
  "/bg/bg2.png",
  "/bg/bg3.png",
  "/bg/bg4.png",
  "/bg/bg5.png",
];

const AmbientTravelDecor = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % BG_IMAGES.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
    >
      <AnimatePresence mode="sync">
        <motion.img
          key={BG_IMAGES[index]}
          src={BG_IMAGES[index]}
          alt=""
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 0.35, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.8, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full object-cover object-center select-none"
        />
      </AnimatePresence>

      {/* Soft translucent veil so foreground text & cards remain crisp and easy to read */}
      <div className="absolute inset-0 bg-[#FAF7F2]/35" />
    </div>
  );
};

export default AmbientTravelDecor;
