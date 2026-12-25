const BASE = "https://unsplash.com";
const PARAMS = "?auto=format&fit=crop&w=800&q=80";

const INDIAN_DESTINATIONS_MAP = {
  kaziranga: `${BASE}1549366021-9f761d450615${PARAMS}`,
  assam: `${BASE}1549366021-9f761d450615${PARAMS}`,
  coorg: `${BASE}1593693397690-362cb9666fc2${PARAMS}`,
  munnar: `${BASE}1602216056096-3b40cc0c9944${PARAMS}`,
  kerala: `${BASE}1602216056096-3b40cc0c9944${PARAMS}`,
  aurangabad: `${BASE}1524492412937-b28074a5d7da${PARAMS}`,
  maharashtra: `${BASE}1524492412937-b28074a5d7da${PARAMS}`,
  mumbai: `${BASE}1529253355930-ddbe423a2ac7${PARAMS}`,
  manali: `${BASE}1626621341517-bbf3d9990a23${PARAMS}`,
  himachal: `${BASE}1626621341517-bbf3d9990a23${PARAMS}`,
  ladakh: `${BASE}1581793745862-99fde7fa73d2${PARAMS}`,
  leh: `${BASE}1581793745862-99fde7fa73d2${PARAMS}`,
  goa: `${BASE}1512343879784-a960bf40e7f2${PARAMS}`,
  jaipur: `${BASE}1477587458883-47145ed94245${PARAMS}`,
  rajasthan: `${BASE}1477587458883-47145ed94245${PARAMS}`,
  udaipur: `${BASE}1599661046289-e31897846e41${PARAMS}`,
  rishikesh: `${BASE}1591017403286-fd8493524e1e${PARAMS}`,
  varanasi: `${BASE}1561361513-2d000a50f0dc${PARAMS}`,
  agra: `${BASE}1564507592333-c60657eea523${PARAMS}`,
  darjeeling: `${BASE}1544735716-392fe2489ffa${PARAMS}`,
  shimla: `${BASE}1597074866923-dc0589150358${PARAMS}`,
  andaman: `${BASE}1589308078059-be1415eab4c3${PARAMS}`,
  hampi: `${BASE}1600100397608-f010f423b971${PARAMS}`,
  amritsar: `${BASE}1514222134-b57cbb8ce073${PARAMS}`,
};

const FALLBACK_IMAGES = [
  `${BASE}1524492412937-b28074a5d7da${PARAMS}`,
  `${BASE}1602216056096-3b40cc0c9944${PARAMS}`,
  `${BASE}1477587458883-47145ed94245${PARAMS}`,
  `${BASE}1626621341517-bbf3d9990a23${PARAMS}`,
];

export const getTravelImage = (rawUrl, title = "") => {
  const cleanTitle = (title || "").toLowerCase();
  for (const [key, url] of Object.entries(INDIAN_DESTINATIONS_MAP)) {
    if (cleanTitle.includes(key)) return url;
  }

  if (
    rawUrl &&
    rawUrl.startsWith("https://unsplash.com") &&
    !rawUrl.includes("1502920917128")
  ) {
    return rawUrl;
  }

  const hash = cleanTitle.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return FALLBACK_IMAGES[hash % FALLBACK_IMAGES.length];
};
