import { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";
import api from "../services/api";

// ================= MULTI-YEAR INDIAN FESTIVAL & SEASONAL CALENDAR =================
const LUNAR_FESTIVAL_DATES = {
  2025: {
    lohri: "2025-01-13",
    makar_sankranti: "2025-01-14",
    valentines: "2025-02-14",
    holi: "2025-03-14",
    eid: "2025-03-31",
    baisakhi: "2025-04-13",
    mothers_day: "2025-05-11",
    fathers_day: "2025-06-15",
    raksha_bandhan: "2025-08-09",
    janmashtami: "2025-08-16",
    ganesh_chaturthi: "2025-08-27",
    onam: "2025-09-05",
    navratri: "2025-09-22",
    world_tourism: "2025-09-27",
    dussehra: "2025-10-02",
    karwa_chauth: "2025-10-10",
    diwali: "2025-10-20",
    bhai_dooj: "2025-10-23",
    halloween: "2025-10-31",
    childrens_day: "2025-11-14",
    christmas: "2025-12-25",
    new_year: "2026-01-01",
  },
  2026: {
    lohri: "2026-01-13",
    makar_sankranti: "2026-01-14",
    valentines: "2026-02-14",
    holi: "2026-03-04",
    eid: "2026-03-20",
    baisakhi: "2026-04-14",
    mothers_day: "2026-05-10",
    fathers_day: "2026-06-21",
    onam: "2026-08-26",
    raksha_bandhan: "2026-08-28",
    janmashtami: "2026-09-04",
    ganesh_chaturthi: "2026-09-14",
    world_tourism: "2026-09-27",
    navratri: "2026-10-11",
    dussehra: "2026-10-20",
    karwa_chauth: "2026-10-29",
    halloween: "2026-10-31",
    diwali: "2026-11-08",
    bhai_dooj: "2026-11-11",
    childrens_day: "2026-11-14",
    christmas: "2026-12-25",
    new_year: "2027-01-01",
  },
  2027: {
    lohri: "2027-01-13",
    makar_sankranti: "2027-01-14",
    valentines: "2027-02-14",
    eid: "2027-03-10",
    holi: "2027-03-22",
    baisakhi: "2027-04-14",
    mothers_day: "2027-05-09",
    fathers_day: "2027-06-20",
    raksha_bandhan: "2027-08-17",
    janmashtami: "2027-08-25",
    ganesh_chaturthi: "2027-09-04",
    onam: "2027-09-12",
    world_tourism: "2027-09-27",
    navratri: "2027-09-30",
    dussehra: "2027-10-09",
    karwa_chauth: "2027-10-18",
    diwali: "2027-10-29",
    bhai_dooj: "2027-10-31",
    halloween: "2027-10-31",
    childrens_day: "2027-11-14",
    christmas: "2027-12-25",
    new_year: "2028-01-01",
  },
  2028: {
    lohri: "2028-01-13",
    makar_sankranti: "2028-01-14",
    valentines: "2028-02-14",
    eid: "2028-02-27",
    holi: "2028-03-11",
    baisakhi: "2028-04-13",
    mothers_day: "2028-05-14",
    fathers_day: "2028-06-18",
    raksha_bandhan: "2028-08-05",
    janmashtami: "2028-08-13",
    ganesh_chaturthi: "2028-08-23",
    onam: "2028-09-01",
    navratri: "2028-09-19",
    world_tourism: "2028-09-27",
    dussehra: "2028-09-28",
    karwa_chauth: "2028-10-06",
    diwali: "2028-10-17",
    bhai_dooj: "2028-10-19",
    halloween: "2028-10-31",
    childrens_day: "2028-11-14",
    christmas: "2028-12-25",
    new_year: "2029-01-01",
  },
};

const FESTIVAL_PRIORITY = {
  diwali: 100,
  holi: 95,
  christmas: 92,
  new_year: 90,
  navratri: 88,
  dussehra: 86,
  ganesh_chaturthi: 85,
  eid: 85,
  raksha_bandhan: 84,
  lohri: 82,
  baisakhi: 82,
  onam: 82,
  pongal: 80,
  karwa_chauth: 78,
  janmashtami: 78,
  makar_sankranti: 76,
  bhai_dooj: 75,
  valentines: 74,
  world_tourism: 72,
  mothers_day: 70,
  fathers_day: 70,
  childrens_day: 68,
  halloween: 65,
  summer: 60,
  winter: 60,
};

const addDays = (date, days) => {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + days);
  return d;
};

