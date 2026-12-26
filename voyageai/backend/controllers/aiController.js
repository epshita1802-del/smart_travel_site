import asyncHandler from "../middleware/asyncHandler.js";

const INDIAN_KNOWLEDGE_BASE = [
  {
    name: "Manali & Solang Valley",
    state: "Himachal Pradesh",
    country: "India",
    climate: "cold",
    tags: ["mountains", "snow", "adventure", "trekking", "nature", "honeymoon", "couple", "friends", "paragliding"],
    bestTime: "October to February (Snow) & March to June (Pleasant)",
    dailyBudgetINR: 2800,
    budgetTier: "budget",
    idealDays: [3, 4, 5, 6],
    reason: "Nestled in the Kullu Valley, Manali blends snow-capped Himalayan peaks, Solang adventure sports, riverside cafes in Old Manali, and scenic Rohtang/Atal Tunnel drives.",
    days: [
      { title: "Old Manali & Hadimba Temple Trail", morning: "Visit ancient cedar-surrounded Hadimba Devi Temple and Manu Temple.", afternoon: "Stroll through Old Manali cafes for Himachali trout and momos.", evening: "Relax along the Beas River promenade and Mall Road market." },
      { title: "Solang Valley & Atal Tunnel Excursion", morning: "Head to Solang Valley for paragliding, zorbing, or snow skiing.", afternoon: "Drive through Atal Tunnel to Sissu Waterfall in Lahaul Valley.", evening: "Warm up with local siddu and ginger tea back in Manali." },
      { title: "Naggar Castle & Vashisht Hot Springs", morning: "Take a therapeutic dip in Vashisht natural sulphur hot springs.", afternoon: "Explore Naggar Castle and Nicholas Roerich Art Gallery.", evening: "Shop for handwoven Kullu shawls and woollens before departure." }
    ],
    tips: [
      { category: "Transport", tip: "Book HRTC Volvo overnight buses from Delhi ISBT Kashmere Gate for comfortable, budget-friendly mountain travel." },
      { category: "Weather", tip: "Temperatures drop sharply after sunset even in summer—always carry a windproof jacket." },
      { category: "Permits", tip: "Check Rohtang Pass online permit availability a day in advance during peak snow months." },
      { category: "Money", tip: "UPI works across Mall Road, but carry ₹2,000–₹3,000 cash for Solang adventure operators." }
    ],
    attractions: [
      { name: "Solang Valley", type: "nature", distanceFromCenter: "13 km from Manali", description: "Premier hub for skiing, snow scooters, ropeway rides, and paragliding against glacier views." },
      { name: "Atal Tunnel & Sissu", type: "landmark", distanceFromCenter: "28 km from Manali", description: "World's longest highway single-tube tunnel above 10,000 ft opening into dramatic Lahaul landscapes." },
      { name: "Hadimba Devi Temple", type: "culture", distanceFromCenter: "2.5 km from Manali", description: "16th-century pagoda-style wooden temple set inside peaceful Dhungri cedar forest." },
      { name: "Jogini Waterfall", type: "nature", distanceFromCenter: "4 km from Manali", description: "Scenic 150-foot cascade reached via a moderate pine-forest trek past Vashisht village." }
    ]
  },
  {
    name: "Jaipur & Amber",
    state: "Rajasthan",
    country: "India",
    climate: "warm",
    tags: ["heritage", "history", "historic sites", "culture", "food", "local food", "family", "couple", "photography", "shopping"],
    bestTime: "October to March",
    dailyBudgetINR: 3200,
    budgetTier: "mid-range",
    idealDays: [2, 3, 4],
    reason: "India's Pink City offers grand hilltop forts, astronomical wonders at Jantar Mantar, vibrant Johari bazaars, and authentic Rajasthani thali dining.",
    days: [
      { title: "Amber Fort & Nahargarh Sunset", morning: "Explore Amber Fort's Sheesh Mahal and stop for photos at Jal Mahal.", afternoon: "Visit Jaigarh Fort to see Jaivana, the world's largest wheeled cannon.", evening: "Watch panoramic Pink City sunset from Nahargarh Fort ramparts." },
      { title: "Walled City Palaces & Bazaars", morning: "Photograph Hawa Mahal at sunrise followed by City Palace & Jantar Mantar.", afternoon: "Savor Dal Baati Churma and pyaaz kachori near MI Road.", evening: "Shop for Bandhani textiles, blue pottery, and lac bangles at Johari Bazaar." },
      { title: "Albert Hall & Chokhi Dhani Cultural Evening", morning: "Visit Albert Hall Museum and Birla Mandir white marble temple.", afternoon: "Relax at Patrika Gate for vibrant architectural photography.", evening: "Experience Rajasthani folk dance, puppetry, and dinner at Chokhi Dhani." }
    ],
    tips: [
      { category: "Tickets", tip: "Buy the Composite Entry Ticket at Amber Fort or Albert Hall—it covers 7 major monuments at half the combined cost." },
      { category: "Transport", tip: "Use Jaipur Metro or Uber/Ola autos for fixed fares; negotiate rickshaw rates upfront in old bazaars." },
      { category: "Culture", tip: "Dress modestly when visiting temples and ask permission before photographing local artisans." },
      { category: "Food", tip: "Try Lassiwala on MI Road before noon—their kulhad lassi usually sells out early." }
    ],
    attractions: [
      { name: "Amber Fort", type: "landmark", distanceFromCenter: "11 km from Jaipur", description: "Majestic sandstone and marble hilltop fortress overlooking Maota Lake with intricate mirror work." },
      { name: "Hawa Mahal", type: "landmark", distanceFromCenter: "1.5 km from Center", description: "Iconic 5-story honeycomb facade with 953 jharokha windows built for royal street viewing." },
      { name: "Nahargarh Fort", type: "landmark", distanceFromCenter: "6 km from Jaipur", description: "Aravalli ridge fort offering the best sunset panorama over Jaipur's illuminated skyline." },
      { name: "Patrika Gate", type: "culture", distanceFromCenter: "9 km from Jaipur", description: "Hand-painted ceremonial gateway celebrating Rajasthan's regional art, forts, and heritage." }
    ]
  },
  {
    name: "North & South Goa",
    state: "Goa",
    country: "India",
    climate: "tropical",
    tags: ["beach", "beaches", "relaxing beaches", "nightlife", "food", "local food", "friends", "couple", "solo", "water sports"],
    bestTime: "November to February (Peak) & July to September (Lush Monsoon)",
    dailyBudgetINR: 3500,
    budgetTier: "mid-range",
    idealDays: [3, 4, 5],
    reason: "Goa pairs lively North Goa beach shacks and Portuguese Latin Quarters with serene South Goa coves, spice plantations, and fresh coastal seafood.",
    days: [
      { title: "North Goa Forts & Sunset Beaches", morning: "Relax at Candolim or Calangute Beach with water sports.", afternoon: "Explore 17th-century Fort Aguada overlooking the Arabian Sea.", evening: "Enjoy live acoustic music and seafood dinner at Anjuna or Vagator cliff." },
      { title: "Old Goa Heritage & Fontainhas Walk", morning: "Visit Basilica of Bom Jesus and Se Cathedral in Old Goa.", afternoon: "Walk through colorful Portuguese lanes in Fontainhas, Panjim.", evening: "Take a sunset Mandovi River cruise or explore Panjim cafes." },
      { title: "South Goa Serene Coves", morning: "Drive south to Palolem or Agonda Beach for calm kayaking waters.", afternoon: "Visit Cabo de Rama Fort for dramatic coastal cliff views.", evening: "Unwind with a quiet candlelight beach dinner under the palms." }
    ],
    tips: [
      { category: "Transport", tip: "Rent a self-drive scooter (₹350–₹500/day) with a valid driving license—taxis in Goa are expensive." },
      { category: "Safety", tip: "Swim only in lifeguard-monitored zones marked with red-and-yellow flags." },
      { category: "Food", tip: "Step away from main tourist strips into local Goan taverns for authentic fish thali and bebinca." },
      { category: "Packing", tip: "Carry high-SPF reef-safe sunscreen, light cottons, and waterproof phone pouches." }
    ],
    attractions: [
      { name: "Fort Aguada", type: "landmark", distanceFromCenter: "14 km from Panjim", description: "Well-preserved 1612 Portuguese coastal fort with a historic lighthouse and sea views." },
      { name: "Fontainhas Latin Quarter", type: "culture", distanceFromCenter: "1 km from Panjim", description: "Heritage neighborhood famous for ochre-and-indigo Portuguese villas, bakeries, and art galleries." },
      { name: "Palolem Beach", type: "beach", distanceFromCenter: "67 km from Panjim", description: "Crescent-shaped South Goa bay ideal for silent-headphone parties, kayaking, and calm swims." },
      { name: "Dudhsagar Waterfalls", type: "nature", distanceFromCenter: "60 km from Panjim", description: "Four-tiered 310-meter waterfall inside Bhagwan Mahaveer Wildlife Sanctuary." }
    ]
  },
  {
    name: "Munnar & Alleppey",
    state: "Kerala",
    country: "India",
    climate: "tropical",
    tags: ["nature", "hills", "tea gardens", "relaxing", "couple", "honeymoon", "family", "backwaters", "wellness"],
    bestTime: "September to March",
    dailyBudgetINR: 3800,
    budgetTier: "mid-range",
    idealDays: [4, 5, 6],
    reason: "Emerald rolling tea plantations in Munnar paired with tranquil palm-fringed backwater houseboats in Alleppey make Kerala India's most rejuvenating escape.",
    days: [
      { title: "Munnar Tea Estates & Eravikulam", morning: "Spot endangered Nilgiri Tahr at Eravikulam National Park.", afternoon: "Tour Tata Tea Museum and walk through misty Lockhart tea gardens.", evening: "Watch traditional Kathakali and Kalaripayattu martial arts shows." },
      { title: "Top Station & Mattupetty Dam", morning: "Drive to Top Station for panoramic Western Ghats cloud valleys.", afternoon: "Enjoy speed boating at Mattupetty Dam and Echo Point.", evening: "Shop for fresh cardamom, pepper, and homemade Munnar chocolates." },
      { title: "Alleppey Backwater Houseboat Cruise", morning: "Transfer to Alleppey and board a traditional kettuvallam houseboat.", afternoon: "Cruise past Vembanad Lake paddy fields while enjoying sadhya lunch.", evening: "Watch sunset over coconut lagoons from the houseboat deck." }
    ],
    tips: [
      { category: "Booking", tip: "Book Eravikulam National Park tickets online early to skip long morning queues." },
      { category: "Health", tip: "Munnar roads have sharp hairpin bends—carry motion-sickness tablets if traveling by cab." },
      { category: "Culture", tip: "Try an authentic Ayurvedic abhyanga massage at a government-certified wellness center." },
      { category: "Money", tip: "Keep small cash notes handy for spice plantation guides and village canoe rides." }
    ],
    attractions: [
      { name: "Eravikulam National Park", type: "nature", distanceFromCenter: "13 km from Munnar", description: "High-altitude rolling grasslands home to the Nilgiri Tahr and Anamudi Peak." },
      { name: "Alleppey Backwaters", type: "nature", distanceFromCenter: "140 km from Munnar", description: "Network of tranquil canals, lagoons, and lakes famous for overnight houseboat stays." },
      { name: "Mattupetty Dam", type: "landmark", distanceFromCenter: "11 km from Munnar", description: "Scenic reservoir flanked by forested hills and tea estates offering lake boating." },
      { name: "Kolukkumalai Tea Estate", type: "nature", distanceFromCenter: "32 km from Munnar", description: "World's highest organic tea plantation accessible via an early-morning jeep safari." }
    ]
  },
  {
    name: "Leh Ladakh",
    state: "Ladakh",
    country: "India",
    climate: "cold",
    tags: ["mountains", "adventure", "hiking", "trekking", "road trip", "friends", "solo", "photography", "monasteries"],
    bestTime: "May to September",
    dailyBudgetINR: 4500,
    budgetTier: "luxury",
    idealDays: [5, 6, 7, 8],
    reason: "High-altitude turquoise lakes, ancient cliffside Buddhist monasteries, and dramatic Himalayan passes like Khardung La create an unmatched bucket-list expedition.",
    days: [
      { title: "Leh Acclimatization & Shanti Stupa", morning: "Rest completely for 24 hours to acclimatize to 11,500 ft altitude.", afternoon: "Visit Leh Palace and stroll Leh Main Market for thukpa.", evening: "Watch golden hour sunset from white-domed Shanti Stupa." },
      { title: "Nubra Valley via Khardung La", morning: "Cross Khardung La Pass (17,982 ft) into scenic Nubra Valley.", afternoon: "Visit Diskit Monastery's giant Maitreya Buddha statue.", evening: "Experience double-humped Bactrian camel ride at Hunder sand dunes." },
      { title: "Pangong Tso Lake Excursion", morning: "Drive via Shyok river route to color-changing Pangong Lake.", afternoon: "Walk along the 14,270-ft alpine shoreline and enjoy hot maggi.", evening: "Stargaze under crystal-clear Milky Way skies at a lakeside camp." }
    ],
    tips: [
      { category: "Safety", tip: "Mandatory 24-hour rest on Day 1 in Leh prevents Acute Mountain Sickness (AMS); drink 3–4 liters of water daily." },
      { category: "Connectivity", tip: "Only postpaid SIM cards (Jio, Airtel, BSNL) work in Ladakh—prepaid SIMs from other states will not connect." },
      { category: "Permits", tip: "Carry printed Inner Line Permits (ILP) and government photo ID at all army checkpoints." },
      { category: "Money", tip: "ATMs in Leh often run out of cash; withdraw sufficient INR before leaving Leh for Nubra or Pangong." }
    ],
    attractions: [
      { name: "Pangong Tso Lake", type: "nature", distanceFromCenter: "160 km from Leh", description: "Endorheic alpine lake famous for shifting shades of cobalt, turquoise, and emerald." },
      { name: "Nubra Valley & Hunder Dunes", type: "nature", distanceFromCenter: "120 km from Leh", description: "Cold desert valley featuring silver sand dunes, orchards, and Bactrian camels." },
      { name: "Thiksey Monastery", type: "culture", distanceFromCenter: "19 km from Leh", description: "12-story Tibetan Buddhist monastery resembling Lhasa's Potala Palace." },
      { name: "Magnetic Hill & Sangam", type: "landmark", distanceFromCenter: "30 km from Leh", description: "Optical-illusion gravity hill near the confluence of the Indus and Zanskar rivers." }
    ]
  },
  {
    name: "Rishikesh & Haridwar",
    state: "Uttarakhand",
    country: "India",
    climate: "mild",
    tags: ["spiritual", "adventure", "rafting", "yoga", "solo", "friends", "budget", "nature", "weekend"],
    bestTime: "September to November & February to May",
    dailyBudgetINR: 2200,
    budgetTier: "budget",
    idealDays: [2, 3, 4],
    reason: "The Yoga Capital of the World offers thrilling white-water Ganga rafting, serene evening Ganga Aarti, forest waterfalls, and cozy riverside cafes.",
    days: [
      { title: "River Rafting & Tapovan Cafes", morning: "Take on Grade III–IV rapids on a 16 km Shivpuri-to-Rishikesh rafting run.", afternoon: "Recover with smoothie bowls and views at Little Buddha Cafe in Tapovan.", evening: "Attend the soulful Parmarth Niketan Ganga Aarti at sunset." },
      { title: "Beatles Ashram & Neer Garh Waterfall", morning: "Hike to Neer Garh Waterfall for a refreshing natural pool dip.", afternoon: "Explore the graffiti-art domes of Chaurasi Kutia (Beatles Ashram).", evening: "Walk across Ram Jhula and enjoy hot jalebi and kulhad chai." }
    ],
    tips: [
      { category: "Culture", tip: "Rishikesh is a strictly vegetarian and alcohol-free holy town—respect local temple etiquette." },
      { category: "Safety", tip: "Book river rafting only with Uttarakhand Tourism-certified operators providing ISI life jackets." },
      { category: "Transport", tip: "Shared Vikram autos between Tapovan, Ram Jhula, and Rishikesh town cost just ₹20–₹30." },
      { category: "Timing", tip: "Arrive at Triveni Ghat or Parmarth Niketan by 5:15 PM to get front-row seating for Ganga Aarti." }
    ],
    attractions: [
      { name: "Parmarth Niketan Ghat", type: "culture", distanceFromCenter: "4 km from Rishikesh", description: "Renowned ashram hosting daily sunset Ganga Aarti with bhajans and lamp offerings." },
      { name: "Beatles Ashram (Chaurasi Kutia)", type: "landmark", distanceFromCenter: "5 km from Rishikesh", description: "Forested meditation retreat inside Rajaji Tiger Reserve adorned with vibrant murals." },
      { name: "Neer Garh Waterfall", type: "nature", distanceFromCenter: "7 km from Rishikesh", description: "Tiered jungle waterfall with emerald swimming pools accessible via a short scenic trail." },
      { name: "Shivpuri Rafting Stretch", type: "nature", distanceFromCenter: "16 km from Rishikesh", description: "Famous white-water stretch featuring thrilling rapids like Roller Coaster and Golf Course." }
    ]
  }
];

