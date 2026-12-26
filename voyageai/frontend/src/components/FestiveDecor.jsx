import { useSeasonalTheme } from "../context/SeasonalThemeContext";

export const FestiveTopGarland = () => {
  const { themeId, currentTheme } = useSeasonalTheme();
  if (!currentTheme?.isFestive || themeId === "default") return null;

  // 1. Diwali / Bhai Dooj / Ganesh Chaturthi: Marigold Flower Toran + Glowing Hanging Diyas
  if (["diwali", "bhai_dooj", "ganesh_chaturthi"].includes(themeId)) {
    return (
      <div aria-hidden="true" className="pointer-events-none w-full overflow-hidden h-7 -mb-2 relative z-20">
        <svg viewBox="0 0 1200 44" preserveAspectRatio="none" className="w-full h-full">
          {Array.from({ length: 12 }).map((_, i) => (
            <g key={i} transform={`translate(${i * 100}, 0)`}>
              <path d="M0,0 Q50,26 100,0" fill="none" stroke="#15803d" strokeWidth="2.5" />
              <circle cx="25" cy="10" r="5" fill="#f59e0b" />
              <circle cx="50" cy="14" r="6" fill="#ea580c" />
              <circle cx="75" cy="10" r="5" fill="#f59e0b" />
              <path d="M45,20 L55,20 L52,29 L48,29 Z" fill="#fbbf24" />
              <circle cx="50" cy="33" r="2.5" fill="#fef08a" />
            </g>
          ))}
        </svg>
      </div>
    );
  }

  // 2. Holi: Vibrant Gulal Color Splashes & Hanging Water Balloons
  if (themeId === "holi") {
    const colors = ["#ec4899", "#eab308", "#06b6d4", "#22c55e", "#a855f7"];
    return (
      <div aria-hidden="true" className="pointer-events-none w-full overflow-hidden h-6 -mb-1 relative z-20">
        <svg viewBox="0 0 1200 32" preserveAspectRatio="none" className="w-full h-full">
          {Array.from({ length: 18 }).map((_, i) => (
            <g key={i}>
              <circle cx={i * 70 + 25} cy="4" r={11 + (i % 3) * 4} fill={colors[i % colors.length]} opacity="0.45" />
              <ellipse cx={i * 70 + 55} cy="16" rx="5" ry="7" fill={colors[(i + 2) % colors.length]} opacity="0.8" />
            </g>
          ))}
        </svg>
      </div>
    );
  }

  // 3. Lohri & Baisakhi: Traditional Punjabi Phulkari Geometric Diamond Border
  if (["lohri", "baisakhi"].includes(themeId)) {
    return (
      <div aria-hidden="true" className="pointer-events-none w-full overflow-hidden h-4 relative z-20">
        <svg viewBox="0 0 1200 20" preserveAspectRatio="none" className="w-full h-full">
          {Array.from({ length: 30 }).map((_, i) => (
            <g key={i} transform={`translate(${i * 40}, 0)`}>
              <polygon points="20,2 36,10 20,18 4,10" fill="#ea580c" opacity="0.9" />
              <polygon points="20,6 28,10 20,14 12,10" fill="#facc15" />
            </g>
          ))}
        </svg>
      </div>
    );
  }

  // 4. Raksha Bandhan: Decorative Silk Threads & Medallion Rakhis
  if (themeId === "raksha_bandhan") {
    return (
      <div aria-hidden="true" className="pointer-events-none w-full overflow-hidden h-6 -mb-1 relative z-20">
        <svg viewBox="0 0 1200 30" preserveAspectRatio="none" className="w-full h-full">
          <line x1="0" y1="8" x2="1200" y2="8" stroke="#e11d48" strokeWidth="2.5" strokeDasharray="8 4" />
          {Array.from({ length: 12 }).map((_, i) => (
            <g key={i} transform={`translate(${i * 100 + 50}, 12)`}>
              <circle cx="0" cy="0" r="9" fill="#fbbf24" stroke="#be123c" strokeWidth="2" />
              <circle cx="0" cy="0" r="4" fill="#e11d48" />
            </g>
          ))}
        </svg>
      </div>
    );
  }

  // 5. Navratri & Dussehra: Festive Bandhanwar Arch & Dandiya Sticks
  if (["navratri", "dussehra"].includes(themeId)) {
    return (
      <div aria-hidden="true" className="pointer-events-none w-full overflow-hidden h-6 -mb-1 relative z-20">
        <svg viewBox="0 0 1200 32" preserveAspectRatio="none" className="w-full h-full">
          {Array.from({ length: 15 }).map((_, i) => (
            <g key={i} transform={`translate(${i * 80}, 0)`}>
              <polygon points="0,0 40,22 80,0" fill="none" stroke="#c026d3" strokeWidth="2.5" />
              <circle cx="40" cy="22" r="4" fill="#f59e0b" />
            </g>
          ))}
        </svg>
      </div>
    );
  }

  // 6. Eid & Karwa Chauth: Hanging Golden Crescent Moons & Star Lanterns
  if (["eid", "karwa_chauth"].includes(themeId)) {
    return (
      <div aria-hidden="true" className="pointer-events-none w-full overflow-hidden h-7 -mb-2 relative z-20">
        <svg viewBox="0 0 1200 40" preserveAspectRatio="none" className="w-full h-full">
          {Array.from({ length: 12 }).map((_, i) => (
            <g key={i} transform={`translate(${i * 100 + 50}, 0)`}>
              <line x1="0" y1="0" x2="0" y2="16" stroke="#d97706" strokeWidth="1.5" />
              <polygon points="-6,16 6,16 8,28 0,34 -8,28" fill="#f59e0b" stroke="#fef08a" strokeWidth="1" />
            </g>
          ))}
        </svg>
      </div>
    );
  }

  // 7. Onam & Pongal: South Indian Pookalam Floral & Banana-Leaf Garland
  if (["onam", "pongal"].includes(themeId)) {
    return (
      <div aria-hidden="true" className="pointer-events-none w-full overflow-hidden h-6 -mb-1 relative z-20">
        <svg viewBox="0 0 1200 32" preserveAspectRatio="none" className="w-full h-full">
          {Array.from({ length: 15 }).map((_, i) => (
            <g key={i} transform={`translate(${i * 80 + 40}, 12)`}>
              <circle cx="0" cy="0" r="10" fill="#65a30d" />
              <circle cx="0" cy="0" r="6" fill="#facc15" />
              <circle cx="0" cy="0" r="3" fill="#ea580c" />
            </g>
          ))}
        </svg>
      </div>
    );
  }

  // 8. Makar Sankranti & Janmashtami: Colorful Kites / Peacock Plume Ribbon
  if (["makar_sankranti", "janmashtami"].includes(themeId)) {
    return (
      <div aria-hidden="true" className="pointer-events-none w-full overflow-hidden h-6 -mb-1 relative z-20">
        <svg viewBox="0 0 1200 32" preserveAspectRatio="none" className="w-full h-full">
          {Array.from({ length: 15 }).map((_, i) => (
            <g key={i} transform={`translate(${i * 80 + 40}, 12)`}>
              <polygon points="0,-10 10,0 0,10 -10,0" fill={i % 2 === 0 ? "#0284c7" : "#f59e0b"} />
              <polygon points="0,10 4,16 -4,16" fill="#dc2626" />
            </g>
          ))}
        </svg>
      </div>
    );
  }

  // 9. Christmas & Winter: Pine Garland with Red Baubles & Golden Bells
  if (["christmas", "winter"].includes(themeId)) {
    return (
      <div aria-hidden="true" className="pointer-events-none w-full overflow-hidden h-7 -mb-2 relative z-20">
        <svg viewBox="0 0 1200 44" preserveAspectRatio="none" className="w-full h-full">
          {Array.from({ length: 12 }).map((_, i) => (
            <g key={i} transform={`translate(${i * 100}, 0)`}>
              <path d="M0,0 Q50,24 100,0" fill="none" stroke="#166534" strokeWidth="4" />
              <circle cx="25" cy="9" r="4" fill="#dc2626" />
              <circle cx="50" cy="13" r="5" fill="#fbbf24" />
              <circle cx="75" cy="9" r="4" fill="#dc2626" />
              <circle cx="50" cy="24" r="4.5" fill="#ef4444" stroke="#fef08a" strokeWidth="1" />
            </g>
          ))}
        </svg>
      </div>
    );
  }

  // 10. Summer / Spring / Monsoon / Autumn / Occasions: Scalloped Ribbon Garland
  return (
    <div aria-hidden="true" className="pointer-events-none w-full overflow-hidden h-5 -mb-1 relative z-20">
      <svg viewBox="0 0 1200 26" preserveAspectRatio="none" className="w-full h-full">
        {Array.from({ length: 16 }).map((_, i) => (
          <g key={i} transform={`translate(${i * 75}, 0)`}>
            <path d="M0,0 Q37.5,20 75,0" fill="none" stroke={currentTheme.colors.primary} strokeWidth="2.5" opacity="0.7" />
            <circle cx="37.5" cy="11" r="4" fill={currentTheme.colors.primary} />
          </g>
        ))}
      </svg>
    </div>
  );
};

export const FestiveSectionSticker = () => {
  const { currentTheme } = useSeasonalTheme();
  if (!currentTheme?.isFestive) return null;

  return (
    <span
      style={{ backgroundColor: currentTheme.colors.primary }}
      className="inline-flex items-center gap-1.5 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-sm ml-2 align-middle"
    >
      {currentTheme.badgeLabel || currentTheme.name.split("—")[0].trim()}
    </span>
  );
};

export default FestiveTopGarland;
