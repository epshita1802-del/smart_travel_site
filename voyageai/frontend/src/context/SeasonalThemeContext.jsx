import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { THEMES } from "../utils/themes";
import api from "../services/api";

const STORAGE_KEY = "voyageai_active_theme_v2";
const SeasonalThemeContext = createContext();

export const SeasonalThemeProvider = ({ children }) => {
  const [themeId, setThemeId] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved && THEMES[saved] ? saved : "default";
    } catch {
      return "default";
    }
  });
  const [activeOffers, setActiveOffers] = useState([]);

  const currentTheme = THEMES[themeId] || THEMES.default;

  // Apply CSS custom properties across entire website whenever theme changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, themeId);
    } catch {
      // ignore storage errors
    }
    const root = document.documentElement;
    const c = currentTheme.colors;
    root.style.setProperty("--theme-bg", c.bg);
    root.style.setProperty("--theme-card", c.card);
    root.style.setProperty("--theme-primary", c.primary);
    root.style.setProperty("--theme-primary-hover", c.primaryHover);
    root.style.setProperty("--theme-secondary", c.secondary);
    root.style.setProperty("--theme-border", c.border);
  }, [themeId, currentTheme]);

  const refreshOffers = useCallback(async () => {
    try {
      const { data } = await api.get("/offers/active");
      setActiveOffers(data?.data || []);
    } catch {
      setActiveOffers([]);
    }
  }, []);

  useEffect(() => {
    refreshOffers();
  }, [refreshOffers]);

  // Helper: find best active offer for a specific destination (or active theme fallback)
  const getDestinationOffer = useCallback(
    (destinationId) => {
      const now = new Date();
      const validDbOffer = activeOffers.find((o) => {
        const notExpired = new Date(o.expiryDate) >= now && new Date(o.startDate) <= now;
        if (!notExpired || !o.isActive) return false;
        const themeMatches = o.themeKey === "all" || o.themeKey === themeId;
        if (!themeMatches) return false;
        if (o.applyToAllDestinations) return true;
        return o.destinations?.some((d) => (d._id || d) === destinationId);
      });

      if (validDbOffer) {
        return {
          label: validDbOffer.promoLabel || validDbOffer.title,
          code: validDbOffer.promoCode,
          discountType: validDbOffer.discountType,
          discountValue: validDbOffer.discountValue,
          categoryDiscounts: validDbOffer.categoryDiscounts || { solo: 0, couple: 0, family: 0 },
          expiryDate: validDbOffer.expiryDate,
        };
      }

      if (currentTheme.isFestive) {
        return {
          label: `${currentTheme.name.split("—")[0].trim()} Special`,
          code: currentTheme.promoCode,
          discountType: "percentage",
          discountValue: currentTheme.discountPercent,
          categoryDiscounts: {
            solo: currentTheme.discountPercent,
            couple: currentTheme.discountPercent + 3,
            family: currentTheme.discountPercent + 5,
          },
          expiryDate: null,
        };
      }

      return null;
    },
    [activeOffers, currentTheme, themeId]
  );

  const hasAnyOffers = currentTheme.isFestive || activeOffers.length > 0;

  return (
    <SeasonalThemeContext.Provider
      value={{
        themeId,
        setThemeId,
        currentTheme,
        isFestive: hasAnyOffers,
        activeOffers,
        refreshOffers,
        getDestinationOffer,
      }}
    >
      {children}
    </SeasonalThemeContext.Provider>
  );
};

export const useSeasonalTheme = () => useContext(SeasonalThemeContext);