const findDestinationRecord = (query = "") => {
  const q = query.toLowerCase().trim();
  if (!q) return INDIAN_KNOWLEDGE_BASE[0];
  const matched = INDIAN_KNOWLEDGE_BASE.find(
    (d) =>
      q.includes(d.name.toLowerCase().split(" ")[0]) ||
      d.name.toLowerCase().includes(q) ||
      d.state.toLowerCase().includes(q) ||
      d.tags.some((t) => q.includes(t))
  );
  return matched || null;
};

// @desc    AI destination recommendation (Weighted Scoring Engine)
// @route   POST /api/ai/destination-recommendation
export const destinationRecommendation = asyncHandler(async (req, res) => {
  const { interests = "", travelStyle = "", budgetLevel = "", season = "", tripLengthDays = "" } = req.body;

  if (!interests.trim()) {
    res.status(400);
    throw new Error("Please describe your interests");
  }

  const tokens = interests.toLowerCase().split(/[\s,]+/).filter(Boolean);
  const daysNum = Number(tripLengthDays) || 4;
  const seasonLower = season.toLowerCase();
  const styleLower = travelStyle.toLowerCase();

  const scored = INDIAN_KNOWLEDGE_BASE.map((dest) => {
    let score = 55;
    tokens.forEach((tok) => {
      if (dest.tags.some((tag) => tag.includes(tok) || tok.includes(tag))) {
        score += 12;
      }
    });
    if (styleLower && dest.tags.includes(styleLower)) score += 10;
    if (budgetLevel && dest.budgetTier === budgetLevel.toLowerCase()) score += 10;
    if (dest.idealDays.includes(daysNum)) score += 8;
    if (
      (seasonLower.includes("winter") || seasonLower.includes("dec") || seasonLower.includes("jan")) &&
      (dest.climate === "cold" || dest.state === "Rajasthan" || dest.state === "Goa")
    ) {
      score += 8;
    }
    const matchScore = Math.min(98, score);

    return {
      destination: `${dest.name}, ${dest.state}`,
      country: dest.country,
      matchScore,
      reason: `${dest.reason} (Best time: ${dest.bestTime} • Est. ₹${(dest.dailyBudgetINR * daysNum).toLocaleString("en-IN")} for ${daysNum} days).`,
      bestTimeToVisit: dest.bestTime,
      estimatedBudgetINR: dest.dailyBudgetINR * daysNum,
    };
  });

  scored.sort((a, b) => b.matchScore - a.matchScore);

  res.json({
    success: true,
    data: { recommendations: scored.slice(0, 4) },
  });
});

