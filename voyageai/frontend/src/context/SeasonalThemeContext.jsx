import { createContext, useContext, useState, useEffect } from "react";

const STORAGE_KEY = "voyageai_seasonal_theme";

export const SEASONAL_THEMES = {
  default: {
    id: "default",
    name: "Default Editorial",
    isFestive: false,
    badge: "",
    bannerText: "",
    promoCode: "",
    discountPercent: 0,
    accentGradient: "from-coral-500 to-amber-500",
    pillBg: "bg-coral-50 text-coral-600",
  },
  christmas: {
    id: "christmas",
    name: "Christmas & New Year",
    isFestive: true,
    badge: "🎄 Holiday Sale • Up to 25% OFF",
    bannerText: "Christmas & New Year Special! Save 25% on Manali, Gulmarg & Shimla snow packages",
    promoCode: "XMAS25",
    discountPercent: 25,
    accentGradient: "from-red-600 via-emerald-700 to-amber-500",
    pillBg: "bg-red-50 text-red-700",
  },
  diwali: {
    id: "diwali",
    name: "Diwali & Festive Glow",
    isFestive: true,
    badge: "🪔 Festive Dhamaka • 20% OFF",
    bannerText: "Festive Season Offer! Flat 20% OFF on Jaipur, Udaipur, Varanasi & Kerala retreats",
    promoCode: "FESTIVE20",
    discountPercent: 20,
    accentGradient: "from-amber-500 via-orange-600 to-rose-600",
    pillBg: "bg-amber-50 text-amber-800",
  },
  summer: {
    id: "summer",
    name: "Summer Mountain Escape",
    isFestive: true,
    badge: "☀️ Summer Escape • 15% OFF",
    bannerText: "Beat the Heat! Save 15% on Leh Ladakh, Darjeeling & Munnar hill-station getaways",
    promoCode: "SUMMER15",
    discountPercent: 15,
    accentGradient: "from-sky-500 via-teal-600 to-amber-500",
    pillBg: "bg-sky-50 text-sky-700",
  },
};

const SeasonalThemeContext = createContext();

export const SeasonalThemeProvider = ({ children }) => {
  const [themeId, setThemeId] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved && SEASONAL_THEMES[saved] ? saved : "default";
    } catch {
      return "default";
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, themeId);
    } catch {
      // ignore storage errors
    }
  }, [themeId]);

  const currentTheme = SEASONAL_THEMES[themeId] || SEASONAL_THEMES.default;

  return (
    <SeasonalThemeContext.Provider
      value={{
        themeId,
        setThemeId,
        currentTheme,
        isFestive: currentTheme.isFestive,
      }}
    >
      {children}
    </SeasonalThemeContext.Provider>
  );
};

export const useSeasonalTheme = () => useContext(SeasonalThemeContext);
