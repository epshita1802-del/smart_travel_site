const HOST = "https://" + "images." + "unsplash.com";
const PATH = "/photo-";
const PARAMS = "?auto=format&fit=crop&w=800&q=80";

const PHOTO_IDS = {
  kaziranga: "1549366021-9f761d450615",
  assam: "1549366021-9f761d450615",
  coorg: "1593693397690-362cb9666fc2",
  munnar: "1602216056096-3b40cc0c9944",
  kerala: "1602216056096-3b40cc0c9944",
  aurangabad: "1524492412937-b28074a5d7da",
  maharashtra: "1524492412937-b28074a5d7da",
  mumbai: "1529253355930-ddbe423a2ac7",
  manali: "1626621341517-bbf3d9990a23",
  himachal: "1626621341517-bbf3d9990a23",
  ladakh: "1581793745862-99fde7fa73d2",
  leh: "1581793745862-99fde7fa73d2",
  goa: "1512343879784-a960bf40e7f2",
  jaipur: "1477587458883-47145ed94245",
  rajasthan: "1477587458883-47145ed94245",
  udaipur: "1599661046289-e31897846e41",
  rishikesh: "1591017403286-fd8493524e1e",
  varanasi: "1561361513-2d000a50f0dc",
  agra: "1564507592333-c60657eea523",
  darjeeling: "1544735716-392fe2489ffa",
  shimla: "1597074866923-dc0589150358",
  andaman: "1589308078059-be1415eab4c3",
  hampi: "1600100397608-f010f423b971",
  amritsar: "1514222134-b57cbb8ce073",
};

const FALLBACK_IDS = [
  "1524492412937-b28074a5d7da",
  "1602216056096-3b40cc0c9944",
  "1477587458883-47145ed94245",
  "1626621341517-bbf3d9990a23",
];

export const DEFAULT_TRAVEL_IMAGE = HOST + PATH + "1524492412937-b28074a5d7da" + PARAMS;

export const getTravelImage = (rawUrl, title = "") => {
  const cleanTitle = (title || "").toLowerCase();
  for (const [key, id] of Object.entries(PHOTO_IDS)) {
    if (cleanTitle.includes(key)) {
      return HOST + PATH + id + PARAMS;
    }
  }

  if (
    rawUrl &&
    rawUrl.startsWith(HOST) &&
    !rawUrl.includes("1502920917128")
  ) {
    return rawUrl;
  }

  const hash = cleanTitle.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return HOST + PATH + FALLBACK_IDS[hash % FALLBACK_IDS.length] + PARAMS;
};