// @desc    AI budget recommendation (INR Formula Engine)
// @route   POST /api/ai/budget-recommendation
export const budgetRecommendation = asyncHandler(async (req, res) => {
  const { destination, tripLengthDays, travelers = 1, comfortLevel = "mid-range" } = req.body;

  if (!destination || !tripLengthDays) {
    res.status(400);
    throw new Error("Please provide a destination and trip length");
  }

  const found = findDestinationRecord(destination);
  const basePerDay = found ? found.dailyBudgetINR : 3000;
  const multiplier = comfortLevel === "luxury" ? 2.1 : comfortLevel === "budget" ? 0.65 : 1.0;
  const days = Math.max(1, Number(tripLengthDays));
  const pax = Math.max(1, Number(travelers));

  const perPerson = Math.round(basePerDay * multiplier * days);
  const totalEstimate = perPerson * pax;

  res.json({
    success: true,
    data: {
      totalEstimate,
      perPerson,
      currency: "INR",
      breakdown: {
        accommodation: Math.round(totalEstimate * 0.38),
        food: Math.round(totalEstimate * 0.24),
        transportation: Math.round(totalEstimate * 0.22),
        activities: Math.round(totalEstimate * 0.11),
        miscellaneous: Math.round(totalEstimate * 0.05),
      },
      moneySavingTips: [
        "Book IRCTC train tickets or flights 3–4 weeks ahead for lowest fares.",
        "Stay in verified boutique homestays or Zostel-style hostels to cut hotel costs by 35%.",
        "Eat at popular local dhabas and thali joints instead of hotel room service.",
      ],
    },
  });
});

