// Multi-year Indian Lunar & Solar Festival Calendar (auto-updates every year)
const LUNAR_FESTIVAL_DATES = {
  2025: {
    makar_sankranti: "2025-01-14",
    lohri: "2025-01-13",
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
    world_tourism: "2025-09-27",
    navratri: "2025-09-22",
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
    raksha_bandhan: "2026-08-28",
    janmashtami: "2026-09-04",
    ganesh_chaturthi: "2026-09-14",
    onam: "2026-08-26",
    world_tourism: "2026-09-27",
    navratri: "2026-10-11",
    dussehra: "2026-10-20",
    karwa_chauth: "2026-10-29",
    diwali: "2026-11-08",
    bhai_dooj: "2026-11-11",
    halloween: "2026-10-31",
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
  spring: 55,
  monsoon: 55,
  autumn: 55,
};

const addDays = (date, days) => {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + days);
  return d;
};

// Build non-overlapping annual schedule (7 days before to 6 days after + Seasonal blocks)
export const buildAnnualSchedule = (year = new Date().getFullYear(), seasonOverrides = {}) => {
  const yearMap = LUNAR_FESTIVAL_DATES[year] || LUNAR_FESTIVAL_DATES[2026];
  const events = [];

  // 1. Add all festival windows (7 days before -> 6 days after)
  Object.entries(yearMap).forEach(([themeId, isoDate]) => {
    const festivalDay = new Date(isoDate + "T00:00:00");
    events.push({
      themeId,
      type: "Festival",
      eventDate: festivalDay,
      start: addDays(festivalDay, -7),
      end: addDays(festivalDay, 6),
      priority: FESTIVAL_PRIORITY[themeId] || 50,
    });
  });

  // Pongal fixed solar date (Jan 14)
  const pongalDay = new Date(`${year}-01-14T00:00:00`);
  events.push({
    themeId: "pongal",
    type: "Festival",
    eventDate: pongalDay,
    start: addDays(pongalDay, -7),
    end: addDays(pongalDay, 6),
    priority: FESTIVAL_PRIORITY.pongal,
  });

  // 2. Sort chronologically by eventDate, then split overlapping windows intelligently
  events.sort((a, b) => a.eventDate - b.eventDate);

  for (let i = 0; i < events.length - 1; i++) {
    const curr = events[i];
    const next = events[i + 1];
    if (curr.end >= next.start) {
      // Divide the gap between the two festival dates evenly so neither overlaps on the same day
      const midTime = Math.floor((curr.eventDate.getTime() + next.eventDate.getTime()) / 2);
      const splitDate = new Date(midTime);
      splitDate.setHours(0, 0, 0, 0);
      curr.end = splitDate;
      next.start = addDays(splitDate, 1);
    }
  }

  // 3. Seasonal Break Schedules (Summer: June 1–30, Winter: Dec 1–31 unless overridden by admin)
  const summerStart = new Date(seasonOverrides.summerStart || `${year}-06-01T00:00:00`);
  const summerEnd = new Date(seasonOverrides.summerEnd || `${year}-06-30T23:59:59`);
  const winterStart = new Date(seasonOverrides.winterStart || `${year}-12-01T00:00:00`);
  const winterEnd = new Date(seasonOverrides.winterEnd || `${year}-12-31T23:59:59`);

  events.push(
    {
      themeId: "summer",
      type: "Seasonal",
      eventDate: summerStart,
      start: summerStart,
      end: summerEnd,
      priority: 60,
    },
    {
      themeId: "winter",
      type: "Seasonal",
      eventDate: winterStart,
      start: winterStart,
      end: winterEnd,
      priority: 60,
    }
  );

  return events.sort((a, b) => a.start - b.start);
};

export const resolveScheduledTheme = ({
  now = new Date(),
  mode = "auto",
  manualThemeId = "default",
  customSchedules = [],
  seasonOverrides = {},
}) => {
  if (mode === "manual") {
    return {
      activeThemeId: manualThemeId,
      source: "Manual Override",
      currentWindow: null,
      upcomingWindow: null,
      allSchedules: buildAnnualSchedule(now.getFullYear(), seasonOverrides),
    };
  }

  // 1. Check Admin Custom Schedules first (with exact date & time support)
  const activeCustom = customSchedules.find((s) => {
    if (!s.enabled) return false;
    const start = new Date(`${s.startDate}T${s.startTime || "00:00"}`);
    const end = new Date(`${s.endDate}T${s.endTime || "23:59"}`);
    return now >= start && now <= end;
  });

  const annual = buildAnnualSchedule(now.getFullYear(), seasonOverrides);

  if (activeCustom) {
    const nextUpcoming = annual.find((w) => w.start > now) || null;
    return {
      activeThemeId: activeCustom.themeId,
      source: `Custom Schedule (${activeCustom.occasion || "Admin"})`,
      currentWindow: {
        themeId: activeCustom.themeId,
        start: new Date(`${activeCustom.startDate}T${activeCustom.startTime || "00:00"}`),
        end: new Date(`${activeCustom.endDate}T${activeCustom.endTime || "23:59"}`),
        type: "Custom",
      },
      upcomingWindow: nextUpcoming,
      allSchedules: annual,
    };
  }

  // 2. Check Annual Festival & Seasonal Windows (festivals take priority over broad season)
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
