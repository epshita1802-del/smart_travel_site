import { useEffect, useState } from "react";

const BG_IMAGES = [
  "/bg1.png",
  "/bg2.png",
  "/bg3.png",
  "/bg4.png",
  "/bg5.png",
];

// Preload all 5 background images once into browser cache so page transitions have 0ms delay
if (typeof window !== "undefined") {
  BG_IMAGES.forEach((src) => {
    const img = new Image();
    img.src = src;
  });
}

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
      {BG_IMAGES.map((src, i) => (
        <img
          key={src}
          src={src}
          alt=""
          loading="eager"
          decoding="async"
          className={`absolute inset-0 w-full h-full object-cover object-center select-none transition-opacity duration-1000 ${
            i === index ? "opacity-55" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
};

export default AmbientTravelDecor;
