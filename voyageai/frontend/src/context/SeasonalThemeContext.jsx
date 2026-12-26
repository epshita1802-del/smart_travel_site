import { createContext, useContext, useState, useEffect, useCallback } from "react";
import api from "../services/api";

export const THEMES = {
  default: {
    id: "default",
    category: "Default",
    name: "Default Editorial",
    isFestive: false,
    wish: "",
    subtitle: "",
    promoCode: "",
    discountPercent: 0,
    particles: [],
    sticker: "",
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
    isFestive: true,
    wish: "🪔 Shubh Deepavali! May your journeys shine bright with joy & prosperity.",
    subtitle: "Golden festive deals on Jaipur, Udaipur, Varanasi & Kerala retreats",
    promoCode: "DIWALI25",
    discountPercent: 25,
    particles: ["🪔", "✨", "✦", "🎇"],
    sticker: "🪔 ✨",
    colors: {
      bg: "#fff8eb",
      card: "#fffdf7",
      primary: "#d97706",
      primaryHover: "#b45309",
      secondary: "#78350f",
      border: "rgba(217, 119, 6, 0.28)",
      bannerBg: "linear-gradient(135deg, #78350f 0%, #b45309 50%, #f59e0b 100%)",
    },
  },
  holi: {
    id: "holi",
    category: "Indian Festival",
    name: "Holi — Festival of Colors",
    isFestive: true,
    wish: "🎨 Happy Holi! Celebrate vibrant colors across Mathura, Vrindavan & Jaipur.",
    subtitle: "Splash into spring with colorful savings on Rajasthan & North India tours",
    promoCode: "HOLI20",
    discountPercent: 20,
    particles: ["🟣", "🟡", "🩷", "🩵", "✨"],
    sticker: "🎨 🌈",
    colors: {
      bg: "#fdf4ff",
      card: "#ffffff",
      primary: "#db2777",
      primaryHover: "#be185d",
      secondary: "#6b21a8",
      border: "rgba(219, 39, 119, 0.25)",
      bannerBg: "linear-gradient(135deg, #6b21a8 0%, #db2777 55%, #f59e0b 100%)",
    },
  },
  raksha_bandhan: {
    id: "raksha_bandhan",
    category: "Indian Festival",
    name: "Raksha Bandhan",
    isFestive: true,
    wish: "🧵 Happy Raksha Bandhan! Gift your sibling an unforgettable Indian getaway.",
    subtitle: "Special sibling & family holiday vouchers across scenic hill stations",
    promoCode: "RAKHI15",
    discountPercent: 15,
    particles: ["🧵", "🎁", "🌸", "✨"],
    sticker: "🧵 🎁",
    colors: {
      bg: "#fff5f7",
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
    isFestive: true,
    wish: "🪔 Happy Bhai Dooj! Celebrating the cherished bond with special family deals.",
    subtitle: "Warm family getaway discounts on heritage & spiritual circuits",
    promoCode: "BHAIDOOJ15",
    discountPercent: 15,
    particles: ["🪔", "🌸", "✨"],
    sticker: "🪔 🌸",
    colors: {
      bg: "#fff7ed",
      card: "#ffffff",
      primary: "#ea580c",
      primaryHover: "#c2410c",
      secondary: "#7c2d12",
      border: "rgba(234, 88, 12, 0.24)",
      bannerBg: "linear-gradient(135deg, #7c2d12 0%, #ea580c 60%, #fb923c 100%)",
    },
  },
  lohri: {
    id: "lohri",
    category: "Indian Festival",
    name: "Lohri — Punjabi Harvest Bonfire",
    isFestive: true,
    wish: "🔥 Happy Lohri! Warm bonfire nights, dhol beats & winter mountain escapes.",
    subtitle: "Special Punjabi winter deals on Amritsar, Manali, Shimla & Dalhousie",
    promoCode: "LOHRI20",
    discountPercent: 20,
    particles: ["🔥", "🌾", "✨", "🥁"],
    sticker: "🔥 🌾",
    colors: {
      bg: "#fef6ee",
      card: "#fffdf9",
      primary: "#c2410c",
      primaryHover: "#9a3412",
      secondary: "#431407",
      border: "rgba(194, 65, 12, 0.26)",
      bannerBg: "linear-gradient(135deg, #431407 0%, #c2410c 55%, #f59e0b 100%)",
    },
  },
  ganesh_chaturthi: {
    id: "ganesh_chaturthi",
    category: "Indian Festival",
    name: "Ganesh Chaturthi",
    isFestive: true,
    wish: "🌺 Ganpati Bappa Morya! Auspicious beginnings for your next journey.",
    subtitle: "Festive offers on Maharashtra, Konkan coast & temple heritage tours",
    promoCode: "BAPPA18",
    discountPercent: 18,
    particles: ["🌺", "🪔", "✨"],
    sticker: "🌺 🪔",
    colors: {
      bg: "#fffbeb",
      card: "#ffffff",
      primary: "#dc2626",
      primaryHover: "#b91c1c",
      secondary: "#7f1d1d",
      border: "rgba(220, 38, 38, 0.24)",
      bannerBg: "linear-gradient(135deg, #7f1d1d 0%, #dc2626 55%, #f59e0b 100%)",
    },
  },
  navratri: {
    id: "navratri",
    category: "Indian Festival",
    name: "Navratri — Nine Nights of Dance",
    isFestive: true,
    wish: "💃 Shubh Navratri! Celebrate vibrant Garba nights & royal Gujarat heritage.",
    subtitle: "Festive travel discounts on Ahmedabad, Kutch, Udaipur & Mount Abu",
    promoCode: "NAVRATRI20",
    discountPercent: 20,
    particles: ["💃", "✨", "🪷", "🎊"],
    sticker: "🪷 ✨",
    colors: {
      bg: "#fdf2f8",
      card: "#ffffff",
      primary: "#c026d3",
      primaryHover: "#a21caf",
      secondary: "#701a75",
      border: "rgba(192, 38, 211, 0.24)",
      bannerBg: "linear-gradient(135deg, #701a75 0%, #c026d3 55%, #f97316 100%)",
    },
  },
  dussehra: {
    id: "dussehra",
    category: "Indian Festival",
    name: "Dussehra — Vijayadashami",
    isFestive: true,
    wish: "🏹 Happy Dussehra! Celebrate triumph & royal Mysore and Kullu festivities.",
    subtitle: "Special holiday packages for Mysore Palace, Kullu & Varanasi",
    promoCode: "VIJAYA18",
    discountPercent: 18,
    particles: ["🏹", "🌼", "✨"],
    sticker: "🌼 ✨",
    colors: {
      bg: "#fefce8",
      card: "#ffffff",
      primary: "#ca8a04",
      primaryHover: "#a16207",
      secondary: "#713f12",
      border: "rgba(202, 138, 4, 0.26)",
      bannerBg: "linear-gradient(135deg, #713f12 0%, #ca8a04 60%, #dc2626 100%)",
    },
  },
  karwa_chauth: {
    id: "karwa_chauth",
    category: "Indian Festival",
    name: "Karwa Chauth — Moonlit Romance",
    isFestive: true,
    wish: "🌙 Happy Karwa Chauth! Romantic moonlit getaways crafted for couples.",
    subtitle: "Exclusive Couple Offers on Udaipur Lakefront, Munnar & Goa resorts",
    promoCode: "MOON22",
    discountPercent: 22,
    particles: ["🌙", "✨", "🌹"],
    sticker: "🌙 🌹",
    colors: {
      bg: "#fff1f2",
      card: "#ffffff",
      primary: "#be123c",
      primaryHover: "#9f1239",
      secondary: "#4c0519",
      border: "rgba(190, 18, 60, 0.25)",
      bannerBg: "linear-gradient(135deg, #4c0519 0%, #be123c 60%, #f59e0b 100%)",
    },
  },
  makar_sankranti: {
    id: "makar_sankranti",
    category: "Indian Festival",
    name: "Makar Sankranti — Kite Festival",
    isFestive: true,
    wish: "🪁 Happy Makar Sankranti! Soar high with colorful skies & sunny escapes.",
    subtitle: "Sunshine winter discounts on Jaipur Kite Festival, Rann of Kutch & Goa",
    promoCode: "KITE15",
    discountPercent: 15,
    particles: ["🪁", "☀️", "✨"],
    sticker: "🪁 ☀️",
    colors: {
      bg: "#f0f9ff",
      card: "#ffffff",
      primary: "#0284c7",
      primaryHover: "#0369a1",
      secondary: "#0c4a6e",
      border: "rgba(2, 132, 199, 0.24)",
      bannerBg: "linear-gradient(135deg, #0c4a6e 0%, #0284c7 55%, #f59e0b 100%)",
    },
  },
  janmashtami: {
    id: "janmashtami",
    category: "Indian Festival",
    name: "Janmashtami",
    isFestive: true,
    wish: "🦚 Happy Janmashtami! Joyous celebrations across Mathura, Vrindavan & Dwarka.",
    subtitle: "Spiritual & cultural tour offers across Braj & Gujarat",
    promoCode: "KRISHNA18",
    discountPercent: 18,
    particles: ["🦚", "✨", "🪷"],
    sticker: "🦚 🪷",
    colors: {
      bg: "#eef2ff",
      card: "#ffffff",
      primary: "#4338ca",
      primaryHover: "#3730a3",
      secondary: "#1e1b4b",
      border: "rgba(67, 56, 202, 0.24)",
      bannerBg: "linear-gradient(135deg, #1e1b4b 0%, #4338ca 55%, #0d9488 100%)",
    },
  },
  eid: {
    id: "eid",
    category: "Indian Festival",
    name: "Eid Mubarak",
    isFestive: true,
    wish: "☪️ Eid Mubarak! Warm blessings, crescent nights & royal hospitality.",
    subtitle: "Festive savings on Kashmir, Hyderabad, Lucknow & Delhi heritage tours",
    promoCode: "EID20",
    discountPercent: 20,
    particles: ["☪️", "🏮", "✨", "🌙"],
    sticker: "🌙 🏮",
    colors: {
      bg: "#ecfdf5",
      card: "#ffffff",
      primary: "#047857",
      primaryHover: "#065f46",
      secondary: "#022c22",
      border: "rgba(4, 120, 87, 0.25)",
      bannerBg: "linear-gradient(135deg, #022c22 0%, #047857 55%, #d97706 100%)",
    },
  },
  baisakhi: {
    id: "baisakhi",
    category: "Indian Festival",
    name: "Baisakhi — Golden Harvest",
    isFestive: true,
    wish: "🌾 Happy Baisakhi! Golden mustard fields, bhangra energy & Amritsar blessings.",
    subtitle: "Celebrate Punjab's spring harvest with special Golden Temple & Himachal combos",
    promoCode: "BAISAKHI20",
    discountPercent: 20,
    particles: ["🌾", "🥁", "🌼", "✨"],
    sticker: "🌾 🥁",
    colors: {
      bg: "#fefce8",
      card: "#fffef5",
      primary: "#d97706",
      primaryHover: "#b45309",
      secondary: "#713f12",
      border: "rgba(217, 119, 6, 0.28)",
      bannerBg: "linear-gradient(135deg, #713f12 0%, #d97706 60%, #15803d 100%)",
    },
  },
  onam: {
    id: "onam",
    category: "Indian Festival",
    name: "Onam — Kerala Harvest",
    isFestive: true,
    wish: "🌺 Happy Onam! Pookalam blooms, snake boat races & emerald backwaters.",
    subtitle: "Exclusive Kerala houseboat, Munnar & Wayanad festive packages",
    promoCode: "ONAM22",
    discountPercent: 22,
    particles: ["🌺", "🌼", "🌴", "✨"],
    sticker: "🌺 🌴",
    colors: {
      bg: "#f7fee7",
      card: "#ffffff",
      primary: "#65a30d",
      primaryHover: "#4d7c0f",
      secondary: "#1a2e05",
      border: "rgba(101, 163, 13, 0.26)",
      bannerBg: "linear-gradient(135deg, #1a2e05 0%, #4d7c0f 55%, #eab308 100%)",
    },
  },
  pongal: {
    id: "pongal",
    category: "Indian Festival",
    name: "Pongal — Tamil Harvest",
    isFestive: true,
    wish: "☀️ Happy Pongal! Celebrating abundance across Tamil Nadu & Pondicherry.",
    subtitle: "Seasonal savings on Mahabalipuram, Ooty, Kodaikanal & Puducherry",
    promoCode: "PONGAL18",
    discountPercent: 18,
    particles: ["☀️", "🌾", "✨"],
    sticker: "☀️ 🌾",
    colors: {
      bg: "#fffbeb",
      card: "#ffffff",
      primary: "#ea580c",
      primaryHover: "#c2410c",
      secondary: "#7c2d12",
      border: "rgba(234, 88, 12, 0.24)",
      bannerBg: "linear-gradient(135deg, #7c2d12 0%, #ea580c 55%, #eab308 100%)",
    },
  },
  summer: {
    id: "summer",
    category: "Seasonal",
    name: "Summer Break Escape",
    isFestive: true,
    wish: "☀️ Summer Break Deals! Cool hill stations & breezy island getaways await.",
    subtitle: "Save 20% on Leh Ladakh, Manali, Darjeeling, Munnar & Andaman escapes",
    promoCode: "SUMMER20",
    discountPercent: 20,
    particles: ["☀️", "🌴", "🌊"],
    sticker: "☀️ 🌴",
    colors: {
      bg: "#f0fdfa",
      card: "#ffffff",
      primary: "#0d9488",
      primaryHover: "#0f766e",
      secondary: "#134e4a",
      border: "rgba(13, 148, 136, 0.24)",
      bannerBg: "linear-gradient(135deg, #134e4a 0%, #0d9488 55%, #f59e0b 100%)",
    },
  },
  winter: {
    id: "winter",
    category: "Seasonal",
    name: "Winter Snowfall Break",
    isFestive: true,
    wish: "❄️ Winter Wonderland! Chase fresh snowfall in Gulmarg, Manali & Auli.",
    subtitle: "Flat 22% OFF on Himalayan ski, snow-trek & cozy bonfire stays",
    promoCode: "WINTER22",
    discountPercent: 22,
    particles: ["❄️", "❅", "⛄"],
    sticker: "❄️ 🏔️",
    colors: {
      bg: "#f0f9ff",
      card: "#ffffff",
      primary: "#0369a1",
      primaryHover: "#075985",
      secondary: "#0c4a6e",
      border: "rgba(3, 105, 161, 0.24)",
      bannerBg: "linear-gradient(135deg, #0c4a6e 0%, #0284c7 60%, #38bdf8 100%)",
    },
  },
  spring: {
    id: "spring",
    category: "Seasonal",
    name: "Spring Blossom Season",
    isFestive: true,
    wish: "🌸 Spring Bloom! Tulip gardens in Kashmir & rhododendron trails in Sikkim.",
    subtitle: "Refreshing 15% OFF on valley blooms and nature retreats",
    promoCode: "SPRING15",
    discountPercent: 15,
    particles: ["🌸", "🌷", "🦋"],
    sticker: "🌸 🌷",
    colors: {
      bg: "#fdf2f8",
      card: "#ffffff",
      primary: "#ec4899",
      primaryHover: "#db2777",
      secondary: "#831843",
      border: "rgba(236, 72, 153, 0.22)",
      bannerBg: "linear-gradient(135deg, #831843 0%, #ec4899 55%, #10b981 100%)",
    },
  },
  monsoon: {
    id: "monsoon",
    category: "Seasonal",
    name: "Monsoon Mist & Waterfalls",
    isFestive: true,
    wish: "🌧️ Magical Monsoon! Misty Western Ghats, Coorg coffee estates & Meghalaya.",
    subtitle: "Save 20% on lush waterfall & tea-plantation monsoon escapes",
    promoCode: "MONSOON20",
    discountPercent: 20,
    particles: ["💧", "🌿", "☁️"],
    sticker: "🌧️ 🌿",
    colors: {
      bg: "#ecfdf5",
      card: "#ffffff",
      primary: "#059669",
      primaryHover: "#047857",
      secondary: "#064e3b",
      border: "rgba(5, 150, 105, 0.24)",
      bannerBg: "linear-gradient(135deg, #064e3b 0%, #059669 60%, #0284c7 100%)",
    },
  },
  autumn: {
    id: "autumn",
    category: "Seasonal",
    name: "Autumn Golden Trails",
    isFestive: true,
    wish: "🍂 Golden Autumn! Crisp Himalayan skies & Chinar trees in Kashmir.",
    subtitle: "Enjoy 18% OFF on post-monsoon treks & heritage city walks",
    promoCode: "AUTUMN18",
    discountPercent: 18,
    particles: ["🍂", "🍁", "✨"],
    sticker: "🍂 🍁",
    colors: {
      bg: "#fff7ed",
      card: "#ffffff",
      primary: "#d97706",
      primaryHover: "#b45309",
      secondary: "#78350f",
      border: "rgba(217, 119, 6, 0.25)",
      bannerBg: "linear-gradient(135deg, #78350f 0%, #d97706 60%, #dc2626 100%)",
    },
  },
  christmas: {
    id: "christmas",
    category: "Occasion",
    name: "Christmas Holiday Wonderland",
    isFestive: true,
    wish: "🎄 Merry Christmas! Cozy winter stays, festive markets & holiday cheer.",
    subtitle: "Unwrap 25% OFF on Manali, Shimla, Goa & Shillong Christmas specials",
    promoCode: "XMAS25",
    discountPercent: 25,
    particles: ["❄️", "🎄", "🎁", "⭐"],
    sticker: "🎄 🎁",
    colors: {
      bg: "#fef2f2",
      card: "#fffafa",
      primary: "#dc2626",
      primaryHover: "#b91c1c",
      secondary: "#14532d",
      border: "rgba(220, 38, 38, 0.26)",
      bannerBg: "linear-gradient(135deg, #7f1d1d 0%, #dc2626 50%, #15803d 100%)",
    },
  },
  new_year: {
    id: "new_year",
    category: "Occasion",
    name: "New Year Celebration",
    isFestive: true,
    wish: "🎆 Happy New Year! Ring in the new year with unforgettable adventures.",
    subtitle: "Countdown Sale: 25% OFF on Goa beach parties, Kasol & Jaipur",
    promoCode: "NEWYEAR25",
    discountPercent: 25,
    particles: ["🎆", "✨", "🥂", "🎊"],
    sticker: "🎆 🥂",
    colors: {
      bg: "#f5f3ff",
      card: "#ffffff",
      primary: "#7c3aed",
      primaryHover: "#6d28d9",
      secondary: "#1e1b4b",
      border: "rgba(124, 58, 237, 0.25)",
      bannerBg: "linear-gradient(135deg, #1e1b4b 0%, #6d28d9 55%, #f59e0b 100%)",
    },
  },
  valentines: {
    id: "valentines",
    category: "Occasion",
    name: "Valentine's Romantic Escape",
    isFestive: true,
    wish: "💖 Happy Valentine's Week! Curated romantic getaways for two.",
    subtitle: "Exclusive Couple Discounts on Udaipur, Alleppey Houseboats & Andaman",
    promoCode: "LOVE20",
    discountPercent: 20,
    particles: ["💖", "🌹", "✨"],
    sticker: "💖 🌹",
    colors: {
      bg: "#fff1f2",
      card: "#ffffff",
      primary: "#e11d48",
      primaryHover: "#be123c",
      secondary: "#881337",
      border: "rgba(225, 29, 72, 0.24)",
      bannerBg: "linear-gradient(135deg, #881337 0%, #e11d48 60%, #fb7185 100%)",
    },
  },
  halloween: {
    id: "halloween",
    category: "Occasion",
    name: "Halloween Mystery Trails",
    isFestive: true,
    wish: "🎃 Spooky Escapes! Explore haunted forts like Bhangarh & misty hill towns.",
    subtitle: "Thrilling 18% OFF on Rajasthan fort trails & midnight camping",
    promoCode: "SPOOKY18",
    discountPercent: 18,
    particles: ["🎃", "🦇", "✨"],
    sticker: "🎃 🦇",
    colors: {
      bg: "#fff7ed",
      card: "#ffffff",
      primary: "#ea580c",
      primaryHover: "#c2410c",
      secondary: "#1f2937",
      border: "rgba(234, 88, 12, 0.28)",
      bannerBg: "linear-gradient(135deg, #111827 0%, #7c2d12 55%, #ea580c 100%)",
    },
  },
  mothers_day: {
    id: "mothers_day",
    category: "Occasion",
    name: "Mother's Day Retreat",
    isFestive: true,
    wish: "💐 Happy Mother's Day! Treat Mom to a serene spa & nature vacation.",
    subtitle: "20% OFF on Kerala Ayurveda wellness & peaceful hill resorts",
    promoCode: "MOM20",
    discountPercent: 20,
    particles: ["💐", "🌸", "💖"],
    sticker: "💐 🌸",
    colors: {
      bg: "#fdf2f8",
      card: "#ffffff",
      primary: "#db2777",
      primaryHover: "#be185d",
      secondary: "#831843",
      border: "rgba(219, 39, 119, 0.22)",
      bannerBg: "linear-gradient(135deg, #831843 0%, #db2777 60%, #f472b6 100%)",
    },
  },
  fathers_day: {
    id: "fathers_day",
    category: "Occasion",
    name: "Father's Day Adventure",
    isFestive: true,
    wish: "🧭 Happy Father's Day! Plan an epic road trip or wildlife safari together.",
    subtitle: "18% OFF on Jim Corbett safaris, Ladakh drives & heritage tours",
    promoCode: "DAD18",
    discountPercent: 18,
    particles: ["🧭", "⛰️", "✨"],
    sticker: "🧭 ⛰️",
    colors: {
      bg: "#f0f9ff",
      card: "#ffffff",
      primary: "#0284c7",
      primaryHover: "#0369a1",
      secondary: "#0f172a",
      border: "rgba(2, 132, 199, 0.24)",
      bannerBg: "linear-gradient(135deg, #0f172a 0%, #0369a1 60%, #0d9488 100%)",
    },
  },
  childrens_day: {
    id: "childrens_day",
    category: "Occasion",
    name: "Children's Day Family Fun",
    isFestive: true,
    wish: "🎈 Happy Children's Day! Fun-filled family wildlife & adventure holidays.",
    subtitle: "Special Family Package Discounts across safari parks & beaches",
    promoCode: "KIDS20",
    discountPercent: 20,
    particles: ["🎈", "⭐", "🎨"],
    sticker: "🎈 ⭐",
    colors: {
      bg: "#fefce8",
      card: "#ffffff",
      primary: "#f59e0b",
      primaryHover: "#d97706",
      secondary: "#1e3a8a",
      border: "rgba(245, 158, 11, 0.28)",
      bannerBg: "linear-gradient(135deg, #1e3a8a 0%, #2563eb 55%, #f59e0b 100%)",
    },
  },
  world_tourism: {
    id: "world_tourism",
    category: "Occasion",
    name: "World Tourism Day",
    isFestive: true,
    wish: "🌍 Happy World Tourism Day! Explore Incredible India with exclusive deals.",
    subtitle: "Sitewide 25% Celebration Discount on top-rated Indian destinations",
    promoCode: "EXPLORE25",
    discountPercent: 25,
    particles: ["🌍", "✈️", "🧭", "✨"],
    sticker: "🌍 ✈️",
    colors: {
      bg: "#eefaf9",
      card: "#ffffff",
      primary: "#0f7674",
      primaryHover: "#0d5f5d",
      secondary: "#0d4041",
      border: "rgba(15, 118, 116, 0.26)",
      bannerBg: "linear-gradient(135deg, #0d4041 0%, #0f7674 55%, #fa4a17 100%)",
    },
  },
};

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

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, themeId);
    } catch {
      // ignore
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