const buildAnnualSchedule = (year = new Date().getFullYear(), seasonOverrides = {}) => {
  const yearMap = LUNAR_FESTIVAL_DATES[year] || LUNAR_FESTIVAL_DATES[2026];
  const events = [];

  Object.entries(yearMap).forEach(([id, isoDate]) => {
    const festivalDay = new Date(`${isoDate}T00:00:00`);
    events.push({
      themeId: id,
      type: "Festival",
      eventDate: festivalDay,
      start: addDays(festivalDay, -7),
      end: addDays(festivalDay, 6),
      priority: FESTIVAL_PRIORITY[id] || 50,
    });
  });

  const pongalDay = new Date(`${year}-01-14T00:00:00`);
  events.push({
    themeId: "pongal",
    type: "Festival",
    eventDate: pongalDay,
    start: addDays(pongalDay, -7),
    end: addDays(pongalDay, 6),
    priority: FESTIVAL_PRIORITY.pongal,
  });

  events.sort((a, b) => a.eventDate - b.eventDate);

  for (let i = 0; i < events.length - 1; i += 1) {
    const curr = events[i];
    const next = events[i + 1];
    if (curr.end >= next.start) {
      const midTime = Math.floor((curr.eventDate.getTime() + next.eventDate.getTime()) / 2);
      const splitDate = new Date(midTime);
      splitDate.setHours(0, 0, 0, 0);
      curr.end = splitDate;
      next.start = addDays(splitDate, 1);
    }
  }

  const summerStart = new Date(`${seasonOverrides.summerStart || `${year}-06-01`}T00:00:00`);
  const summerEnd = new Date(`${seasonOverrides.summerEnd || `${year}-06-30`}T23:59:59`);
  const winterStart = new Date(`${seasonOverrides.winterStart || `${year}-12-01`}T00:00:00`);
  const winterEnd = new Date(`${seasonOverrides.winterEnd || `${year}-12-31`}T23:59:59`);

  events.push(
    { themeId: "summer", type: "Seasonal", eventDate: summerStart, start: summerStart, end: summerEnd, priority: 60 },
    { themeId: "winter", type: "Seasonal", eventDate: winterStart, start: winterStart, end: winterEnd, priority: 60 }
  );

  return events.sort((a, b) => a.start - b.start);
};

const resolveScheduledTheme = ({
  now = new Date(),
  mode = "auto",
  manualThemeId = "default",
  customSchedules = [],
  seasonOverrides = {},
}) => {
  const annual = buildAnnualSchedule(now.getFullYear(), seasonOverrides);

  if (mode === "manual") {
    return {
      activeThemeId: manualThemeId,
      source: "Manual Override",
      currentWindow: null,
      upcomingWindow: annual.find((w) => w.start > now) || null,
      allSchedules: annual,
    };
  }

  const activeCustom = customSchedules.find((s) => {
    if (!s.enabled) return false;
    const start = new Date(`${s.startDate}T${s.startTime || "00:00"}`);
    const end = new Date(`${s.endDate}T${s.endTime || "23:59"}`);
    return now >= start && now <= end;
  });

  if (activeCustom) {
    return {
      activeThemeId: activeCustom.themeId,
      source: `Custom Schedule (${activeCustom.occasion || "Admin"})`,
      currentWindow: {
        themeId: activeCustom.themeId,
        start: new Date(`${activeCustom.startDate}T${activeCustom.startTime || "00:00"}`),
        end: new Date(`${activeCustom.endDate}T${activeCustom.endTime || "23:59"}`),
        type: "Custom",
      },
      upcomingWindow: annual.find((w) => w.start > now) || null,
      allSchedules: annual,
    };
  }

  const matchingAnnual = annual
    .filter((w) => now >= w.start && now <= addDays(w.end, 1))
    .sort((a, b) => b.priority - a.priority);

  const activeWindow = matchingAnnual[0] || null;
  const upcomingWindow = annual.find((w) => w.start > now) || null;

  return {
    activeThemeId: activeWindow ? activeWindow.themeId : "default",
    source: activeWindow ? `Auto (${activeWindow.type} Calendar)` : "Default (No Active Festival)",
    currentWindow: activeWindow,
    upcomingWindow,
    allSchedules: annual,
  };
};