// @desc    AI day-wise itinerary generator
// @route   POST /api/ai/itinerary
export const generateItinerary = asyncHandler(async (req, res) => {
  const { destination, tripLengthDays, interests = "", pace = "moderate" } = req.body;

  if (!destination || !tripLengthDays) {
    res.status(400);
    throw new Error("Please provide a destination and trip length");
  }

  const totalDays = Math.min(10, Math.max(1, Number(tripLengthDays)));
  const found = findDestinationRecord(destination);
  const cityLabel = found ? `${found.name}, ${found.state}` : destination.trim();
  const interestNote = interests.trim() ? ` tailored for ${interests.trim()}` : "";
  const paceSuffix =
    pace === "relaxed"
      ? " Keep an unhurried pace with long cafe breaks."
      : pace === "packed"
      ? " Start early at 7:30 AM to cover maximum viewpoints."
      : "";

  const generatedDays = Array.from({ length: totalDays }, (_, idx) => {
    const dayNum = idx + 1;
    if (found && found.days[idx]) {
      return {
        day: dayNum,
        title: found.days[idx].title,
        morning: found.days[idx].morning + paceSuffix,
        afternoon: found.days[idx].afternoon,
        evening: found.days[idx].evening,
      };
    }

    if (dayNum === 1) {
      return {
        day: 1,
        title: `Arrival & Heritage Orientation in ${cityLabel}`,
        morning: `Arrive in ${cityLabel}, check in, and enjoy a traditional Indian breakfast.${paceSuffix}`,
        afternoon: `Explore the central historic quarter, signature landmarks, and local markets${interestNote}.`,
        evening: `Sunset viewpoint walk followed by regional specialty dinner at a top-rated local restaurant.`,
      };
    }
    if (dayNum === totalDays) {
      return {
        day: dayNum,
        title: `Artisan Markets & Departure from ${cityLabel}`,
        morning: `Sunrise visit to a peaceful temple, lakefront, or scenic overlook in ${cityLabel}.`,
        afternoon: `Browse GI-tagged handicrafts, spices, and souvenirs in the main bazaar.`,
        evening: `Pack up and head to the railway station or airport for your return journey.`,
      };
    }
    return {
      day: dayNum,
      title: `Day ${dayNum} Scenic Excursion & Local Culture`,
      morning: `Half-day excursion to popular nature trails, forts, or viewpoints around ${cityLabel}${interestNote}.${paceSuffix}`,
      afternoon: `Authentic regional thali lunch followed by museum or cultural village visit.`,
      evening: `Leisurely evening stroll, street-food tasting, and live folk performance.`,
    };
  });

  res.json({
    success: true,
    data: {
      destination: cityLabel,
      days: generatedDays,
    },
  });
});

