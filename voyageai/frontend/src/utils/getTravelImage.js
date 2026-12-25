const INDIAN_DESTINATIONS_MAP = {
  kaziranga: "https://unsplash.com",
  assam: "https://unsplash.com",
  munnar: "https://unsplash.com",
  kerala: "https://unsplash.com",
  aurangabad: "https://unsplash.com",
  maharashtra: "https://unsplash.com",
  mumbai: "https://unsplash.com",
  manali: "https://unsplash.com",
  himachal: "https://unsplash.com",
  ladakh: "https://unsplash.com",
  leh: "https://unsplash.com",
  goa: "https://unsplash.com",
  jaipur: "https://unsplash.com",
  rajasthan: "https://unsplash.com",
  udaipur: "https://unsplash.com",
  rishikesh: "https://unsplash.com",
  varanasi: "https://unsplash.com",
  agra: "https://unsplash.com",
  darjeeling: "https://unsplash.com",
  shimla: "https://unsplash.com",
  coorg: "https://unsplash.com",
  andaman: "https://unsplash.com",
  hampi: "https://unsplash.com",
  amritsar: "https://unsplash.com",
};

const FALLBACK_IMAGES = [
  "https://unsplash.com",
  "https://unsplash.com",
  "https://unsplash.com",
  "https://unsplash.com",
];

export const getTravelImage = (rawUrl, title = "") => {
  const cleanTitle = (title || "").toLowerCase();
  for (const [key, url] of Object.entries(INDIAN_DESTINATIONS_MAP)) {
    if (cleanTitle.includes(key)) return url;
  }

  if (
    rawUrl &&
    rawUrl.startsWith("https://") &&
    !rawUrl.includes("localhost") &&
    !rawUrl.includes("1502920917128")
  ) {
    return rawUrl;
  }

  const hash = cleanTitle.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return FALLBACK_IMAGES[hash % FALLBACK_IMAGES.length];
};
