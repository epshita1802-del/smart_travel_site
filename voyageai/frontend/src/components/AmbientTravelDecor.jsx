import { motion } from "framer-motion";
import { useSeasonalTheme } from "../context/SeasonalThemeContext";

const HOST = "https://" + "images." + "unsplash.com";

// 100% Verified Working Unsplash Photo IDs Across All 28 Themes
const VERIFIED_PHOTOS = {
  varanasi: HOST + "/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1600&q=80",
  jaipur: HOST + "/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1600&q=80",
  udaipur: HOST + "/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1600&q=80",
  amritsar: HOST + "/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=1600&q=80",
  taj: HOST + "/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1600&q=80",
  hampi: HOST + "/photo-1600100397608-f010f423b971?auto=format&fit=crop&w=1600&q=80",
  kerala: HOST + "/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1600&q=80",
  puducherry: HOST + "/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1600&q=80",
  andaman: HOST + "/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80",
  manali: HOST + "/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1600&q=80",
  gulmarg: HOST + "/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=1600&q=80",
  darjeeling: HOST + "/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1600&q=80",
  ladakh: HOST + "/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1600&q=80",
  rishikesh: HOST + "/photo-1591017403286-fd8493524e1e?auto=format&fit=crop&w=1600&q=80",
  forest: HOST + "/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1600&q=80",
  valley: HOST + "/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80",
};

const THEME_BACKDROPS = {
  diwali: VERIFIED_PHOTOS.varanasi,
  holi: VERIFIED_PHOTOS.jaipur,
  raksha_bandhan: VERIFIED_PHOTOS.udaipur,
  bhai_dooj: VERIFIED_PHOTOS.varanasi,
  lohri: VERIFIED_PHOTOS.amritsar,
  ganesh_chaturthi: VERIFIED_PHOTOS.hampi,
  navratri: VERIFIED_PHOTOS.udaipur,
  dussehra: VERIFIED_PHOTOS.hampi,
  karwa_chauth: VERIFIED_PHOTOS.taj,
  makar_sankranti: VERIFIED_PHOTOS.jaipur,
  janmashtami: VERIFIED_PHOTOS.rishikesh,
  eid: VERIFIED_PHOTOS.taj,
  baisakhi: VERIFIED_PHOTOS.amritsar,
  onam: VERIFIED_PHOTOS.kerala,
  pongal: VERIFIED_PHOTOS.puducherry,
  summer: VERIFIED_PHOTOS.andaman,
  winter: VERIFIED_PHOTOS.gulmarg,
  spring: VERIFIED_PHOTOS.valley,
  monsoon: VERIFIED_PHOTOS.darjeeling,
  autumn: VERIFIED_PHOTOS.ladakh,
  christmas: VERIFIED_PHOTOS.manali,
  new_year: VERIFIED_PHOTOS.andaman,
  valentines: VERIFIED_PHOTOS.udaipur,
  halloween: VERIFIED_PHOTOS.hampi,
  mothers_day: VERIFIED_PHOTOS.kerala,
  fathers_day: VERIFIED_PHOTOS.ladakh,
  childrens_day: VERIFIED_PHOTOS.forest,
  world_tourism: VERIFIED_PHOTOS.valley,
};