// @desc    AI packing checklist generator
// @route   POST /api/ai/packing-checklist
export const generatePackingChecklist = asyncHandler(async (req, res) => {
  const { destination, season = "", tripLengthDays = 3, activities = "" } = req.body;

  if (!destination) {
    res.status(400);
    throw new Error("Please provide a destination");
  }

  const found = findDestinationRecord(destination);
  const context = `${destination} ${season} ${activities}`.toLowerCase();
  const days = Math.max(1, Number(tripLengthDays) || 3);

  const isCold =
    found?.climate === "cold" ||
    /winter|snow|cold|manali|ladakh|shimla|darjeeling|ski|trek/.test(context);
  const isBeach =
    found?.climate === "tropical" ||
    /beach|goa|andaman|kerala|monsoon|swim|water/.test(context);
  const isAdventure = /trek|hik|raft|camp|ski|adventure/.test(context);

  const clothing = [
    `${Math.min(days + 1, 7)} breathable cotton/linen tops or T-shirts`,
    `${Math.max(2, Math.ceil(days / 2))} comfortable trousers, jeans, or joggers`,
    "Modest full-length outfit for temples & heritage monuments",
    "Comfortable walking sneakers + slip-on sandals",
  ];

  if (isCold) {
    clothing.push(
      "Thermal innerwear set (top & bottom)",
      "Heavy fleece or down-insulated winter jacket",
      "Woollen beanie, thermal gloves & warm wool socks"
    );
  }
  if (isBeach) {
    clothing.push(
      "Quick-dry swimwear & lightweight beach cover-up",
      "Polarized sunglasses & wide-brim sun hat",
      "Compact foldable rain poncho / umbrella"
    );
  }

  const gear = [
    "20,000 mAh power bank & universal charging cable",
    "Reusable insulated water bottle (1L)",
    "Daypack (20L) for daily sightseeing",
  ];
  if (isAdventure) {
    gear.push(
      "High-grip trekking shoes with ankle support",
      "Waterproof phone pouch & microfiber quick-dry towel",
      "Headlamp or compact LED flashlight"
    );
  }

  res.json({
    success: true,
    data: {
      categories: [
        { category: "Clothing & Footwear", items: clothing },
        {
          category: "Documents & Payments",
          items: [
            "Aadhaar Card / Passport / Driving License (original + digital copy)",
            "Train/Flight tickets & hotel booking confirmations",
            "UPI app active + ₹2,000–₹3,000 emergency cash in small notes",
          ],
        },
        {
          category: "Health & Personal Care",
          items: [
            "SPF 50+ sunscreen & hydrating lip balm",
            "Personal medicines, pain relief, ORS packets & motion-sickness tablets",
            "Hand sanitizer, wet wipes & mosquito repellent",
          ],
        },
        { category: "Electronics & Travel Gear", items: gear },
      ],
    },
  });
});