// ================= 28 DISTINCT FESTIVAL, SEASONAL & OCCASION THEMES =================
export const THEMES = {
  default: {
    id: "default",
    category: "Default",
    name: "Default Editorial",
    badgeLabel: "",
    isFestive: false,
    wish: "",
    subtitle: "",
    promoCode: "",
    discountPercent: 0,
    colors: {
      bg: "#fdfbf6",
      card: "#ffffff",
      primary: "#fa4a17",
      primaryHover: "#eb320d",
      secondary: "#0d4c4d",
      border: "rgba(10, 31, 30, 0.10)",
      bannerBg: "linear-gradient(135deg, #0d4041 0%, #0f7674 100%)",
    },
  },
  diwali: {
    id: "diwali",
    category: "Indian Festival",
    name: "Diwali — Festival of Lights",
    badgeLabel: "Diwali Special",
    isFestive: true,
    wish: "Shubh Deepavali! May your journeys shine bright with joy & prosperity.",
    subtitle: "Golden festive deals on Jaipur, Udaipur, Varanasi & Kerala retreats",
    promoCode: "DIWALI25",
    discountPercent: 25,
    colors: {
      bg: "#fff9ed",
      card: "#fffdf8",
      primary: "#d97706",
      primaryHover: "#b45309",
      secondary: "#78350f",
      border: "rgba(217, 119, 6, 0.26)",
      bannerBg: "linear-gradient(135deg, #78350f 0%, #b45309 55%, #f59e0b 100%)",
    },
  },
  holi: {
    id: "holi",
    category: "Indian Festival",
    name: "Holi — Festival of Colors",
    badgeLabel: "Holi Splash",
    isFestive: true,
    wish: "Happy Holi! Celebrate vibrant colors across Mathura, Vrindavan & Jaipur.",
    subtitle: "Splash into spring with colorful savings on Rajasthan & North India tours",
    promoCode: "HOLI20",
    discountPercent: 20,
    colors: {
      bg: "#fdf6ff",
      card: "#ffffff",
      primary: "#db2777",
      primaryHover: "#be185d",
      secondary: "#6b21a8",
      border: "rgba(219, 39, 119, 0.22)",
      bannerBg: "linear-gradient(135deg, #6b21a8 0%, #db2777 55%, #f59e0b 100%)",
    },
  },
  raksha_bandhan: {
    id: "raksha_bandhan",
    category: "Indian Festival",
    name: "Raksha Bandhan",
    badgeLabel: "Rakhi Offer",
    isFestive: true,
    wish: "Happy Raksha Bandhan! Gift your sibling an unforgettable Indian getaway.",
    subtitle: "Special sibling & family holiday vouchers across scenic hill stations",
    promoCode: "RAKHI15",
    discountPercent: 15,
    colors: {
      bg: "#fff6f8",
      card: "#ffffff",
      primary: "#e11d48",
      primaryHover: "#be123c",
      secondary: "#881337",
      border: "rgba(225, 29, 72, 0.22)",
      bannerBg: "linear-gradient(135deg, #881337 0%, #e11d48 60%, #fb7185 100%)",
    },
  },
  bhai_dooj: {
    id: "bhai_dooj",
    category: "Indian Festival",
    name: "Bhai Dooj",
    badgeLabel: "Festive Deal",
    isFestive: true,
    wish: "Happy Bhai Dooj! Celebrating the cherished bond with special family deals.",
    subtitle: "Warm family getaway discounts on heritage & spiritual circuits",
    promoCode: "BHAIDOOJ15",
    discountPercent: 15,
    colors: {
      bg: "#fff8f1",
      card: "#ffffff",
      primary: "#ea580c",
      primaryHover: "#c2410c",
      secondary: "#7c2d12",
      border: "rgba(234, 88, 12, 0.22)",
      bannerBg: "linear-gradient(135deg, #7c2d12 0%, #ea580c 60%, #fb923c 100%)",
    },
  },
  lohri: {
    id: "lohri",
    category: "Indian Festival",
    name: "Lohri — Punjabi Harvest Bonfire",
    badgeLabel: "Lohri Bonfire",
    isFestive: true,
    wish: "Happy Lohri! Warm bonfire nights, dhol beats & winter mountain escapes.",
    subtitle: "Special Punjabi winter deals on Amritsar, Manali, Shimla & Dalhousie",
    promoCode: "LOHRI20",
    discountPercent: 20,
    colors: {
      bg: "#fef7f0",
      card: "#fffdf9",
      primary: "#c2410c",
      primaryHover: "#9a3412",
      secondary: "#431407",
      border: "rgba(194, 65, 12, 0.24)",
      bannerBg: "linear-gradient(135deg, #431407 0%, #c2410c 55%, #f59e0b 100%)",
    },
  },
  ganesh_chaturthi: {
    id: "ganesh_chaturthi",
    category: "Indian Festival",
    name: "Ganesh Chaturthi",
    badgeLabel: "Festive Offer",
    isFestive: true,
    wish: "Ganpati Bappa Morya! Auspicious beginnings for your next journey.",
    subtitle: "Festive offers on Maharashtra, Konkan coast & temple heritage tours",
    promoCode: "BAPPA18",
    discountPercent: 18,
    colors: {
      bg: "#fffbeb",
      card: "#ffffff",
      primary: "#dc2626",
      primaryHover: "#b91c1c",
      secondary: "#7f1d1d",
      border: "rgba(220, 38, 38, 0.22)",
      bannerBg: "linear-gradient(135deg, #7f1d1d 0%, #dc2626 55%, #f59e0b 100%)",
    },
  },
  navratri: {
    id: "navratri",
    category: "Indian Festival",
    name: "Navratri — Nine Nights of Dance",
    badgeLabel: "Navratri Deal",
    isFestive: true,
    wish: "Shubh Navratri! Celebrate vibrant Garba nights & royal Gujarat heritage.",
    subtitle: "Festive travel discounts on Ahmedabad, Kutch, Udaipur & Mount Abu",
    promoCode: "NAVRATRI20",
    discountPercent: 20,
    colors: {
      bg: "#fdf4ff",
      card: "#ffffff",
      primary: "#c026d3",
      primaryHover: "#a21caf",
      secondary: "#701a75",
      border: "rgba(192, 38, 211, 0.22)",
      bannerBg: "linear-gradient(135deg, #701a75 0%, #c026d3 55%, #f97316 100%)",
    },
  },
  dussehra: {
    id: "dussehra",
    category: "Indian Festival",
    name: "Dussehra — Vijayadashami",
    badgeLabel: "Dussehra Special",
    isFestive: true,
    wish: "Happy Dussehra! Celebrate triumph & royal Mysore and Kullu festivities.",
    subtitle: "Special holiday packages for Mysore Palace, Kullu & Varanasi",
    promoCode: "VIJAYA18",
    discountPercent: 18,
    colors: {
      bg: "#fefce8",
      card: "#ffffff",
      primary: "#ca8a04",
      primaryHover: "#a16207",
      secondary: "#713f12",
      border: "rgba(202, 138, 4, 0.24)",
      bannerBg: "linear-gradient(135deg, #713f12 0%, #ca8a04 60%, #dc2626 100%)",
    },
  },
  karwa_chauth: {
    id: "karwa_chauth",
    category: "Indian Festival",
    name: "Karwa Chauth — Moonlit Romance",
    badgeLabel: "Couple Special",
    isFestive: true,
    wish: "Happy Karwa Chauth! Romantic moonlit getaways crafted for couples.",
    subtitle: "Exclusive Couple Offers on Udaipur Lakefront, Munnar & Goa resorts",
    promoCode: "MOON22",
    discountPercent: 22,
    colors: {
      bg: "#fff3f5",
      card: "#ffffff",
      primary: "#be123c",
      primaryHover: "#9f1239",
      secondary: "#4c0519",
      border: "rgba(190, 18, 60, 0.22)",
      bannerBg: "linear-gradient(135deg, #4c0519 0%, #be123c 60%, #f59e0b 100%)",
    },
  },
  makar_sankranti: {
    id: "makar_sankranti",
    category: "Indian Festival",
    name: "Makar Sankranti — Kite Festival",
    badgeLabel: "Sankranti Deal",
    isFestive: true,
    wish: "Happy Makar Sankranti! Soar high with colorful skies & sunny escapes.",
    subtitle: "Sunshine winter discounts on Jaipur Kite Festival, Rann of Kutch & Goa",
    promoCode: "KITE15",
    discountPercent: 15,
    colors: {
      bg: "#f2faff",
      card: "#ffffff",
      primary: "#0284c7",
      primaryHover: "#0369a1",
      secondary: "#0c4a6e",
      border: "rgba(2, 132, 199, 0.22)",
      bannerBg: "linear-gradient(135deg, #0c4a6e 0%, #0284c7 55%, #f59e0b 100%)",
    },
  },
  janmashtami: {
    id: "janmashtami",
    category: "Indian Festival",
    name: "Janmashtami",
    badgeLabel: "Festive Offer",
    isFestive: true,
    wish: "Happy Janmashtami! Joyous celebrations across Mathura, Vrindavan & Dwarka.",
    subtitle: "Spiritual & cultural tour offers across Braj & Gujarat",
    promoCode: "KRISHNA18",
    discountPercent: 18,
    colors: {
      bg: "#f1f4ff",
      card: "#ffffff",
      primary: "#4338ca",
      primaryHover: "#3730a3",
      secondary: "#1e1b4b",
      border: "rgba(67, 56, 202, 0.22)",
      bannerBg: "linear-gradient(135deg, #1e1b4b 0%, #4338ca 55%, #0d9488 100%)",
    },
  },
  eid: {
    id: "eid",
    category: "Indian Festival",
    name: "Eid Mubarak",
    badgeLabel: "Eid Special",
    isFestive: true,
    wish: "Eid Mubarak! Warm blessings, crescent nights & royal hospitality.",
    subtitle: "Festive savings on Kashmir, Hyderabad, Lucknow & Delhi heritage tours",
    promoCode: "EID20",
    discountPercent: 20,
    colors: {
      bg: "#effdf7",
      card: "#ffffff",
      primary: "#047857",
      primaryHover: "#065f46",
      secondary: "#022c22",
      border: "rgba(4, 120, 87, 0.22)",
      bannerBg: "linear-gradient(135deg, #022c22 0%, #047857 55%, #d97706 100%)",
    },
  },
  baisakhi: {
    id: "baisakhi",
    category: "Indian Festival",
    name: "Baisakhi — Golden Harvest",
    badgeLabel: "Baisakhi Offer",
    isFestive: true,
    wish: "Happy Baisakhi! Golden mustard fields, bhangra energy & Amritsar blessings.",
    subtitle: "Celebrate Punjab's spring harvest with special Golden Temple & Himachal combos",
    promoCode: "BAISAKHI20",
    discountPercent: 20,
    colors: {
      bg: "#fefce8",
      card: "#fffef6",
      primary: "#d97706",
      primaryHover: "#b45309",
      secondary: "#713f12",
      border: "rgba(217, 119, 6, 0.25)",
      bannerBg: "linear-gradient(135deg, #713f12 0%, #d97706 60%, #15803d 100%)",
    },
  },
  onam: {
    id: "onam",
    category: "Indian Festival",
    name: "Onam — Kerala Harvest",
    badgeLabel: "Onam Special",
    isFestive: true,
    wish: "Happy Onam! Pookalam blooms, snake boat races & emerald backwaters.",
    subtitle: "Exclusive Kerala houseboat, Munnar & Wayanad festive packages",
    promoCode: "ONAM22",
    discountPercent: 22,
    colors: {
      bg: "#f7fee7",
      card: "#ffffff",
      primary: "#65a30d",
      primaryHover: "#4d7c0f",
      secondary: "#1a2e05",
      border: "rgba(101, 163, 13, 0.24)",
      bannerBg: "linear-gradient(135deg, #1a2e05 0%, #4d7c0f 55%, #eab308 100%)",
    },
  },
  pongal: {
    id: "pongal",
    category: "Indian Festival",
    name: "Pongal — Tamil Harvest",
    badgeLabel: "Pongal Offer",
    isFestive: true,
    wish: "Happy Pongal! Celebrating abundance across Tamil Nadu & Pondicherry.",
    subtitle: "Seasonal savings on Mahabalipuram, Ooty, Kodaikanal & Puducherry",
    promoCode: "PONGAL18",
    discountPercent: 18,
    colors: {
      bg: "#fffbeb",
      card: "#ffffff",
      primary: "#ea580c",
      primaryHover: "#c2410c",
      secondary: "#7c2d12",
      border: "rgba(234, 88, 12, 0.22)",
      bannerBg: "linear-gradient(135deg, #7c2d12 0%, #ea580c 55%, #eab308 100%)",
    },
  },
  summer: {
    id: "summer",
    category: "Seasonal",
    name: "Summer Break Escape",
    badgeLabel: "Summer Special",
    isFestive: true,
    wish: "Summer Break Deals! Cool hill stations & breezy island getaways await.",
    subtitle: "Save 20% on Leh Ladakh, Manali, Darjeeling, Munnar & Andaman escapes",
    promoCode: "SUMMER20",
    discountPercent: 20,
    colors: {
      bg: "#f2fbfa",
      card: "#ffffff",
      primary: "#0d9488",
      primaryHover: "#0f766e",
      secondary: "#134e4a",
      border: "rgba(13, 148, 136, 0.22)",
      bannerBg: "linear-gradient(135deg, #134e4a 0%, #0d9488 55%, #f59e0b 100%)",
    },
  },
  winter: {
    id: "winter",
    category: "Seasonal",
    name: "Winter Snowfall Break",
    badgeLabel: "Winter Deal",
    isFestive: true,
    wish: "Winter Wonderland! Chase fresh snowfall in Gulmarg, Manali & Auli.",
    subtitle: "Flat 22% OFF on Himalayan ski, snow-trek & cozy bonfire stays",
    promoCode: "WINTER22",
    discountPercent: 22,
    colors: {
      bg: "#f2f9ff",
      card: "#ffffff",
      primary: "#0369a1",
      primaryHover: "#075985",
      secondary: "#0c4a6e",
      border: "rgba(3, 105, 161, 0.22)",
      bannerBg: "linear-gradient(135deg, #0c4a6e 0%, #0284c7 60%, #38bdf8 100%)",
    },
  },
  spring: {
    id: "spring",
    category: "Seasonal",
    name: "Spring Blossom Season",
    badgeLabel: "Spring Offer",
    isFestive: true,
    wish: "Spring Bloom! Tulip gardens in Kashmir & rhododendron trails in Sikkim.",
    subtitle: "Refreshing 15% OFF on valley blooms and nature retreats",
    promoCode: "SPRING15",
    discountPercent: 15,
    colors: {
      bg: "#fdf5f9",
      card: "#ffffff",
      primary: "#ec4899",
      primaryHover: "#db2777",
      secondary: "#831843",
      border: "rgba(236, 72, 153, 0.20)",
      bannerBg: "linear-gradient(135deg, #831843 0%, #ec4899 55%, #10b981 100%)",
    },
  },
  monsoon: {
    id: "monsoon",
    category: "Seasonal",
    name: "Monsoon Mist & Waterfalls",
    badgeLabel: "Monsoon Deal",
    isFestive: true,
    wish: "Magical Monsoon! Misty Western Ghats, Coorg coffee estates & Meghalaya.",
    subtitle: "Save 20% on lush waterfall & tea-plantation monsoon escapes",
    promoCode: "MONSOON20",
    discountPercent: 20,
    colors: {
      bg: "#effdf6",
      card: "#ffffff",
      primary: "#059669",
      primaryHover: "#047857",
      secondary: "#064e3b",
      border: "rgba(5, 150, 105, 0.22)",
      bannerBg: "linear-gradient(135deg, #064e3b 0%, #059669 60%, #0284c7 100%)",
    },
  },
  autumn: {
    id: "autumn",
    category: "Seasonal",
    name: "Autumn Golden Trails",
    badgeLabel: "Autumn Special",
    isFestive: true,
    wish: "Golden Autumn! Crisp Himalayan skies & Chinar trees in Kashmir.",
    subtitle: "Enjoy 18% OFF on post-monsoon treks & heritage city walks",
    promoCode: "AUTUMN18",
    discountPercent: 18,
    colors: {
      bg: "#fff8f0",
      card: "#ffffff",
      primary: "#d97706",
      primaryHover: "#b45309",
      secondary: "#78350f",
      border: "rgba(217, 119, 6, 0.22)",
      bannerBg: "linear-gradient(135deg, #78350f 0%, #d97706 60%, #dc2626 100%)",
    },
  },
  christmas: {
    id: "christmas",
    category: "Occasion",
    name: "Christmas Holiday Wonderland",
    badgeLabel: "Christmas Deal",
    isFestive: true,
    wish: "Merry Christmas! Cozy winter stays, festive markets & holiday cheer.",
    subtitle: "Unwrap 25% OFF on Manali, Shimla, Goa & Shillong Christmas specials",
    promoCode: "XMAS25",
    discountPercent: 25,
    colors: {
      bg: "#fef5f5",
      card: "#fffcfc",
      primary: "#dc2626",
      primaryHover: "#b91c1c",
      secondary: "#14532d",
      border: "rgba(220, 38, 38, 0.24)",
      bannerBg: "linear-gradient(135deg, #7f1d1d 0%, #dc2626 50%, #15803d 100%)",
    },
  },
  new_year: {
    id: "new_year",
    category: "Occasion",
    name: "New Year Celebration",
    badgeLabel: "New Year Sale",
    isFestive: true,
    wish: "Happy New Year! Ring in the new year with unforgettable adventures.",
    subtitle: "Countdown Sale: 25% OFF on Goa beach parties, Kasol & Jaipur",
    promoCode: "NEWYEAR25",
    discountPercent: 25,
    colors: {
      bg: "#f7f5ff",
      card: "#ffffff",
      primary: "#7c3aed",
      primaryHover: "#6d28d9",
      secondary: "#1e1b4b",
      border: "rgba(124, 58, 237, 0.22)",
      bannerBg: "linear-gradient(135deg, #1e1b4b 0%, #6d28d9 55%, #f59e0b 100%)",
    },
  },
  valentines: {
    id: "valentines",
    category: "Occasion",
    name: "Valentine's Romantic Escape",
    badgeLabel: "Couple Offer",
    isFestive: true,
    wish: "Happy Valentine's Week! Curated romantic getaways for two.",
    subtitle: "Exclusive Couple Discounts on Udaipur, Alleppey Houseboats & Andaman",
    promoCode: "LOVE20",
    discountPercent: 20,
    colors: {
      bg: "#fff3f5",
      card: "#ffffff",
      primary: "#e11d48",
      primaryHover: "#be123c",
      secondary: "#881337",
      border: "rgba(225, 29, 72, 0.22)",
      bannerBg: "linear-gradient(135deg, #881337 0%, #e11d48 60%, #fb7185 100%)",
    },
  },
  halloween: {
    id: "halloween",
    category: "Occasion",
    name: "Halloween Mystery Trails",
    badgeLabel: "Spooky Deal",
    isFestive: true,
    wish: "Spooky Escapes! Explore haunted forts like Bhangarh & misty hill towns.",
    subtitle: "Thrilling 18% OFF on Rajasthan fort trails & midnight camping",
    promoCode: "SPOOKY18",
    discountPercent: 18,
    colors: {
      bg: "#fff8f1",
      card: "#ffffff",
      primary: "#ea580c",
      primaryHover: "#c2410c",
      secondary: "#1f2937",
      border: "rgba(234, 88, 12, 0.24)",
      bannerBg: "linear-gradient(135deg, #111827 0%, #7c2d12 55%, #ea580c 100%)",
    },
  },
  mothers_day: {
    id: "mothers_day",
    category: "Occasion",
    name: "Mother's Day Retreat",
    badgeLabel: "Family Special",
    isFestive: true,
    wish: "Happy Mother's Day! Treat Mom to a serene spa & nature vacation.",
    subtitle: "20% OFF on Kerala Ayurveda wellness & peaceful hill resorts",
    promoCode: "MOM20",
    discountPercent: 20,
    colors: {
      bg: "#fdf5f9",
      card: "#ffffff",
      primary: "#db2777",
      primaryHover: "#be185d",
      secondary: "#831843",
      border: "rgba(219, 39, 119, 0.20)",
      bannerBg: "linear-gradient(135deg, #831843 0%, #db2777 60%, #f472b6 100%)",
    },
  },
  fathers_day: {
    id: "fathers_day",
    category: "Occasion",
    name: "Father's Day Adventure",
    badgeLabel: "Family Special",
    isFestive: true,
    wish: "Happy Father's Day! Plan an epic road trip or wildlife safari together.",
    subtitle: "18% OFF on Jim Corbett safaris, Ladakh drives & heritage tours",
    promoCode: "DAD18",
    discountPercent: 18,
    colors: {
      bg: "#f2faff",
      card: "#ffffff",
      primary: "#0284c7",
      primaryHover: "#0369a1",
      secondary: "#0f172a",
      border: "rgba(2, 132, 199, 0.22)",
      bannerBg: "linear-gradient(135deg, #0f172a 0%, #0369a1 60%, #0d9488 100%)",
    },
  },
  childrens_day: {
    id: "childrens_day",
    category: "Occasion",
    name: "Children's Day Family Fun",
    badgeLabel: "Family Offer",
    isFestive: true,
    wish: "Happy Children's Day! Fun-filled family wildlife & adventure holidays.",
    subtitle: "Special Family Package Discounts across safari parks & beaches",
    promoCode: "KIDS20",
    discountPercent: 20,
    colors: {
      bg: "#fefce8",
      card: "#ffffff",
      primary: "#f59e0b",
      primaryHover: "#d97706",
      secondary: "#1e3a8a",
      border: "rgba(245, 158, 11, 0.25)",
      bannerBg: "linear-gradient(135deg, #1e3a8a 0%, #2563eb 55%, #f59e0b 100%)",
    },
  },
  world_tourism: {
    id: "world_tourism",
    category: "Occasion",
    name: "World Tourism Day",
    badgeLabel: "Tourism Special",
    isFestive: true,
    wish: "Happy World Tourism Day! Explore Incredible India with exclusive deals.",
    subtitle: "Sitewide 25% Celebration Discount on top-rated Indian destinations",
    promoCode: "EXPLORE25",
    discountPercent: 25,
    colors: {
      bg: "#f0faf9",
      card: "#ffffff",
      primary: "#0f7674",
      primaryHover: "#0d5f5d",
      secondary: "#0d4041",
      border: "rgba(15, 118, 116, 0.24)",
      bannerBg: "linear-gradient(135deg, #0d4041 0%, #0f7674 55%, #fa4a17 100%)",
    },
  },
};

