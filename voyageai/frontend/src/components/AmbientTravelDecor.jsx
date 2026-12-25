import { motion } from "framer-motion";

const AmbientTravelDecor = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0 hidden lg:block"
    >
      {/* Top-Left Tropical Leaves & Wooden Signpost ("Explore / Travel / Discover") */}
      <motion.div
        className="absolute top-14 left-0 w-44"
        animate={{ rotate: [-1.2, 1.2, -1.2] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 180 230" className="w-full h-auto drop-shadow-sm">
          {/* Soft Gold Blob */}
          <circle cx="25" cy="40" r="65" fill="#FDE68A" opacity="0.45" />
          {/* Tropical Leaves */}
          <path d="M5 10 C45 5, 65 25, 70 50 C45 48, 25 35, 5 10 Z" fill="#65A30D" opacity="0.85" />
          <path d="M0 45 C35 35, 55 50, 62 72 C38 72, 18 62, 0 45 Z" fill="#4D7C0F" opacity="0.85" />
          {/* Signpost Pole */}
          <rect x="74" y="68" width="9" height="135" rx="4" fill="#92400E" />
          {/* Sign Board 1: Explore */}
          <g transform="rotate(-6 78 92)">
            <path d="M26 78 H122 L134 92 L122 106 H26 Z" fill="#D97706" stroke="#FFFFFF" strokeWidth="3" />
            <text x="76" y="96" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="sans-serif">
              Explore
            </text>
          </g>
          {/* Sign Board 2: Travel */}
          <g transform="rotate(4 78 126)">
            <path d="M34 112 H126 L136 126 L126 140 H34 L24 126 Z" fill="#B45309" stroke="#FFFFFF" strokeWidth="3" />
            <text x="80" y="130" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="sans-serif">
              Travel
            </text>
          </g>
          {/* Sign Board 3: Discover */}
          <g transform="rotate(-4 78 160)">
            <path d="M28 146 H124 L136 160 L124 174 H28 Z" fill="#D97706" stroke="#FFFFFF" strokeWidth="3" />
            <text x="78" y="164" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="sans-serif">
              Discover ♥
            </text>
          </g>
        </svg>
      </motion.div>

      {/* Top-Center-Left Dotted Plane */}
      <motion.svg
        viewBox="0 0 130 60"
        className="absolute top-16 left-56 w-28 h-14 opacity-75"
        animate={{ x: [0, 8, 0], y: [0, -4, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        fill="none"
      >
        <path d="M4 44 C30 48, 55 36, 78 24" stroke="#9CA3AF" strokeWidth="2" strokeDasharray="4 5" />
        <path d="M82 22 L114 14 L96 30 L102 42 L88 33 L76 38 L82 22 Z" fill="#3B82F6" />
      </motion.svg>

      {/* Middle-Left Elephant Sticker + Hibiscus Flower */}
      <motion.div
        className="absolute top-[44%] left-2 w-28"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 130 145" className="w-full h-auto drop-shadow-sm">
          <rect x="12" y="10" width="96" height="86" rx="22" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
          {/* Cute Elephant Illustration */}
          <ellipse cx="62" cy="54" rx="26" ry="20" fill="#6B7280" />
          <circle cx="84" cy="48" r="14" fill="#6B7280" />
          <ellipse cx="77" cy="48" rx="8" ry="11" fill="#9CA3AF" />
          <path d="M96 50 C106 50, 108 66, 98 68" stroke="#6B7280" strokeWidth="6" strokeLinecap="round" fill="none" />
          <rect x="44" y="68" width="9" height="16" rx="3" fill="#4B5563" />
          <rect x="68" y="68" width="9" height="16" rx="3" fill="#4B5563" />
          <circle cx="88" cy="45" r="2" fill="#111827" />
          {/* Pink Hibiscus Flower Below */}
          <g transform="translate(36, 118)">
            <circle cx="0" cy="-10" r="8" fill="#F43F5E" />
            <circle cx="10" cy="-3" r="8" fill="#FB7185" />
            <circle cx="6" cy="9" r="8" fill="#F43F5E" />
            <circle cx="-6" cy="9" r="8" fill="#FB7185" />
            <circle cx="-10" cy="-3" r="8" fill="#F43F5E" />
            <circle cx="0" cy="0" r="4" fill="#FACC15" />
          </g>
        </svg>
      </motion.div>

      {/* Bottom-Left Swaying Palm Tree & Tropical Hut */}
      <motion.div
        className="absolute bottom-0 left-0 w-44 origin-bottom"
        animate={{ rotate: [-1.5, 1.5, -1.5] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 180 190" className="w-full h-auto">
          <circle cx="30" cy="160" r="75" fill="#FDE68A" opacity="0.45" />
          {/* Palm Trunk */}
          <path d="M46 165 Q36 115 52 72" stroke="#92400E" strokeWidth="8" strokeLinecap="round" fill="none" />
          {/* Palm Fronds */}
          <path d="M52 72 Q20 55 6 76" stroke="#15803D" strokeWidth="7" strokeLinecap="round" fill="none" />
          <path d="M52 72 Q26 40 8 46" stroke="#16A34A" strokeWidth="7" strokeLinecap="round" fill="none" />
          <path d="M52 72 Q82 48 102 68" stroke="#15803D" strokeWidth="7" strokeLinecap="round" fill="none" />
          <path d="M52 72 Q76 36 96 42" stroke="#16A34A" strokeWidth="7" strokeLinecap="round" fill="none" />
          {/* Tropical Hut */}
          <rect x="44" y="148" width="64" height="36" rx="4" fill="#D97706" />
          <rect x="68" y="160" width="16" height="24" rx="2" fill="#78350F" />
          <path d="M34 150 L76 118 L118 150 Z" fill="#B45309" stroke="#F59E0B" strokeWidth="2" />
          {/* Grass */}
          <path d="M12 186 Q75 174 145 186" stroke="#65A30D" strokeWidth="8" strokeLinecap="round" fill="none" />
        </svg>
      </motion.div>

      {/* Top-Right Mountain Postcard Stamp & Foliage */}
      <motion.div
        className="absolute top-16 right-0 w-44"
        animate={{ y: [0, 6, 0], rotate: [1, -1, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 180 175" className="w-full h-auto drop-shadow-sm">
          <circle cx="150" cy="40" r="65" fill="#FDE68A" opacity="0.45" />
          {/* Mountain Postcard Stamp */}
          <g transform="rotate(6 115 65)">
            <rect x="62" y="22" width="102" height="76" rx="8" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="3" />
            <rect x="68" y="28" width="90" height="64" rx="4" fill="#BAE6FD" />
            <path d="M68 92 L98 48 L122 76 L138 54 L158 92 Z" fill="#475569" />
            <path d="M98 48 L90 61 L98 58 L106 62 Z" fill="#FFFFFF" />
            <path d="M138 54 L131 65 L138 63 L145 66 Z" fill="#FFFFFF" />
          </g>
          {/* Orange Hibiscus Flower */}
          <g transform="translate(132, 134)">
            <circle cx="0" cy="-10" r="8" fill="#F97316" />
            <circle cx="10" cy="-3" r="8" fill="#FB923C" />
            <circle cx="6" cy="9" r="8" fill="#F97316" />
            <circle cx="-6" cy="9" r="8" fill="#FB923C" />
            <circle cx="-10" cy="-3" r="8" fill="#F97316" />
            <circle cx="0" cy="0" r="4" fill="#FEF08A" />
          </g>
        </svg>
      </motion.div>

      {/* Middle-Right Monkey Sticker + "Good Vibes" Wooden Sign */}
      <motion.div
        className="absolute top-[42%] right-2 w-32"
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 140 190" className="w-full h-auto drop-shadow-sm">
          {/* Monkey Sticker */}
          <rect x="44" y="8" width="76" height="82" rx="20" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />
          <circle cx="82" cy="40" r="14" fill="#92400E" />
          <circle cx="67" cy="40" r="5" fill="#D97706" />
          <circle cx="97" cy="40" r="5" fill="#D97706" />
          <ellipse cx="82" cy="43" rx="9" ry="7" fill="#FDE68A" />
          <ellipse cx="82" cy="64" rx="12" ry="14" fill="#92400E" />
          <circle cx="79" cy="39" r="1.8" fill="#111827" />
          <circle cx="85" cy="39" r="1.8" fill="#111827" />
          {/* Wooden "Good Vibes" Plaque */}
          <g transform="rotate(-5 74 140)">
            <rect x="26" y="112" width="96" height="58" rx="8" fill="#D97706" stroke="#FFFFFF" strokeWidth="3" />
            <text x="74" y="136" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800" fontFamily="sans-serif">
              Good
            </text>
            <text x="74" y="153" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800" fontFamily="sans-serif">
              Vibes
            </text>
            <text x="74" y="165" textAnchor="middle" fill="#FEF08A" fontSize="10">
              ♥
            </text>
          </g>
        </svg>
      </motion.div>

      {/* Bottom-Right Bengal Tiger Sticker & Tropical Leaves */}
      <motion.div
        className="absolute bottom-0 right-0 w-44"
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 180 175" className="w-full h-auto drop-shadow-sm">
          <circle cx="150" cy="150" r="72" fill="#FDE68A" opacity="0.45" />
          {/* Tiger Sticker Card */}
          <rect x="48" y="42" width="114" height="112" rx="26" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2.5" />
          <ellipse cx="105" cy="108" rx="34" ry="26" fill="#F97316" />
          <circle cx="105" cy="78" r="22" fill="#F97316" />
          <circle cx="88" cy="61" r="7" fill="#EA580C" />
          <circle cx="122" cy="61" r="7" fill="#EA580C" />
          {/* Tiger Stripes */}
          <path d="M98 60 L105 66 L112 60" stroke="#111827" strokeWidth="2.5" fill="none" />
          <path d="M85 78 L93 78 M117 78 L125 78" stroke="#111827" strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="105" cy="84" rx="9" ry="7" fill="#FFF7ED" />
          <circle cx="97" cy="74" r="2.2" fill="#111827" />
          <circle cx="113" cy="74" r="2.2" fill="#111827" />
          <polygon points="102,81 108,81 105,85" fill="#EC4899" />
          {/* Tropical Leaves */}
          <path d="M35 168 Q65 142 95 168" stroke="#16A34A" strokeWidth="8" strokeLinecap="round" fill="none" />
          <path d="M115 168 Q145 140 175 168" stroke="#15803D" strokeWidth="8" strokeLinecap="round" fill="none" />
        </svg>
      </motion.div>
    </div>
  );
};

export default AmbientTravelDecor;