// @desc    AI travel tips generator
// @route   POST /api/ai/travel-tips
export const generateTravelTips = asyncHandler(async (req, res) => {
  const { destination } = req.body;

  if (!destination) {
    res.status(400);
    throw new Error("Please provide a destination");
  }

  const found = findDestinationRecord(destination);
  const tips = found
    ? found.tips
    : [
        { category: "Transport", tip: `Download offline Google Maps for ${destination} and use Uber/Ola or prepaid auto booths for fair pricing.` },
        { category: "Money", tip: "UPI (GPay/PhonePe) is widely accepted across India, but keep ₹1,500–₹2,000 in ₹100/₹200 notes for remote stalls." },
        { category: "Food & Water", tip: "Drink sealed bottled or RO-filtered water and choose busy local eateries with high turnover." },
        { category: "Culture", tip: "Remove footwear before entering temples and carry a light scarf/shawl for religious sites." },
        { category: "Timing", tip: `Visit major monuments in ${destination} right at opening hour (8:00–9:00 AM) to beat crowds and afternoon heat.` },
      ];

  res.json({
    success: true,
    data: {
      destination: found ? `${found.name}, ${found.state}` : destination,
      tips,
    },
  });
});

// @desc    AI nearby attractions generator
// @route   POST /api/ai/nearby-attractions
export const generateNearbyAttractions = asyncHandler(async (req, res) => {
  const { destination } = req.body;

  if (!destination) {
    res.status(400);
    throw new Error("Please provide a destination");
  }

  const found = findDestinationRecord(destination);
  const attractions = found
    ? found.attractions
    : [
        { name: `${destination} Heritage Fort & Old Quarter`, type: "landmark", distanceFromCenter: "3 km from Center", description: `Historic core of ${destination} featuring traditional architecture, stepwells, and lively craft markets.` },
        { name: `${destination} Botanical & Lakefront Park`, type: "nature", distanceFromCenter: "4.5 km from Center", description: "Scenic promenade ideal for morning walks, boating, and golden-hour photography." },
        { name: `State Cultural & Craft Museum`, type: "museum", distanceFromCenter: "2 km from Center", description: `Showcases regional handlooms, folk art, and centuries-old artifacts from around ${destination}.` },
        { name: `Sunrise Valley Viewpoint`, type: "nature", distanceFromCenter: "12 km from Center", description: `Elevated panoramic ridge offering sweeping views of ${destination}'s surrounding hills and countryside.` },
      ];

  res.json({
    success: true,
    data: { attractions },
  });
});