export const SEASONAL_THEMES = THEMES;

const SCHEDULER_KEY = "voyageai_scheduler_state_v1";
const SeasonalThemeContext = createContext();

export const SeasonalThemeProvider = ({ children }) => {
  const [schedulerState, setSchedulerState] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(SCHEDULER_KEY) || "null");
      return {
        mode: saved?.mode || "auto",
        manualThemeId: saved?.manualThemeId || "default",
        customSchedules: saved?.customSchedules || [],
        seasonOverrides: saved?.seasonOverrides || {},
      };
    } catch {
      return { mode: "auto", manualThemeId: "default", customSchedules: [], seasonOverrides: {} };
    }
  });

  const [previewThemeId, setPreviewThemeId] = useState(null);
  const [activeOffers, setActiveOffers] = useState([]);

  // Sync global theme & scheduler settings from MongoDB on load
  useEffect(() => {
    const syncFromServer = async () => {
      try {
        const { data } = await api.get("/offers/theme-settings");
        if (data?.data) {
          const serverState = {
            mode: data.data.mode || "auto",
            manualThemeId: data.data.manualThemeId || "default",
            customSchedules: data.data.customSchedules || [],
            seasonOverrides: data.data.seasonOverrides || {},
          };
          setSchedulerState(serverState);
          localStorage.setItem(SCHEDULER_KEY, JSON.stringify(serverState));
        }
      } catch {
        // Fallback smoothly to cached localStorage state if offline
      }
    };
    syncFromServer();
  }, []);

  const persistSchedulerState = async (nextState) => {
    setSchedulerState(nextState);
    try {
      localStorage.setItem(SCHEDULER_KEY, JSON.stringify(nextState));
    } catch {
      // ignore
    }
    try {
      await api.put("/offers/theme-settings", nextState);
    } catch {
      // Demo admin or non-admin preview stays local without crashing
    }
  };

  const scheduleInfo = useMemo(
    () =>
      resolveScheduledTheme({
        now: new Date(),
        mode: schedulerState.mode,
        manualThemeId: schedulerState.manualThemeId,
        customSchedules: schedulerState.customSchedules,
        seasonOverrides: schedulerState.seasonOverrides,
      }),
    [schedulerState]
  );

  const effectiveThemeId = previewThemeId || scheduleInfo.activeThemeId || "default";
  const currentTheme = THEMES[effectiveThemeId] || THEMES.default;

  useEffect(() => {
    const root = document.documentElement;
    const c = currentTheme.colors;
    root.style.setProperty("--theme-bg", c.bg);
    root.style.setProperty("--theme-card", c.card);
    root.style.setProperty("--theme-primary", c.primary);
    root.style.setProperty("--theme-primary-hover", c.primaryHover);
    root.style.setProperty("--theme-secondary", c.secondary);
    root.style.setProperty("--theme-border", c.border);
  }, [currentTheme]);

  const setThemeId = (id) => {
    setPreviewThemeId(null);
    persistSchedulerState({ ...schedulerState, mode: "manual", manualThemeId: id });
  };

  const setActivationMode = (mode) => {
    setPreviewThemeId(null);
    persistSchedulerState({ ...schedulerState, mode });
  };

  const addCustomSchedule = (entry) => {
    const nextCustom = [
      { _id: String(Date.now()), enabled: true, ...entry },
      ...(schedulerState.customSchedules || []),
    ];
    persistSchedulerState({ ...schedulerState, mode: "auto", customSchedules: nextCustom });
  };

  const deleteCustomSchedule = (id) => {
    const nextCustom = (schedulerState.customSchedules || []).filter(
      (s) => (s._id || s.id) !== id
    );
    persistSchedulerState({ ...schedulerState, customSchedules: nextCustom });
  };

  const updateSeasonOverrides = (overrides) => {
    persistSchedulerState({
      ...schedulerState,
      seasonOverrides: { ...schedulerState.seasonOverrides, ...overrides },
    });
  };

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

  const getDestinationOffer = useCallback(
    (destinationId) => {
      const now = new Date();
      const validDbOffer = activeOffers.find((o) => {
        const notExpired = new Date(o.expiryDate) >= now && new Date(o.startDate) <= now;
        if (!notExpired || !o.isActive) return false;
        const themeMatches = o.themeKey === "all" || o.themeKey === effectiveThemeId;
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
          label: currentTheme.badgeLabel || "Festival Offer",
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
    [activeOffers, currentTheme, effectiveThemeId]
  );

  const hasAnyOffers = currentTheme.isFestive || activeOffers.length > 0;

  return (
    <SeasonalThemeContext.Provider
      value={{
        themeId: effectiveThemeId,
        setThemeId,
        currentTheme,
        isFestive: hasAnyOffers,
        activeOffers,
        refreshOffers,
        getDestinationOffer,
        schedulerState,
        scheduleInfo,
        setActivationMode,
        addCustomSchedule,
        deleteCustomSchedule,
        updateSeasonOverrides,
        previewThemeId,
        setPreviewThemeId,
      }}
    >
      {children}
    </SeasonalThemeContext.Provider>
  );
};

export const useSeasonalTheme = () => useContext(SeasonalThemeContext);