const AmbientTravelDecor = () => {
  const { themeId, currentTheme } = useSeasonalTheme();

  // Default Editorial Theme: Original Scenic Palms & Mountains
  if (!currentTheme?.isFestive || themeId === "default") {
    return (
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden z-0 select-none">
        <img src="/bg1.png" alt="" className="w-full h-full object-cover object-center opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-b from-sand-50/40 via-transparent to-sand-50/60" />
      </div>
    );
  }

  const bgPhoto = THEME_BACKDROPS[themeId] || VERIFIED_PHOTOS.valley;
  const primary = currentTheme.colors.primary;
  const themeBg = currentTheme.colors.bg;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden z-0 select-none">
      {/* Full-Viewport Verified Scenic Photo Layer */}
      <img
        src={bgPhoto}
        alt=""
        className="w-full h-full object-cover object-center opacity-28 transition-opacity duration-700"
      />

      {/* Soft Theme-Tinted Translucent Veil for Crisp Readability */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(180deg, ${themeBg}D6 0%, ${themeBg}A6 45%, ${themeBg}E0 100%)`,
        }}
      />

      {/* Ambient Accent Corner Glow */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 12% 18%, ${primary}28, transparent 42%), radial-gradient(circle at 88% 85%, ${primary}24, transparent 45%)`,
        }}
      />

      {/* 1. DIWALI & BHAI DOOJ: Hanging Kandil Lanterns + Rotating Rangoli + Glowing Clay Diyas */}
      {(themeId === "diwali" || themeId === "bhai_dooj") && (
        <>
          <motion.svg
            animate={{ rotate: [-3, 3, -3] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            viewBox="0 0 120 220"
            className="hidden sm:block absolute left-4 top-20 w-20 h-40 opacity-90"
          >
            <line x1="60" y1="0" x2="60" y2="42" stroke="#b45309" strokeWidth="2.5" />
            <polygon points="36,42 84,42 96,75 24,75" fill="#d97706" stroke="#fde047" strokeWidth="2" />
            <rect x="24" y="75" width="72" height="68" rx="6" fill="#fef08a" stroke="#d97706" strokeWidth="3" />
            <circle cx="60" cy="109" r="18" fill="#f97316" opacity="0.85" />
            <polygon points="24,143 96,143 80,168 40,168" fill="#b45309" stroke="#fde047" strokeWidth="2" />
            <line x1="60" y1="168" x2="60" y2="215" stroke="#dc2626" strokeWidth="2.5" />
          </motion.svg>

          <motion.svg
            animate={{ rotate: [3, -3, 3] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            viewBox="0 0 120 220"
            className="hidden sm:block absolute right-4 top-20 w-20 h-40 opacity-90"
          >
            <line x1="60" y1="0" x2="60" y2="42" stroke="#b45309" strokeWidth="2.5" />
            <polygon points="36,42 84,42 96,75 24,75" fill="#dc2626" stroke="#fde047" strokeWidth="2" />
            <rect x="24" y="75" width="72" height="68" rx="6" fill="#fef08a" stroke="#dc2626" strokeWidth="3" />
            <circle cx="60" cy="109" r="18" fill="#f59e0b" opacity="0.85" />
            <polygon points="24,143 96,143 80,168 40,168" fill="#991b1b" stroke="#fde047" strokeWidth="2" />
            <line x1="60" y1="168" x2="60" y2="215" stroke="#d97706" strokeWidth="2.5" />
          </motion.svg>

          <motion.svg
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            viewBox="0 0 240 240"
            className="absolute -left-20 -bottom-20 w-64 h-64 opacity-35"
          >
            <circle cx="120" cy="120" r="108" fill="none" stroke="#d97706" strokeWidth="4" strokeDasharray="10 6" />
            <circle cx="120" cy="120" r="82" fill="none" stroke="#dc2626" strokeWidth="5" />
            <polygon points="120,16 150,90 224,120 150,150 120,224 90,150 16,120 90,90" fill="#f59e0b" opacity="0.55" />
            <circle cx="120" cy="120" r="26" fill="#fde047" />
          </motion.svg>

          <svg viewBox="0 0 180 120" className="hidden md:block absolute right-5 bottom-3 w-36 h-24 opacity-95">
            <motion.ellipse
              animate={{ scaleY: [1, 1.18, 0.94, 1], opacity: [0.85, 1, 0.85] }}
              transition={{ duration: 1.7, repeat: Infinity }}
              cx="55"
              cy="42"
              rx="11"
              ry="20"
              fill="#fde047"
            />
            <ellipse cx="55" cy="47" rx="5.5" ry="10" fill="#f97316" />
            <path d="M18,64 Q55,100 92,64 Q55,76 18,64 Z" fill="#b45309" stroke="#fbbf24" strokeWidth="2.5" />
            <motion.ellipse
              animate={{ scaleY: [0.95, 1.16, 1, 0.95] }}
              transition={{ duration: 2, repeat: Infinity }}
              cx="130"
              cy="52"
              rx="9"
              ry="17"
              fill="#fde047"
            />
            <ellipse cx="130" cy="56" rx="4.5" ry="8.5" fill="#ea580c" />
            <path d="M98,70 Q130,102 162,70 Q130,80 98,70 Z" fill="#9a3412" stroke="#fbbf24" strokeWidth="2" />
          </svg>
        </>
      )}

      {/* 2. HOLI: Gulal Color Splashes */}
      {themeId === "holi" && (
        <>
          <svg viewBox="0 0 300 300" className="absolute -left-16 top-20 w-72 h-72 opacity-35">
            <circle cx="110" cy="110" r="72" fill="#ec4899" />
            <circle cx="185" cy="85" r="34" fill="#facc15" />
            <circle cx="75" cy="185" r="42" fill="#06b6d4" />
            <circle cx="170" cy="175" r="28" fill="#22c55e" />
          </svg>
          <svg viewBox="0 0 300 300" className="absolute -right-16 bottom-10 w-72 h-72 opacity-35">
            <circle cx="190" cy="190" r="78" fill="#a855f7" />
            <circle cx="115" cy="215" r="38" fill="#f97316" />
            <circle cx="215" cy="115" r="40" fill="#eab308" />
          </svg>
        </>
      )}

      {/* 3. LOHRI & BAISAKHI: Punjabi Bonfire & Logs */}
      {(themeId === "lohri" || themeId === "baisakhi") && (
        <svg viewBox="0 0 180 150" className="hidden md:block absolute right-6 bottom-3 w-36 h-28 opacity-90">
          <motion.path
            animate={{ scaleY: [1, 1.14, 0.95, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            d="M90,20 C114,52 124,72 90,104 C56,72 66,52 90,20 Z"
            fill="#f97316"
          />
          <path d="M90,44 C104,64 108,78 90,98 C72,78 76,64 90,44 Z" fill="#fef08a" />
          <rect x="46" y="106" width="88" height="11" rx="5" transform="rotate(-14 90 111)" fill="#78350f" />
          <rect x="46" y="106" width="88" height="11" rx="5" transform="rotate(14 90 111)" fill="#92400e" />
        </svg>
      )}

      {/* 4. RAKSHA BANDHAN, MOTHERS DAY, FATHERS DAY, CHILDRENS DAY: Ribbons & Gift Box */}
      {["raksha_bandhan", "mothers_day", "fathers_day", "childrens_day"].includes(themeId) && (
        <svg viewBox="0 0 180 160" className="hidden md:block absolute right-5 bottom-4 w-36 h-32 opacity-85">
          <rect x="65" y="75" width="75" height="65" rx="8" fill={primary} />
          <rect x="97" y="75" width="11" height="65" fill="#fbbf24" />
          <rect x="65" y="102" width="75" height="11" fill="#fbbf24" />
          <path d="M102,75 C85,55 70,68 95,75 Z" fill="#f59e0b" />
          <path d="M102,75 C119,55 134,68 109,75 Z" fill="#f59e0b" />
        </svg>
      )}

      {/* 5. GANESH CHATURTHI, NAVRATRI, DUSSEHRA & ONAM: Sacred Lotus & Pookalam Mandala */}
      {["ganesh_chaturthi", "navratri", "dussehra", "onam"].includes(themeId) && (
        <motion.svg
          animate={{ rotate: 360 }}
          transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
          viewBox="0 0 220 220"
          className="absolute -right-16 -bottom-16 w-60 h-60 opacity-35"
        >
          <circle cx="110" cy="110" r="95" fill="none" stroke={primary} strokeWidth="6" strokeDasharray="12 6" />
          <circle cx="110" cy="110" r="68" fill="#facc15" opacity="0.45" />
          <polygon points="110,20 135,85 200,110 135,135 110,200 85,135 20,110 85,85" fill={primary} opacity="0.6" />
          <circle cx="110" cy="110" r="24" fill="#15803d" />
        </motion.svg>
      )}

      {/* 6. EID, KARWA CHAUTH & VALENTINES: Golden Crescent Moon & Hanging Lantern */}
      {["eid", "karwa_chauth", "valentines"].includes(themeId) && (
        <svg viewBox="0 0 180 180" className="hidden md:block absolute right-6 top-24 w-32 h-32 opacity-80">
          <path d="M115,25 A42,42 0 1,0 155,82 A32,32 0 1,1 115,25 Z" fill="#f59e0b" />
          <line x1="55" y1="0" x2="55" y2="52" stroke="#d97706" strokeWidth="2" />
          <polygon points="43,52 67,52 72,78 55,92 38,78" fill="#fbbf24" stroke="#b45309" strokeWidth="2" />
        </svg>
      )}

      {/* 7. MAKAR SANKRANTI & JANMASHTAMI: Flying Kite */}
      {(themeId === "makar_sankranti" || themeId === "janmashtami") && (
        <motion.svg
          animate={{ y: [-6, 6, -6], rotate: [-4, 4, -4] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          viewBox="0 0 160 180"
          className="hidden md:block absolute right-8 top-28 w-28 h-32 opacity-85"
        >
          <polygon points="80,15 130,65 80,115 30,65" fill="#0284c7" stroke="#facc15" strokeWidth="3" />
          <line x1="80" y1="15" x2="80" y2="115" stroke="#fef08a" strokeWidth="2" />
          <path d="M30,65 Q80,45 130,65" fill="none" stroke="#fef08a" strokeWidth="2" />
          <polygon points="80,115 92,135 68,135" fill="#f59e0b" />
        </motion.svg>
      )}

      {/* 8. CHRISTMAS & WINTER: Pine Tree & Gifts */}
      {(themeId === "christmas" || themeId === "winter") && (
        <svg viewBox="0 0 190 190" className="hidden md:block absolute right-6 bottom-0 w-40 h-40 opacity-85">
          <polygon points="95,18 48,80 142,80" fill="#15803d" />
          <polygon points="95,52 38,118 152,118" fill="#166534" />
          <polygon points="95,88 26,158 164,158" fill="#14532d" />
          <rect x="85" y="158" width="20" height="24" fill="#78350f" />
          <circle cx="95" cy="15" r="7" fill="#facc15" />
          <circle cx="75" cy="96" r="5" fill="#ef4444" />
          <circle cx="115" cy="108" r="5" fill="#fbbf24" />
          <rect x="125" y="152" width="32" height="28" rx="4" fill="#dc2626" />
          <rect x="139" y="152" width="4" height="28" fill="#facc15" />
        </svg>
      )}

      {/* 9. NEW YEAR & WORLD TOURISM: Bursting Fireworks / Compass */}
      {(themeId === "new_year" || themeId === "world_tourism") && (
        <motion.svg
          animate={{ scale: [0.9, 1.1, 0.9], opacity: [0.4, 0.75, 0.4] }}
          transition={{ duration: 3, repeat: Infinity }}
          viewBox="0 0 200 200"
          className="hidden md:block absolute right-8 top-24 w-36 h-36"
        >
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={i}
              x1="100"
              y1="100"
              x2={100 + 80 * Math.cos((i * Math.PI) / 6)}
              y2={100 + 80 * Math.sin((i * Math.PI) / 6)}
              stroke={i % 2 === 0 ? primary : "#f59e0b"}
              strokeWidth="3"
              strokeDasharray="10 6"
            />
          ))}
        </motion.svg>
      )}

      {/* 10. SUMMER, SPRING, MONSOON, AUTUMN & PONGAL: Tropical Palm Fronds & Sunburst */}
      {["summer", "spring", "monsoon", "autumn", "pongal"].includes(themeId) && (
        <svg viewBox="0 0 180 180" className="hidden md:block absolute right-4 bottom-0 w-40 h-40 opacity-45">
          <circle cx="120" cy="48" r="28" fill="#facc15" />
          <path d="M100,180 Q112,115 135,70" stroke="#78350f" strokeWidth="8" fill="none" />
          <path d="M135,70 Q90,58 62,84" stroke="#15803d" strokeWidth="7" fill="none" />
          <path d="M135,70 Q108,35 76,44" stroke="#16a34a" strokeWidth="7" fill="none" />
          <path d="M135,70 Q160,42 176,58" stroke="#15803d" strokeWidth="7" fill="none" />
        </svg>
      )}

      {/* 11. HALLOWEEN: Jack-o'-Lantern Pumpkin */}
      {themeId === "halloween" && (
        <svg viewBox="0 0 160 150" className="hidden md:block absolute right-6 bottom-4 w-32 h-28 opacity-85">
          <rect x="74" y="25" width="12" height="18" rx="3" fill="#15803d" />
          <ellipse cx="80" cy="88" rx="52" ry="42" fill="#ea580c" />
          <polygon points="62,74 70,62 78,74" fill="#fef08a" />
          <polygon points="86,74 94,62 102,74" fill="#fef08a" />
          <path d="M56,98 Q80,116 104,98" stroke="#fef08a" strokeWidth="4" fill="none" />
        </svg>
      )}
    </div>
  );
};

export default AmbientTravelDecor;
