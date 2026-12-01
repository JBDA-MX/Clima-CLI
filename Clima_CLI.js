// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// always-run-in-app: false;
// icon-color: deep-green; icon-glyph: terminal;

/**
 * CLI Weather & Daily Briefing · v19.1 Public Release (Apple HIG + macOS Terminal)
 * ---------------------------------------------------------------------------------
 * - Caché en memoria de SFSymbols y DrawContext (bajo consumo de RAM en widgets iOS).
 * - Mínimas (↓ azul hielo) y máximas (↑ ámbar) diferenciadas por color en pronóstico diario.
 * - Alineación tabular exacta en tabla horaria + viento horario cuando no cambia el cielo.
 * - Detección inteligente de GPS en primer arranque + banner de configuración rápida.
 * - 3 Daily Briefings automáticos (07:30, 13:00, 20:30) + alertas críticas en tiempo real.
 */

// ======================================================
// 1. CONFIGURACIÓN BASE Y CATÁLOGO DE TEMAS CLI + macOS
// ======================================================

const APP_CONFIG = {
  appName: "Clima CLI",
  settingsFileName: "cli_weather_settings_v19.json",
  cacheFileName: "cli_weather_cache_v19.json",
  legacySettingsFileName: "cli_weather_settings_v18.json",
  legacyCacheFileName: "cli_weather_cache_v18.json",
  notifyStateFileName: "cli_weather_notify_state_v19.json",
  refreshIntervalMinutes: 20,
  minAutoSyncMinutes: 5
};

const MAC_DOTS = {
  red: "#FF5F56",
  yellow: "#FFBD2E",
  green: "#27C93F"
};

const ALERT_STYLES = {
  danger: { color: "#FF453A", border: "#FF453A", symbol: "exclamationmark.octagon.fill" },
  warn:   { color: "#FFD60A", border: "#FFD60A", symbol: "exclamationmark.triangle.fill" },
  ok:     { color: "#32D74B", border: "#32D74B", symbol: "checkmark.circle.fill" }
};

const FOOTER_STYLES = {
  tmux_sync: {
    name: "tmux + ./sync (Híbrido IT)",
    desc: "[0] 0:zsh* │ $ ./sync --force _"
  },
  zsh_suggest: {
    name: "Zsh Autosuggest",
    desc: "❯ weather --watch │"
  },
  bash_classic: {
    name: "Bash Clásico",
    desc: "user@ios:~/weather $ _"
  }
};

const THEMES = {
  rainbow: {
    name: "Rainbow (Multicolor Neón)",
    bgStart: "#000000",
    bgEnd: "#0B0D14",
    titleBarBg: "#161924",
    border: "#2E334D",
    prompt: "#FF5555",
    loc: "#50FA7B",
    date: "#8BE9FD",
    temp: "#FFB86C",
    forecast: "#BD93F9",
    daily: "#8BE9FD",
    cal: "#FF79C6",
    muted: "#7080B0"
  },
  macos: {
    name: "macOS Sonoma Dark",
    bgStart: "#18191C",
    bgEnd: "#222429",
    titleBarBg: "#2A2D34",
    border: "#3A3E4A",
    prompt: "#0A84FF",
    loc: "#30D158",
    date: "#64D2FF",
    temp: "#FF9F0A",
    forecast: "#BF5AF2",
    daily: "#5AC8FA",
    cal: "#FF375F",
    muted: "#8E8E93"
  },
  midnight: {
    name: "Azul Ejecutivo",
    bgStart: "#0B1622",
    bgEnd: "#132336",
    titleBarBg: "#172A40",
    border: "#254161",
    prompt: "#38BDF8",
    loc: "#34D399",
    date: "#7DD3FC",
    temp: "#FBBF24",
    forecast: "#A78BFA",
    daily: "#38BDF8",
    cal: "#F472B6",
    muted: "#6B8299"
  },
  oled: {
    name: "OLED Puro",
    bgStart: "#000000",
    bgEnd: "#07090D",
    titleBarBg: "#12151E",
    border: "#262B38",
    prompt: "#00B4F0",
    loc: "#30D158",
    date: "#A0AAB5",
    temp: "#FFD60A",
    forecast: "#64D2FF",
    daily: "#FFFFFF",
    cal: "#FF3B30",
    muted: "#5E6875"
  },
  light: {
    name: "macOS Claro (Terminal Light)",
    bgStart: "#F5F5F7",
    bgEnd: "#E8E8ED",
    titleBarBg: "#DFDFE5",
    border: "#C7C7CC",
    prompt: "#007AFF",
    loc: "#1D8348",
    date: "#3A3A3C",
    temp: "#D35400",
    forecast: "#6C3483",
    daily: "#1F618D",
    cal: "#C0392B",
    muted: "#6E6E73"
  },
  matrix: {
    name: "Matrix (Verde Hacker)",
    bgStart: "#020602",
    bgEnd: "#061206",
    titleBarBg: "#0A1F0A",
    border: "#165216",
    prompt: "#00FF41",
    loc: "#00FF41",
    date: "#00B32C",
    temp: "#39FF14",
    forecast: "#00CC33",
    daily: "#00E639",
    cal: "#ADFF2F",
    muted: "#008020"
  },
  amber: {
    name: "Amber (Monitor Retro)",
    bgStart: "#080500",
    bgEnd: "#140D00",
    titleBarBg: "#211500",
    border: "#523100",
    prompt: "#FFB000",
    loc: "#FFC94D",
    date: "#CC8800",
    temp: "#FFD573",
    forecast: "#FFB000",
    daily: "#FFC233",
    cal: "#FF8C00",
    muted: "#805500"
  },
  dracula: {
    name: "Dracula (IDE Oscuro)",
    bgStart: "#191A21",
    bgEnd: "#21222C",
    titleBarBg: "#282A36",
    border: "#44475A",
    prompt: "#FF79C6",
    loc: "#50FA7B",
    date: "#8BE9FD",
    temp: "#F1FA8C",
    forecast: "#BD93F9",
    daily: "#8BE9FD",
    cal: "#FFB86C",
    muted: "#6272A4"
  },
  classic: {
    name: "Classic (Monocromo)",
    bgStart: "#000000",
    bgEnd: "#0D0D0D",
    titleBarBg: "#1A1A1A",
    border: "#383838",
    prompt: "#FFFFFF",
    loc: "#FFFFFF",
    date: "#CCCCCC",
    temp: "#FFFFFF",
    forecast: "#E5E5E5",
    daily: "#D0D0D0",
    cal: "#FFFFFF",
    muted: "#888888"
  }
};

const TYPE_SCALE = {
  windowTitle: 10.5,
  windowTitleCompact: 9.5,
  sectionHeader: 9,
  heroCity: 11.5,
  heroTemp: 14,
  bodyRow: 10,
  bodyRowCompact: 9,
  subDetail: 9.5,
  pill: 8.5,
  pillCompact: 7.5,
  footer: 9.5,
  footerCompact: 8.5
};

const fm = FileManager.local();
const docsDir = fm.documentsDirectory();
const settingsPath = fm.joinPath(docsDir, APP_CONFIG.settingsFileName);
const cachePath = fm.joinPath(docsDir, APP_CONFIG.cacheFileName);
const legacySettingsPath = fm.joinPath(docsDir, APP_CONFIG.legacySettingsFileName);
const legacyCachePath = fm.joinPath(docsDir, APP_CONFIG.legacyCacheFileName);
const notifyStatePath = fm.joinPath(docsDir, APP_CONFIG.notifyStateFileName);

// Cachés en memoria para minimizar consumo de RAM en la extensión de widget
const SYMBOL_CACHE = new Map();
const HAIRLINE_CACHE = new Map();

function readSettings() {
  for (const p of [settingsPath, legacySettingsPath]) {
    try {
      if (fm.fileExists(p)) {
        const parsed = JSON.parse(fm.readString(p));
        return {
          theme: (parsed && THEMES[parsed.theme]) ? parsed.theme : "rainbow",
          footerStyle: (parsed && FOOTER_STYLES[parsed.footerStyle]) ? parsed.footerStyle : "tmux_sync",
          useGPS: parsed ? parsed.useGPS !== false : true,
          manualCity: (parsed && parsed.manualCity) || "Ciudad de México",
          manualLat: (parsed && Number.isFinite(Number(parsed.manualLat))) ? Number(parsed.manualLat) : 19.43,
          manualLon: (parsed && Number.isFinite(Number(parsed.manualLon))) ? Number(parsed.manualLon) : -99.13,
          notificationsEnabled: parsed ? parsed.notificationsEnabled !== false : true,
          dailyBriefingsEnabled: parsed ? parsed.dailyBriefingsEnabled !== false : true
        };
      }
    } catch (e) {}
  }

  return {
    theme: "rainbow",
    footerStyle: "tmux_sync",
    useGPS: true,
    manualCity: "Ciudad de México",
    manualLat: 19.43,
    manualLon: -99.13,
    notificationsEnabled: true,
    dailyBriefingsEnabled: true
  };
}

function saveSettings(settings) {
  try {
    fm.writeString(settingsPath, JSON.stringify(settings, null, 2));
  } catch (e) {}
}

function resolveVisualConfig(settings) {
  let themeKey = (settings && settings.theme) || "rainbow";
  const rawParam = (args.widgetParameter || "").trim().toLowerCase();
  if (rawParam) {
    const parts = rawParam.split(/[;,|]+/);
    for (const p of parts) {
      const t = p.trim();
      if (THEMES[t]) themeKey = t;
      else if (t.startsWith("tema=") || t.startsWith("theme=")) {
        const k = t.split("=")[1].trim();
        if (THEMES[k]) themeKey = k;
      }
    }
  }
  return {
    themeKey,
    theme: THEMES[themeKey] || THEMES.rainbow,
    footerStyle: (settings && settings.footerStyle) || "tmux_sync"
  };
}

function getLocalDateKey(dateInput = new Date()) {
  const d = dateInput instanceof Date ? dateInput : new Date(dateInput);
  if (isNaN(d.getTime())) return new Date().toISOString().slice(0, 10);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function minutesSince(isoString) {
  if (!isoString) return 9999;
  const d = new Date(isoString);
  if (isNaN(d.getTime())) return 9999;
  return Math.floor((Date.now() - d.getTime()) / 60000);
}

// ======================================================
// 2. OBTENCIÓN DE DATOS + TENDENCIA BAROMÉTRICA + FASE LUNAR
// ======================================================

function loadAnyCache() {
  for (const path of [cachePath, legacyCachePath]) {
    if (fm.fileExists(path)) {
      try {
        return JSON.parse(fm.readString(path));
      } catch (e) {}
    }
  }
  return null;
}

async function fetchWeatherAndAQI(lat, lon) {
  const wUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,dew_point_2m,surface_pressure,weather_code,wind_speed_10m,wind_gusts_10m,visibility,is_day&hourly=temperature_2m,apparent_temperature,precipitation_probability,uv_index,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max,sunrise,sunset&timezone=auto&forecast_days=5`;
  const aqiUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=us_aqi,pm2_5,pm10`;

  const wReq = new Request(wUrl);
  wReq.timeoutInterval = 10;

  const aReq = new Request(aqiUrl);
  aReq.timeoutInterval = 8;

  const [weather, aqiResult] = await Promise.all([
    wReq.loadJSON(),
    aReq.loadJSON().catch(() => null)
  ]);

  let aqi = null;
  let pm25 = null;
  let pm10 = null;
  if (aqiResult && aqiResult.current) {
    if (aqiResult.current.us_aqi !== undefined && aqiResult.current.us_aqi !== null) {
      aqi = Math.round(aqiResult.current.us_aqi);
    }
    if (aqiResult.current.pm2_5 !== undefined && aqiResult.current.pm2_5 !== null) {
      pm25 = Math.round(aqiResult.current.pm2_5);
    }
    if (aqiResult.current.pm10 !== undefined && aqiResult.current.pm10 !== null) {
      pm10 = Math.round(aqiResult.current.pm10);
    }
  }

  return { weather, aqi, pm25, pm10 };
}

async function fetchData(forceNetwork = false, existingSettings = null) {
  const settings = existingSettings || readSettings();
  const cached = loadAnyCache();

  if (!forceNetwork && cached && cached.updatedAt && minutesSince(cached.updatedAt) < APP_CONFIG.minAutoSyncMinutes) {
    return cached;
  }

  let lat = cached ? Number(cached.lat) : settings.manualLat;
  let lon = cached ? Number(cached.lon) : settings.manualLon;
  let city = cached ? cached.city : settings.manualCity;
  let country = cached ? cached.country : "MX";
  let gpsFallback = false;

  if (settings.useGPS !== false) {
    try {
      Location.setAccuracyToThreeKilometers();
      const loc = await Location.current();
      const newLat = Number(loc.latitude.toFixed(2));
      const newLon = Number(loc.longitude.toFixed(2));

      const moved = !lat || Math.abs(lat - newLat) > 0.03 || Math.abs(lon - newLon) > 0.03;
      lat = newLat;
      lon = newLon;

      if (moved || !city || city === "Local") {
        try {
          const geo = await Location.reverseGeocode(loc.latitude, loc.longitude);
          if (geo && geo.length > 0) {
            city = geo[0].locality || geo[0].subAdministrativeArea || geo[0].administrativeArea || city;
            country = geo[0].isoCountryCode || country;
          }
        } catch (e) {}
      }
    } catch (gpsErr) {
      gpsFallback = true;
      if (!cached) {
        city = settings.manualCity || "Ciudad de México";
      }
    }
  } else {
    lat = settings.manualLat;
    lon = settings.manualLon;
    city = settings.manualCity;
  }

  if (lat !== null && lon !== null) {
    try {
      const { weather, aqi, pm25, pm10 } = await fetchWeatherAndAQI(lat, lon);
      const prevPressure = (cached && cached.weather && cached.weather.current && cached.weather.current.surface_pressure !== undefined)
        ? Number(cached.weather.current.surface_pressure)
        : null;

      const payload = {
        lat,
        lon,
        city: city || "CDMX",
        country: country || "MX",
        aqi: aqi !== null ? aqi : (cached ? cached.aqi : null),
        pm25: pm25 !== null ? pm25 : (cached ? cached.pm25 : null),
        pm10: pm10 !== null ? pm10 : (cached ? cached.pm10 : null),
        prevPressure,
        gpsFallback,
        weather,
        updatedAt: new Date().toISOString()
      };
      fm.writeString(cachePath, JSON.stringify(payload));
      return payload;
    } catch (netErr) {
      return cached;
    }
  }
  return cached;
}

async function geocodeCityName(queryName) {
  const q = encodeURIComponent(queryName.trim());
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${q}&count=1&language=es&format=json`;
  const req = new Request(url);
  req.timeoutInterval = 8;
  const res = await req.loadJSON();
  if (res && Array.isArray(res.results) && res.results.length > 0) {
    const r = res.results[0];
    return {
      name: r.name,
      lat: Number(r.latitude.toFixed(2)),
      lon: Number(r.longitude.toFixed(2))
    };
  }
  return null;
}

async function getNextEvent() {
  try {
    const events = await CalendarEvent.today();
    const now = new Date();
    const upcoming = events.filter(e => !e.isAllDay && e.endDate > now);
    if (upcoming.length > 0) {
      const ev = upcoming[0];
      const pad = (n) => String(n).padStart(2, "0");
      return `${pad(ev.startDate.getHours())}:${pad(ev.startDate.getMinutes())} ${ev.title}`;
    }
    const allDay = events.filter(e => e.isAllDay);
    if (allDay.length > 0) return allDay[0].title;
    return "Agenda libre hoy";
  } catch (e) {
    return "Agenda libre hoy";
  }
}

// ======================================================
// 3. UTILIDADES ASTRONÓMICAS, COLOR TÉRMICO Y BRIEFINGS
// ======================================================

function getMoonPhaseInfo(dateObj = new Date()) {
  const synodicMonth = 29.53058867;
  const knownNewMoon = new Date(Date.UTC(2000, 0, 6, 18, 14, 0));
  const daysSince = (dateObj.getTime() - knownNewMoon.getTime()) / 86400000;
  const phase = ((daysSince % synodicMonth) + synodicMonth) % synodicMonth;
  const age = phase / synodicMonth;

  if (age < 0.0625 || age >= 0.9375) return { name: "Luna Nueva", short: "Nueva", symbol: "moonphase.new.moon" };
  if (age < 0.1875) return { name: "Creciente", short: "Crec.", symbol: "moonphase.waxing.crescent" };
  if (age < 0.3125) return { name: "Cuarto Crec.", short: "C.Crec", symbol: "moonphase.first.quarter" };
  if (age < 0.4375) return { name: "Gibosa Crec.", short: "G.Crec", symbol: "moonphase.waxing.gibbous" };
  if (age < 0.5625) return { name: "Luna Llena", short: "Llena", symbol: "moonphase.full.moon" };
  if (age < 0.6875) return { name: "Gibosa Meng.", short: "G.Meng", symbol: "moonphase.waning.gibbous" };
  if (age < 0.8125) return { name: "Cuarto Meng.", short: "C.Meng", symbol: "moonphase.last.quarter" };
  return { name: "Menguante", short: "Meng.", symbol: "moonphase.waning.crescent" };
}

function getPressureTrendArrow(currentP, prevP) {
  if (currentP === null || prevP === null || !Number.isFinite(currentP) || !Number.isFinite(prevP)) return "";
  const diff = currentP - prevP;
  if (diff >= 1.2) return " ↗";
  if (diff <= -1.2) return " ↘";
  return " →";
}

function getDynamicTempColor(tempC, theme) {
  if (tempC <= 10) return "#64D2FF";
  if (tempC >= 26) return "#FF9F0A";
  return theme.forecast;
}

function getCachedHairline(colorHex, alpha) {
  const key = `${colorHex}_${alpha}`;
  if (HAIRLINE_CACHE.has(key)) return HAIRLINE_CACHE.get(key);
  const ctx = new DrawContext();
  ctx.size = new Size(400, 1);
  ctx.opaque = false;
  ctx.respectScreenScale = false;
  ctx.setFillColor(new Color(colorHex, alpha));
  ctx.fillRect(new Rect(0, 0, 400, 1));
  const img = ctx.getImage();
  HAIRLINE_CACHE.set(key, img);
  return img;
}

function findCurrentHourlyIndex(hourlyTimes) {
  if (!Array.isArray(hourlyTimes) || hourlyTimes.length === 0) return 0;
  const now = new Date();
  const pad = n => String(n).padStart(2, "0");
  const targetPrefix = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}`;
  const exactIdx = hourlyTimes.findIndex(t => String(t).startsWith(targetPrefix));
  if (exactIdx >= 0) return exactIdx;

  const nowMs = now.getTime();
  let bestIdx = 0;
  let bestDiff = Infinity;
  for (let i = 0; i < hourlyTimes.length; i++) {
    const ms = new Date(hourlyTimes[i]).getTime();
    if (!isNaN(ms)) {
      const diff = Math.abs(ms - nowMs);
      if (diff < bestDiff) {
        bestDiff = diff;
        bestIdx = i;
      }
    }
  }
  return bestIdx;
}

function getAqiLabel(aqi) {
  if (aqi === null || aqi === undefined) return "N/D";
  if (aqi <= 50) return `Buena (${aqi})`;
  if (aqi <= 100) return `Mod (${aqi})`;
  if (aqi <= 150) return `Reg (${aqi})`;
  return `Mala (${aqi})`;
}

function getWeatherDesc(code) {
  if (code === 0) return "Despejado";
  if (code <= 3) return "Nublado";
  if (code <= 48) return "Niebla";
  if (code <= 67) return "Lluvia";
  if (code <= 77) return "Nieve";
  if (code <= 82) return "Chubascos";
  if (code >= 95) return "Tormenta";
  return "Variable";
}

function getWeatherSFSymbol(code, isDay = 1) {
  if (code === 0) return isDay ? "sun.max.fill" : "moon.stars.fill";
  if (code === 1 || code === 2) return isDay ? "cloud.sun.fill" : "cloud.moon.fill";
  if (code === 3) return "cloud.fill";
  if (code <= 48) return "cloud.fog.fill";
  if (code <= 67) return "cloud.rain.fill";
  if (code <= 77) return "snowflake";
  if (code <= 82) return "cloud.heavyrain.fill";
  if (code >= 95) return "cloud.bolt.rain.fill";
  return "cloud.fill";
}

function formatCleanDate(dateObj) {
  const days = ["DOM", "LUN", "MAR", "MIE", "JUE", "VIE", "SAB"];
  const months = ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"];
  return `${days[dateObj.getDay()]} ${dateObj.getDate()} ${months[dateObj.getMonth()]}`;
}

function formatTimeShort(isoStr) {
  if (!isoStr) return "--:--";
  const d = new Date(isoStr);
  if (isNaN(d.getTime())) return "--:--";
  return d.toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit", hour12: false });
}

function getDayName(dateStr) {
  const days = ["DOM", "LUN", "MAR", "MIE", "JUE", "VIE", "SAB"];
  const [y, m, d] = dateStr.split("-").map(Number);
  return days[new Date(y, m - 1, d).getDay()];
}

function generateAdvice(data) {
  const w = data.weather;
  const curTemp = w.current.temperature_2m;
  const maxTemp = w.daily.temperature_2m_max[0];
  const minTemp = w.daily.temperature_2m_min[0];
  const wCode = w.current.weather_code;
  const nowHour = new Date().getHours();
  const baseIdx = findCurrentHourlyIndex(w.hourly.time);

  let next12Rain = 0;
  let rainHourStr = "";
  let maxUVNext = 0;

  for (let i = 0; i < 12; i++) {
    const idx = baseIdx + i;
    if (idx < w.hourly.precipitation_probability.length) {
      const prob = w.hourly.precipitation_probability[idx];
      if (prob > next12Rain) {
        next12Rain = prob;
        rainHourStr = w.hourly.time[idx].split("T")[1];
      }
      const uvVal = (w.hourly.uv_index && w.hourly.uv_index[idx]) || 0;
      if (uvVal > maxUVNext) maxUVNext = uvVal;
    }
  }

  if (wCode >= 95) {
    return {
      level: "danger",
      short: "Tormenta eléctrica activa",
      full: "[ALERTA] Tormenta eléctrica activa · Evita zonas abiertas"
    };
  }
  if (next12Rain >= 75) {
    return {
      level: "danger",
      short: `Lluvia fuerte ${next12Rain}% (${rainHourStr})`,
      full: `[ALERTA] Lluvia intensa ${next12Rain}% a las ${rainHourStr} · Lleva impermeable`
    };
  }
  if (curTemp >= 34) {
    return {
      level: "danger",
      short: `Calor extremo (${Math.round(curTemp)}°C)`,
      full: `[ALERTA] Calor extremo (${Math.round(curTemp)}°C) · Hidrátate y evita exposición`
    };
  }
  if (curTemp <= 7) {
    return {
      level: "danger",
      short: `Frío intenso (${Math.round(curTemp)}°C)`,
      full: `[ALERTA] Frío intenso (${Math.round(curTemp)}°C) · Usa abrigo térmico`
    };
  }
  if (maxUVNext >= 10) {
    return {
      level: "danger",
      short: `UV Extremo (${Math.round(maxUVNext)})`,
      full: `[ALERTA] Radiación UV extrema (${Math.round(maxUVNext)}) · Usa protección solar`
    };
  }

  if (data.aqi && data.aqi > 110) {
    return {
      level: "warn",
      short: `Aire malo (AQI ${data.aqi})`,
      full: `[AVISO] Calidad del aire baja (AQI ${data.aqi}) · Modera ejercicio exterior`
    };
  }
  if (next12Rain >= 45) {
    return {
      level: "warn",
      short: `Lluvia ${next12Rain}% (${rainHourStr})`,
      full: `[AVISO] Probabilidad de lluvia ${next12Rain}% cerca de ${rainHourStr} · Lleva paraguas`
    };
  }
  if (maxUVNext >= 7) {
    return {
      level: "warn",
      short: `UV alto (${Math.round(maxUVNext)}): bloqueador`,
      full: `[AVISO] Radiación UV alta (${Math.round(maxUVNext)}) · Usa bloqueador solar`
    };
  }
  if ((maxTemp - minTemp) >= 12 && nowHour < 18) {
    return {
      level: "warn",
      short: `Baja a ${Math.round(minTemp)}°: lleva suéter`,
      full: `[AVISO] Refrescará a ${Math.round(minTemp)}°C por la noche · Lleva suéter`
    };
  }
  if (curTemp <= 13) {
    return {
      level: "warn",
      short: `Fresco (${Math.round(curTemp)}°C): abrígate`,
      full: `[AVISO] Ambiente fresco (${Math.round(curTemp)}°C) · Usa chamarra ligera`
    };
  }

  return {
    level: "ok",
    short: "Clima estable y agradable",
    full: "[OK] Condiciones estables, cielo limpio y aire favorable"
  };
}

function buildSegmentSummary(w, dateKey, startHour, endHour) {
  let temps = [];
  let maxRain = 0;
  let rainTime = "";
  let maxUV = 0;
  let repCode = 0;

  for (let i = 0; i < w.hourly.time.length; i++) {
    const tStr = w.hourly.time[i];
    if (!tStr.startsWith(dateKey)) continue;
    const h = Number(tStr.split("T")[1].split(":")[0]);
    if (h >= startHour && h <= endHour) {
      temps.push(w.hourly.temperature_2m[i]);
      const r = w.hourly.precipitation_probability[i] || 0;
      if (r > maxRain) {
        maxRain = r;
        rainTime = tStr.split("T")[1];
      }
      const uv = (w.hourly.uv_index && w.hourly.uv_index[i]) || 0;
      if (uv > maxUV) maxUV = uv;
      if (h === Math.floor((startHour + endHour) / 2)) {
        repCode = (w.hourly.weather_code && w.hourly.weather_code[i]) || 0;
      }
    }
  }

  if (temps.length === 0) return null;
  const minT = Math.round(Math.min(...temps));
  const maxT = Math.round(Math.max(...temps));
  const desc = getWeatherDesc(repCode);

  return { minT, maxT, maxRain, rainTime, maxUV: Math.round(maxUV), desc, code: repCode };
}

async function evaluateWeatherAlertNotification(data, settings) {
  if (!data || !data.weather || !settings) return;

  let state = {};
  try {
    if (fm.fileExists(notifyStatePath)) {
      state = JSON.parse(fm.readString(notifyStatePath)) || {};
    }
  } catch (e) {}

  const now = new Date();
  const todayKey = getLocalDateKey(now);
  const w = data.weather;
  let stateChanged = false;

  for (const k of Object.keys(state)) {
    if (!k.includes(todayKey)) {
      delete state[k];
      stateChanged = true;
    }
  }

  if (settings.notificationsEnabled !== false) {
    const advice = generateAdvice(data);
    if (advice.level === "danger") {
      const dangerKey = `DANGER_${todayKey}_${advice.short}`;
      if (!state[dangerKey]) {
        try {
          const n = new Notification();
          n.title = `🚨 Clima CLI · ${data.city}`;
          n.body = advice.full;
          n.sound = "default";
          await n.schedule();
          state[dangerKey] = true;
          stateChanged = true;
        } catch (e) {}
      }
    }
  }

  if (settings.dailyBriefingsEnabled !== false) {
    const briefings = [
      {
        id: "MORNING",
        hour: 7,
        minute: 30,
        range: [7, 12],
        buildText: (seg) => {
          const tip = seg.maxRain >= 45
            ? `Lluvia ${seg.maxRain}% cerca de ${seg.rainTime}, lleva paraguas.`
            : (seg.minT <= 13 ? "Mañana fresca, sal con chamarra ligera." : "Sin lluvia prevista en la mañana.");
          return {
            title: `🌅 Inicio del día · ${data.city} (${seg.minT}°→${seg.maxT}°C)`,
            body: `${seg.desc}. Máxima del día ${Math.round(w.daily.temperature_2m_max[0])}°C. ${tip}`
          };
        }
      },
      {
        id: "NOON",
        hour: 13,
        minute: 0,
        range: [13, 19],
        buildText: (seg) => {
          const tip = seg.maxRain >= 40
            ? `Probabilidad de lluvia ${seg.maxRain}% a las ${seg.rainTime}.`
            : (seg.maxUV >= 7 ? `Índice UV alto (${seg.maxUV}), usa bloqueador.` : "Tarde estable y despejada.");
          return {
            title: `☀️ Tarde en ${data.city} · ${seg.maxT}°C`,
            body: `Resto de la tarde entre ${seg.minT}° y ${seg.maxT}°C (${seg.desc}). ${tip}`
          };
        }
      },
      {
        id: "NIGHT",
        hour: 20,
        minute: 30,
        range: [20, 23],
        buildText: (seg) => {
          const tomorrowMin = w.daily.temperature_2m_min[1] !== undefined ? Math.round(w.daily.temperature_2m_min[1]) : seg.minT;
          const tip = seg.maxRain >= 40
            ? `Posible lluvia (${seg.maxRain}%) esta noche.`
            : `Madrugada fresca hasta ${tomorrowMin}°C.`;
          return {
            title: `🌙 Noche en ${data.city} · ${seg.maxT}°→${seg.minT}°C`,
            body: `${seg.desc}, lluvia ${seg.maxRain}%. ${tip}`
          };
        }
      }
    ];

    for (const b of briefings) {
      const bKey = `BRIEFING_${b.id}_${todayKey}`;
      if (state[bKey]) continue;

      const triggerDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), b.hour, b.minute, 0);
      if (triggerDate.getTime() > now.getTime() - 10 * 60000) {
        const seg = buildSegmentSummary(w, todayKey, b.range[0], b.range[1]);
        if (seg) {
          const copy = b.buildText(seg);
          try {
            if (typeof Notification.removePending === "function") {
              await Notification.removePending([bKey]);
            }
            const n = new Notification();
            n.identifier = bKey;
            n.title = copy.title;
            n.body = copy.body;
            n.sound = "default";
            if (triggerDate.getTime() > now.getTime()) {
              n.setTriggerDate(triggerDate);
            }
            await n.schedule();
            state[bKey] = true;
            stateChanged = true;
          } catch (e) {}
        }
      }
    }
  }

  if (stateChanged) {
    try {
      fm.writeString(notifyStatePath, JSON.stringify(state, null, 2));
    } catch (e) {}
  }
}

// ======================================================
// 4. CONSTRUCCIÓN DE WIDGETS (OPTIMIZADA EN MEMORIA Y ALINEACIÓN)
// ======================================================

function createWidget(data, nextEvent, options = {}, existingSettings = null) {
  const settings = existingSettings || readSettings();
  const vCfg = resolveVisualConfig(settings);
  const theme = vCfg.theme;
  const footerStyle = vCfg.footerStyle || "tmux_sync";

  const family = config.widgetFamily || "large";
  const isSmall = family === "small";
  const isMedium = family === "medium";
  const isLarge = family === "large";
  const isInline = family === "accessoryInline";
  const isRectangular = family === "accessoryRectangular";
  const isCircular = family === "accessoryCircular";

  const widget = new ListWidget();
  widget.setPadding(0, 0, 0, 0);

  const grad = new LinearGradient();
  grad.colors = [new Color(theme.bgStart), new Color(theme.bgEnd)];
  grad.locations = [0, 1];
  widget.backgroundGradient = grad;

  const encodedName = encodeURIComponent(Script.name());
  const paramSuffix = args.widgetParameter ? `&widgetParam=${encodeURIComponent(args.widgetParameter)}` : "";
  widget.url = `scriptable:///run?scriptName=${encodedName}&refresh=1${paramSuffix}`;

  const refreshMs = options.immediateRefresh ? 1000 : APP_CONFIG.refreshIntervalMinutes * 60000;
  widget.refreshAfterDate = new Date(Date.now() + refreshMs);

  const addLine = (container, text, hexColor, fontSize = 10, bold = false) => {
    const txt = container.addText(text);
    txt.font = bold ? Font.boldMonospacedSystemFont(fontSize) : Font.mediumMonospacedSystemFont(fontSize);
    txt.textColor = new Color(hexColor);
    txt.lineLimit = 1;
    txt.minimumScaleFactor = 0.78;
    return txt;
  };

  const addSFSymbol = (container, symbolName, hexColor, ptSize = 12) => {
    try {
      const cacheKey = `${symbolName}_${ptSize}`;
      let symImage = SYMBOL_CACHE.get(cacheKey);
      if (!symImage) {
        const sym = SFSymbol.named(symbolName);
        if (!sym) return null;
        sym.applyFont(Font.mediumSystemFont(ptSize));
        symImage = sym.image;
        SYMBOL_CACHE.set(cacheKey, symImage);
      }
      const img = container.addImage(symImage);
      img.tintColor = new Color(hexColor);
      img.imageSize = new Size(ptSize, ptSize);
      return img;
    } catch (e) {
      return null;
    }
  };

  const addFullRow = (container, leftText, rightText, leftColor, rightColor, fontSize = 10, boldLeft = false, boldRight = false) => {
    const row = container.addStack();
    row.layoutHorizontally();
    row.centerAlignContent();
    addLine(row, leftText, leftColor, fontSize, boldLeft);
    row.addSpacer();
    if (rightText) {
      addLine(row, rightText, rightColor || leftColor, fontSize, boldRight);
    }
    return row;
  };

  const addIconRow = (container, symbolName, symbolColor, leftText, rightText, leftColor, rightColor, fontSize = 10, boldLeft = false) => {
    const row = container.addStack();
    row.layoutHorizontally();
    row.centerAlignContent();
    if (symbolName) {
      addSFSymbol(row, symbolName, symbolColor || leftColor, fontSize + 1.5);
      row.addSpacer(5);
    }
    addLine(row, leftText, leftColor, fontSize, boldLeft);
    row.addSpacer();
    if (rightText) {
      addLine(row, rightText, rightColor || leftColor, fontSize, false);
    }
    return row;
  };

  const addTerminalPromptFooter = (parent, syncTimeStr, compact = false) => {
    const footer = parent.addStack();
    footer.layoutHorizontally();
    footer.centerAlignContent();
    const fSize = compact ? TYPE_SCALE.footerCompact : TYPE_SCALE.footer;

    if (footerStyle === "zsh_suggest") {
      addLine(footer, "❯", theme.loc, fSize + 0.5, true);
      footer.addSpacer(4);
      addLine(footer, compact ? "sync" : "weather --watch", theme.muted, fSize, false);
      footer.addSpacer(2);
      addLine(footer, "│", theme.prompt, fSize + 0.5, true);
    } else if (footerStyle === "bash_classic") {
      addLine(footer, compact ? "$" : "user@ios:~/weather $", theme.prompt, fSize, true);
      footer.addSpacer(4);
      addLine(footer, "_", theme.loc, fSize + 0.5, true);
    } else {
      addLine(footer, compact ? "[0] zsh*" : "[0] 0:zsh*", theme.loc, fSize, true);
      footer.addSpacer(5);
      addLine(footer, "│", theme.border, fSize, false);
      footer.addSpacer(5);
      addLine(footer, compact ? "./sync _" : "$ ./sync --force _", theme.prompt, fSize, true);
    }

    footer.addSpacer();
    addSFSymbol(footer, "arrow.clockwise", theme.muted, fSize + 0.5);
    footer.addSpacer(3);
    addLine(footer, syncTimeStr, theme.muted, fSize, true);
  };

  const addMacWindowTitleBar = (titleText, rightText, pillText = null, pillColor = null, compact = false) => {
    const bar = widget.addStack();
    bar.centerAlignContent();
    bar.backgroundColor = new Color(theme.titleBarBg || theme.bgStart, 0.85);
    bar.setPadding(compact ? 5 : 6.5, compact ? 10 : 12, compact ? 5 : 6.5, compact ? 10 : 12);

    const dotSize = compact ? 7.5 : 8.5;
    const dotGap = compact ? 4.5 : 5.5;
    const colors = [MAC_DOTS.red, MAC_DOTS.yellow, MAC_DOTS.green];
    for (let i = 0; i < colors.length; i++) {
      const dot = bar.addStack();
      dot.size = new Size(dotSize, dotSize);
      dot.cornerRadius = dotSize / 2;
      dot.backgroundColor = new Color(colors[i]);
      if (i < colors.length - 1) bar.addSpacer(dotGap);
    }

    if (titleText) {
      bar.addSpacer(7);
      addLine(bar, titleText, theme.muted, compact ? TYPE_SCALE.windowTitleCompact : TYPE_SCALE.windowTitle, false);
    }

    bar.addSpacer();

    if (rightText) {
      addLine(bar, rightText, theme.date, compact ? TYPE_SCALE.windowTitleCompact : TYPE_SCALE.windowTitle, true);
    }

    if (pillText && pillColor) {
      bar.addSpacer(6);
      const pill = bar.addStack();
      pill.centerAlignContent();
      pill.backgroundColor = new Color(pillColor, 0.20);
      pill.borderColor = new Color(pillColor, 0.55);
      pill.borderWidth = 1;
      pill.cornerRadius = 6;
      pill.setPadding(1.5, 5.5, 1.5, 5.5);
      const pTxt = pill.addText(pillText);
      pTxt.textColor = new Color(pillColor);
      pTxt.font = Font.boldMonospacedSystemFont(compact ? TYPE_SCALE.pillCompact : TYPE_SCALE.pill);
      pTxt.lineLimit = 1;
    }

    const sepWrap = widget.addStack();
    const lineImg = sepWrap.addImage(getCachedHairline(theme.border, 0.85));
    lineImg.resizable = true;
  };

  const createTransparentPanel = (parent, padV = 7, padH = 9, customBorderHex = null) => {
    const box = parent.addStack();
    box.layoutVertically();
    box.borderColor = new Color(customBorderHex || theme.border);
    box.borderWidth = customBorderHex ? 1.3 : 1;
    box.cornerRadius = 8;
    box.setPadding(padV, padH, padV, padH);
    return box;
  };

  const renderHourlyTelemetryRows = (container, w, baseIdx, currentDesc, fontSize, iconSize, rowGap) => {
    let prevDesc = currentDesc;
    for (let i = 1; i <= 6; i++) {
      const idx = baseIdx + (i * 2);
      if (idx < w.hourly.time.length) {
        const hTime = w.hourly.time[idx].split("T")[1];
        const hTemp = Math.round(w.hourly.temperature_2m[idx]);
        const hFeels = (w.hourly.apparent_temperature && w.hourly.apparent_temperature[idx] !== undefined)
          ? Math.round(w.hourly.apparent_temperature[idx])
          : hTemp;
        const hRain = w.hourly.precipitation_probability[idx] || 0;
        const hCode = (w.hourly.weather_code && w.hourly.weather_code[idx]) || 0;
        const hWind = (w.hourly.wind_speed_10m && w.hourly.wind_speed_10m[idx] !== undefined)
          ? Math.round(w.hourly.wind_speed_10m[idx])
          : null;
        const hDesc = getWeatherDesc(hCode);
        const rowTempCol = getDynamicTempColor(hTemp, theme);

        const midColText = (hDesc === prevDesc && hWind !== null) ? `${hWind} km/h` : hDesc;
        prevDesc = hDesc;

        const hRow = container.addStack();
        hRow.layoutHorizontally();
        hRow.centerAlignContent();
        addSFSymbol(hRow, getWeatherSFSymbol(hCode, 1), rowTempCol, iconSize);
        hRow.addSpacer(6);
        addLine(hRow, hTime, theme.date, fontSize, true);
        hRow.addSpacer(8);
        addLine(hRow, `${String(hTemp).padStart(2, " ")}°C · Sens ${String(hFeels).padStart(2, " ")}°`, rowTempCol, fontSize, true);
        hRow.addSpacer();
        addLine(hRow, midColText, theme.muted, fontSize - 0.5, false);
        hRow.addSpacer(10);
        addSFSymbol(hRow, "drop.fill", hRain >= 40 ? theme.date : theme.muted, iconSize - 1.5);
        hRow.addSpacer(3);
        addLine(hRow, `${String(hRain).padStart(2, " ")}%`, hRain >= 40 ? theme.date : theme.muted, fontSize, true);
        if (i < 6) container.addSpacer(rowGap);
      }
    }
  };

  const renderDailyForecastRows = (container, w, countDays, fontSize, iconSize, rowGap) => {
    for (let d = 1; d <= countDays; d++) {
      if (d < w.daily.time.length) {
        const dName = getDayName(w.daily.time[d]);
        const dMin = Math.round(w.daily.temperature_2m_min[d]);
        const dMax = Math.round(w.daily.temperature_2m_max[d]);
        const dRain = w.daily.precipitation_probability_max[d] || 0;

        const dRow = container.addStack();
        dRow.layoutHorizontally();
        dRow.centerAlignContent();
        addSFSymbol(dRow, getWeatherSFSymbol(w.daily.weather_code[d], 1), theme.daily, iconSize);
        dRow.addSpacer(5);
        addLine(dRow, `${dName} `, theme.daily, fontSize, true);
        addLine(dRow, `↓${dMin}°`, "#64D2FF", fontSize, true);
        addLine(dRow, " / ", theme.muted, fontSize, false);
        addLine(dRow, `↑${dMax}°`, theme.temp, fontSize, true);
        dRow.addSpacer();
        addSFSymbol(dRow, "drop.fill", dRain >= 40 ? theme.forecast : theme.muted, iconSize - 1.5);
        dRow.addSpacer(2.5);
        addLine(dRow, `${dRain}%`, dRain >= 40 ? theme.forecast : theme.muted, fontSize, true);
        if (d < countDays) container.addSpacer(rowGap);
      }
    }
  };

  // Pantalla de bloqueo (Lock Screen)
  if (isCircular) {
    widget.setPadding(2, 2, 2, 2);
    const t = widget.addText(data ? `${Math.round(data.weather.current.temperature_2m)}°` : "--°");
    t.font = Font.boldMonospacedSystemFont(16);
    t.centerAlignText();
    const s = widget.addText("zsh");
    s.font = Font.semiboldMonospacedSystemFont(9);
    s.centerAlignText();
    return widget;
  }

  if (isInline) {
    if (!data) {
      widget.addText("zsh: offline");
    } else {
      const curT = Math.round(data.weather.current.temperature_2m);
      const desc = getWeatherDesc(data.weather.current.weather_code);
      widget.addText(`${data.city} ${curT}°C · ${desc}`);
    }
    return widget;
  }

  if (isRectangular) {
    widget.setPadding(3, 5, 3, 5);
    if (!data) {
      widget.addText("$ weather: sin datos");
    } else {
      const curT = Math.round(data.weather.current.temperature_2m);
      const desc = getWeatherDesc(data.weather.current.weather_code);
      const advice = generateAdvice(data);
      const l1 = widget.addText(`$ ${data.city} · ${curT}°C (${desc})`);
      l1.font = Font.boldMonospacedSystemFont(9.5);
      const l2 = widget.addText(`❯ ${advice.short}`);
      l2.font = Font.mediumMonospacedSystemFont(9);
    }
    return widget;
  }

  if (!data || !data.weather) {
    addMacWindowTitleBar("zsh", "", "OFFLINE", "#FF453A", isSmall);
    const body = widget.addStack();
    body.layoutVertically();
    body.setPadding(10, 10, 10, 10);
    body.addSpacer();
    addLine(body, "root@ios:~/weather $ init", theme.prompt, 11, true);
    addLine(body, "[ERROR] Abre Scriptable para sincronizar", "#FF453A", 10);
    body.addSpacer();
    addTerminalPromptFooter(body, "--:--", isSmall);
    return widget;
  }

  const w = data.weather;
  const now = new Date();
  const todayKey = getLocalDateKey(now);
  const cleanDate = formatCleanDate(now);
  const baseIdx = findCurrentHourlyIndex(w.hourly.time);
  const moonInfo = getMoonPhaseInfo(now);

  const curTemp = Math.round(w.current.temperature_2m);
  const feelsTemp = Math.round(w.current.apparent_temperature);
  const dewPoint = w.current.dew_point_2m !== undefined ? Math.round(w.current.dew_point_2m) : null;
  const pressure = w.current.surface_pressure !== undefined ? Math.round(w.current.surface_pressure) : null;
  const pressureArrow = getPressureTrendArrow(w.current.surface_pressure, data.prevPressure);
  const minTemp = Math.round(w.daily.temperature_2m_min[0]);
  const maxTemp = Math.round(w.daily.temperature_2m_max[0]);
  const hum = w.current.relative_humidity_2m;
  const wind = Math.round(w.current.wind_speed_10m);
  const gusts = w.current.wind_gusts_10m !== undefined ? Math.round(w.current.wind_gusts_10m) : null;
  const visKm = w.current.visibility !== undefined ? Math.round(w.current.visibility / 1000) : null;
  const isDay = w.current.is_day !== undefined ? w.current.is_day : 1;
  const uv = Math.round((w.hourly.uv_index && w.hourly.uv_index[baseIdx]) || 0);
  const uvMaxDay = (w.daily.uv_index_max && w.daily.uv_index_max[0] !== undefined) ? Math.round(w.daily.uv_index_max[0]) : uv;
  const sunrise = w.daily.sunrise[0].split("T")[1];
  const sunset = w.daily.sunset[0].split("T")[1];
  const desc = getWeatherDesc(w.current.weather_code);
  const weatherSymbol = getWeatherSFSymbol(w.current.weather_code, isDay);
  const aqiText = getAqiLabel(data.aqi);
  const advice = generateAdvice(data);
  const alertStyle = ALERT_STYLES[advice.level];
  const statusPillText = advice.level === "danger" ? "ALERTA" : (advice.level === "warn" ? "AVISO" : "OK");
  const syncClock = formatTimeShort(data.updatedAt);

  // ======================================================
  // 1. DISEÑO SMALL (2x2)
  // ======================================================
  if (isSmall) {
    addMacWindowTitleBar("", "Clima CLI", statusPillText, alertStyle.color, true);
    const body = widget.addStack();
    body.layoutVertically();
    body.setPadding(6, 8, 5, 8);

    const pMain = createTransparentPanel(body, 6, 8);
    addFullRow(pMain, "$ status -s", `UV ${uv}`, theme.prompt, theme.muted, TYPE_SCALE.sectionHeader, true);
    pMain.addSpacer(3);
    addFullRow(pMain, `${data.city}`, `Sens ${feelsTemp}°`, theme.loc, theme.muted, TYPE_SCALE.heroCity, true, false);
    pMain.addSpacer(3);

    const tempRow = pMain.addStack();
    tempRow.layoutHorizontally();
    tempRow.centerAlignContent();
    addSFSymbol(tempRow, weatherSymbol, theme.temp, 15);
    tempRow.addSpacer(5);
    addLine(tempRow, `${curTemp}°C · ${desc}`, theme.temp, 12.5, true);
    tempRow.addSpacer();

    pMain.addSpacer(3);
    addFullRow(pMain, `↑${maxTemp}° / ↓${minTemp}°`, `Hum ${hum}%`, theme.date, theme.forecast, TYPE_SCALE.bodyRowCompact);
    pMain.addSpacer(3);

    const astroRow = pMain.addStack();
    astroRow.layoutHorizontally();
    astroRow.centerAlignContent();
    addLine(astroRow, `Sol ↑${sunrise} ↓${sunset}`, theme.daily, TYPE_SCALE.bodyRowCompact - 0.5, false);
    astroRow.addSpacer();
    addSFSymbol(astroRow, moonInfo.symbol, theme.muted, 9.5);
    astroRow.addSpacer(2.5);
    addLine(astroRow, moonInfo.short, theme.muted, TYPE_SCALE.bodyRowCompact - 0.5, false);

    body.addSpacer(5);

    const pTip = createTransparentPanel(body, 4.5, 7, alertStyle.border);
    addIconRow(pTip, alertStyle.symbol, alertStyle.color, advice.short, "", alertStyle.color, null, TYPE_SCALE.bodyRowCompact - 0.5, true);

    body.addSpacer();
    addTerminalPromptFooter(body, syncClock, true);
    return widget;
  }

  // ======================================================
  // 2. DISEÑO MEDIUM (4x2)
  // ======================================================
  if (isMedium) {
    addMacWindowTitleBar("~/weather", `Clima CLI · ${cleanDate}`, statusPillText, alertStyle.color, false);
    const body = widget.addStack();
    body.layoutVertically();
    body.setPadding(6, 11, 5, 11);

    const midRow = body.addStack();
    midRow.layoutHorizontally();

    const leftBox = createTransparentPanel(midRow, 6, 8.5);
    addFullRow(leftBox, "user@ios:~/weather $", `UV ${uv}`, theme.prompt, theme.muted, TYPE_SCALE.sectionHeader, true);
    leftBox.addSpacer(2.5);
    addFullRow(leftBox, `${data.city}, ${data.country}`, `Hum ${hum}%`, theme.loc, theme.muted, TYPE_SCALE.heroCity - 1, true);
    leftBox.addSpacer(2.5);

    const mTempRow = leftBox.addStack();
    mTempRow.layoutHorizontally();
    mTempRow.centerAlignContent();
    addSFSymbol(mTempRow, weatherSymbol, theme.temp, 14.5);
    mTempRow.addSpacer(5);
    addLine(mTempRow, `${curTemp}°C · ${desc}`, theme.temp, 11.5, true);
    mTempRow.addSpacer();
    addLine(mTempRow, `Sens ${feelsTemp}°`, theme.date, TYPE_SCALE.bodyRowCompact, false);

    leftBox.addSpacer(2.5);
    addFullRow(leftBox, `↑${maxTemp}° / ↓${minTemp}°`, `Aire: ${aqiText}`, theme.date, theme.forecast, TYPE_SCALE.bodyRowCompact);
    leftBox.addSpacer(2.5);

    const mAstroRow = leftBox.addStack();
    mAstroRow.layoutHorizontally();
    mAstroRow.centerAlignContent();
    addLine(mAstroRow, `Sol ↑${sunrise} ↓${sunset}`, theme.daily, TYPE_SCALE.bodyRowCompact, false);
    mAstroRow.addSpacer();
    addSFSymbol(mAstroRow, moonInfo.symbol, theme.muted, 9.5);
    mAstroRow.addSpacer(3);
    addLine(mAstroRow, moonInfo.short, theme.muted, TYPE_SCALE.bodyRowCompact, false);

    midRow.addSpacer(6);

    const rightBox = createTransparentPanel(midRow, 6, 8.5);
    addFullRow(rightBox, "sys@ios:~/forecast $", "", theme.prompt, null, TYPE_SCALE.sectionHeader, true);
    rightBox.addSpacer(2.5);

    const idx2 = baseIdx + 2;
    const idx4 = baseIdx + 4;
    const idx6 = baseIdx + 6;
    const f1 = idx2 < w.hourly.time.length ? `${w.hourly.time[idx2].split("T")[1]}  ${Math.round(w.hourly.temperature_2m[idx2])}° (${w.hourly.precipitation_probability[idx2]}%)` : "--";
    const f2 = idx4 < w.hourly.time.length ? `${w.hourly.time[idx4].split("T")[1]}  ${Math.round(w.hourly.temperature_2m[idx4])}° (${w.hourly.precipitation_probability[idx4]}%)` : "--";
    const f3 = idx6 < w.hourly.time.length ? `${w.hourly.time[idx6].split("T")[1]}  ${Math.round(w.hourly.temperature_2m[idx6])}° (${w.hourly.precipitation_probability[idx6]}%)` : "--";

    addFullRow(rightBox, `+2H: ${f1}`, "", theme.forecast, null, TYPE_SCALE.bodyRowCompact);
    rightBox.addSpacer(2.5);
    addFullRow(rightBox, `+4H: ${f2}`, "", theme.forecast, null, TYPE_SCALE.bodyRowCompact);
    rightBox.addSpacer(2.5);
    addFullRow(rightBox, `+6H: ${f3}`, "", theme.forecast, null, TYPE_SCALE.bodyRowCompact);
    rightBox.addSpacer(2.5);
    addIconRow(rightBox, "wind", theme.daily, `${wind} km/h`, pressure ? `${pressure}hPa${pressureArrow}` : "", theme.daily, theme.muted, TYPE_SCALE.bodyRowCompact);
    rightBox.addSpacer(2.5);
    addIconRow(rightBox, "calendar", theme.cal, nextEvent, "", theme.cal, null, TYPE_SCALE.bodyRowCompact);

    body.addSpacer(5);

    const tipBox = createTransparentPanel(body, 5, 8.5, alertStyle.border);
    addIconRow(tipBox, alertStyle.symbol, alertStyle.color, advice.full, "", alertStyle.color, null, TYPE_SCALE.bodyRowCompact, true);

    body.addSpacer();
    addTerminalPromptFooter(body, syncClock, false);
    return widget;
  }

  // ======================================================
  // 3. DISEÑO LARGE (4x4)
  // ======================================================
  if (isLarge) {
    addMacWindowTitleBar("~/weather", `Clima CLI · ${cleanDate}`, statusPillText, alertStyle.color, false);
    const body = widget.addStack();
    body.layoutVertically();
    body.setPadding(7, 11, 6, 11);

    const p1 = createTransparentPanel(body, 7, 10);
    addFullRow(p1, "root@iphone:~/weather $ neofetch", `Aire: ${aqiText} · UV ${uv}`, theme.prompt, theme.date, TYPE_SCALE.sectionHeader, true);
    p1.addSpacer(4.5);

    const p1Row = p1.addStack();
    p1Row.layoutHorizontally();
    p1Row.centerAlignContent();

    addSFSymbol(p1Row, weatherSymbol, theme.temp, 32);
    p1Row.addSpacer(10);

    const infoCol = p1Row.addStack();
    infoCol.layoutVertically();
    addFullRow(infoCol, `${data.city}, ${data.country}`, `Hum ${hum}%`, theme.loc, theme.date, TYPE_SCALE.heroCity, true);
    addFullRow(infoCol, `${curTemp}°C · ${desc}`, `Sens ${feelsTemp}°C`, theme.temp, theme.temp, TYPE_SCALE.heroTemp - 1, true);
    const atmExtra = (pressure !== null && dewPoint !== null) ? `${pressure}hPa${pressureArrow} · Rocío ${dewPoint}°` : `Viento ${wind}km/h`;
    addFullRow(infoCol, `↑${maxTemp}° / ↓${minTemp}°`, atmExtra, theme.date, theme.forecast, TYPE_SCALE.subDetail);

    const lAstroRow = infoCol.addStack();
    lAstroRow.layoutHorizontally();
    lAstroRow.centerAlignContent();
    addLine(lAstroRow, `Sol: ↑${sunrise} ↓${sunset}`, theme.daily, TYPE_SCALE.subDetail, false);
    lAstroRow.addSpacer();
    addSFSymbol(lAstroRow, moonInfo.symbol, theme.muted, 10);
    lAstroRow.addSpacer(3.5);
    addLine(lAstroRow, moonInfo.name, theme.muted, TYPE_SCALE.subDetail, false);

    body.addSpacer(6);

    const p2 = createTransparentPanel(body, 7, 10);
    addFullRow(p2, "PRÓXIMAS 12 HORAS (TELEMETRÍA):", "LLUVIA", theme.prompt, theme.muted, TYPE_SCALE.sectionHeader, true);
    p2.addSpacer(4.5);
    renderHourlyTelemetryRows(p2, w, baseIdx, desc, TYPE_SCALE.bodyRow, 11, 3.5);

    body.addSpacer(6);

    const splitBottom = body.addStack();
    splitBottom.layoutHorizontally();

    const p3Left = createTransparentPanel(splitBottom, 7, 9.5);
    addFullRow(p3Left, "PRÓXIMOS 3 DÍAS:", "MÍN / MÁX", theme.prompt, theme.muted, TYPE_SCALE.sectionHeader, true);
    p3Left.addSpacer(4.5);
    renderDailyForecastRows(p3Left, w, 3, TYPE_SCALE.bodyRow, 11, 4);

    splitBottom.addSpacer(6);

    const p3Right = createTransparentPanel(splitBottom, 7, 9.5);
    addFullRow(p3Right, "AGENDA & SISTEMA:", "", theme.prompt, null, TYPE_SCALE.sectionHeader, true);
    p3Right.addSpacer(4.5);
    addIconRow(p3Right, "calendar", theme.cal, nextEvent, "", theme.cal, null, TYPE_SCALE.bodyRow, true);
    p3Right.addSpacer(4);
    addIconRow(p3Right, "wind", theme.date, `Ráfagas: ${gusts ? gusts + " km/h" : wind + " km/h"}`, "", theme.date, null, TYPE_SCALE.bodyRow);
    p3Right.addSpacer(4);
    addIconRow(p3Right, "eye.fill", theme.muted, `Visibilidad: ${visKm !== null ? visKm + " km" : "--"}`, "", theme.muted, null, TYPE_SCALE.bodyRow);

    body.addSpacer(6);

    const p4 = createTransparentPanel(body, 6, 9.5, alertStyle.border);
    addIconRow(p4, alertStyle.symbol, alertStyle.color, advice.full, "", alertStyle.color, null, TYPE_SCALE.subDetail, true);

    body.addSpacer();

    addTerminalPromptFooter(body, syncClock, false);
    return widget;
  }

  // ======================================================
  // 4. DISEÑO EXTRA LARGE (FALLBACK PANTALLA COMPLETA)
  // ======================================================
  addMacWindowTitleBar("~/weather", `Clima CLI · ${cleanDate}`, statusPillText, alertStyle.color, false);
  const xlBody = widget.addStack();
  xlBody.layoutVertically();
  xlBody.setPadding(10, 12, 8, 12);

  // MÓDULO 1: Cabecera Hero neofetch
  const p1 = createTransparentPanel(xlBody, 10, 11);
  addFullRow(p1, "root@iphone:~/weather $ neofetch", `Aire: ${aqiText} · UV ${uv}`, theme.prompt, theme.date, TYPE_SCALE.sectionHeader + 0.5, true);
  p1.addSpacer(7);

  const p1Row = p1.addStack();
  p1Row.layoutHorizontally();
  p1Row.centerAlignContent();

  addSFSymbol(p1Row, weatherSymbol, theme.temp, 38);
  p1Row.addSpacer(13);

  const infoCol = p1Row.addStack();
  infoCol.layoutVertically();
  addFullRow(infoCol, `${data.city}, ${data.country}`, `Hum ${hum}%`, theme.loc, theme.date, TYPE_SCALE.heroCity + 0.5, true);
  infoCol.addSpacer(3);
  addFullRow(infoCol, `${curTemp}°C · ${desc}`, `Sens ${feelsTemp}°C`, theme.temp, theme.temp, TYPE_SCALE.heroTemp + 0.5, true);
  infoCol.addSpacer(3);
  const atmExtra = (pressure !== null && dewPoint !== null) ? `${pressure}hPa${pressureArrow} · Rocío ${dewPoint}°` : `Viento ${wind}km/h`;
  addFullRow(infoCol, `↑${maxTemp}° / ↓${minTemp}°`, atmExtra, theme.date, theme.forecast, TYPE_SCALE.bodyRow);
  infoCol.addSpacer(3);

  const xlAstroRow = infoCol.addStack();
  xlAstroRow.layoutHorizontally();
  xlAstroRow.centerAlignContent();
  addLine(xlAstroRow, `Sol: ↑${sunrise} ↓${sunset}`, theme.daily, TYPE_SCALE.bodyRow, false);
  xlAstroRow.addSpacer();
  addSFSymbol(xlAstroRow, moonInfo.symbol, theme.muted, 11);
  xlAstroRow.addSpacer(4);
  addLine(xlAstroRow, moonInfo.name, theme.muted, TYPE_SCALE.bodyRow, false);

  xlBody.addSpacer(8);

  // MÓDULO 2: Resumen Ejecutivo del Día
  const pSegments = createTransparentPanel(xlBody, 9.5, 11);
  addFullRow(pSegments, "RESUMEN DEL DÍA (BLOQUES HORARIOS):", "LLUVIA", theme.prompt, theme.muted, TYPE_SCALE.sectionHeader + 0.5, true);
  pSegments.addSpacer(6);

  const segMorning = buildSegmentSummary(w, todayKey, 6, 12);
  const segNoon = buildSegmentSummary(w, todayKey, 13, 18);
  const segNight = buildSegmentSummary(w, todayKey, 19, 23);

  const segList = [
    { label: "MAÑANA (06–12h)", data: segMorning, isDay: 1 },
    { label: "TARDE  (13–18h)", data: segNoon, isDay: 1 },
    { label: "NOCHE  (19–23h)", data: segNight, isDay: 0 }
  ];

  for (let s = 0; s < segList.length; s++) {
    const item = segList[s];
    const sd = item.data;
    const row = pSegments.addStack();
    row.layoutHorizontally();
    row.centerAlignContent();
    addSFSymbol(row, sd ? getWeatherSFSymbol(sd.code, item.isDay) : "clock.fill", theme.date, 12);
    row.addSpacer(7);
    addLine(row, item.label, theme.date, TYPE_SCALE.bodyRow + 0.5, true);
    row.addSpacer();
    if (sd) {
      addLine(row, `↓${sd.minT}° / ↑${sd.maxT}°C · ${sd.desc}`, theme.temp, TYPE_SCALE.bodyRow + 0.5, false);
      row.addSpacer(10);
      addSFSymbol(row, "drop.fill", sd.maxRain >= 40 ? theme.forecast : theme.muted, 10);
      row.addSpacer(3);
      addLine(row, `${String(sd.maxRain).padStart(2, " ")}%`, sd.maxRain >= 40 ? theme.forecast : theme.muted, TYPE_SCALE.bodyRow + 0.5, true);
    } else {
      addLine(row, "Completado", theme.muted, TYPE_SCALE.bodyRow + 0.5, false);
    }
    if (s < segList.length - 1) pSegments.addSpacer(5.5);
  }

  xlBody.addSpacer(8);

  // MÓDULO 3: Tabla Horaria Alineada de 4 Columnas
  const p2 = createTransparentPanel(xlBody, 9.5, 11);
  addFullRow(p2, "PRÓXIMAS 12 HORAS (TELEMETRÍA):", "LLUVIA", theme.prompt, theme.muted, TYPE_SCALE.sectionHeader + 0.5, true);
  p2.addSpacer(6.5);
  renderHourlyTelemetryRows(p2, w, baseIdx, desc, TYPE_SCALE.bodyRow + 0.5, 11.5, 5);

  xlBody.addSpacer(8);

  // MÓDULO 4: Dos Columnas Equilibradas (Pronóstico 4 Días + Aire & Sistema)
  const splitBottom = xlBody.addStack();
  splitBottom.layoutHorizontally();

  const p3Left = createTransparentPanel(splitBottom, 9.5, 10);
  addFullRow(p3Left, "PRÓXIMOS 4 DÍAS:", "MÍN / MÁX", theme.prompt, theme.muted, TYPE_SCALE.sectionHeader + 0.5, true);
  p3Left.addSpacer(6);
  renderDailyForecastRows(p3Left, w, 4, TYPE_SCALE.bodyRow + 0.5, 11.5, 5.5);

  splitBottom.addSpacer(8);

  const p3Right = createTransparentPanel(splitBottom, 9.5, 10);
  addFullRow(p3Right, "AIRE & TELEMETRÍA:", "", theme.prompt, null, TYPE_SCALE.sectionHeader + 0.5, true);
  p3Right.addSpacer(6);
  addIconRow(p3Right, "aqi.medium", theme.loc, `PM2.5: ${data.pm25 !== null ? data.pm25 + " µg" : "--"}`, `UV ${uvMaxDay}`, theme.loc, theme.temp, TYPE_SCALE.bodyRow + 0.5);
  p3Right.addSpacer(5.5);
  addIconRow(p3Right, "wind", theme.date, `Ráfagas: ${gusts ? gusts + " km/h" : wind + " km/h"}`, "", theme.date, null, TYPE_SCALE.bodyRow + 0.5);
  p3Right.addSpacer(5.5);
  addIconRow(p3Right, "eye.fill", theme.muted, `Visib: ${visKm !== null ? visKm + " km" : "--"}`, "", theme.muted, null, TYPE_SCALE.bodyRow + 0.5);
  p3Right.addSpacer(5.5);
  addIconRow(p3Right, "calendar", theme.cal, nextEvent, "", theme.cal, null, TYPE_SCALE.bodyRow + 0.5, true);

  xlBody.addSpacer(8);

  // MÓDULO 5: Diagnóstico Semáforo
  const p4 = createTransparentPanel(xlBody, 8.5, 11, alertStyle.border);
  addIconRow(p4, alertStyle.symbol, alertStyle.color, advice.full, "", alertStyle.color, null, TYPE_SCALE.bodyRow + 0.5, true);

  xlBody.addSpacer();

  // MÓDULO 6: Pie de terminal híbrido tmux + ./sync
  addTerminalPromptFooter(xlBody, syncClock, false);
  return widget;
}

// ======================================================
// 5. PANEL DE CONTROL NATIVO APPLE HIG (WKWebView INTERACTIVO)
// ======================================================

function buildAppleHIGAppHTML(initialStateJSON) {
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
<style>
  :root {
    --bg: #F2F2F7;
    --card: #FFFFFF;
    --card-elevated: #FFFFFF;
    --text: #000000;
    --text-sec: #8E8E93;
    --sep: rgba(60, 60, 67, 0.14);
    --blue: #007AFF;
    --green: #34C759;
    --red: #FF3B30;
    --orange: #FF9500;
    --purple: #AF52DE;
    --indigo: #5856D6;
    --seg-bg: rgba(118, 118, 128, 0.12);
    --seg-thumb: #FFFFFF;
    --input-bg: rgba(118, 118, 128, 0.08);
    --nav-bg: rgba(242, 242, 247, 0.82);
  }
  @media (prefers-color-scheme: dark) {
    :root {
      --bg: #000000;
      --card: #1C1C1E;
      --card-elevated: #2C2C2E;
      --text: #FFFFFF;
      --text-sec: #8E8E93;
      --sep: rgba(84, 84, 88, 0.36);
      --blue: #0A84FF;
      --green: #30D158;
      --red: #FF453A;
      --orange: #FF9F0A;
      --purple: #BF5AF2;
      --indigo: #5E5CE6;
      --seg-bg: rgba(118, 118, 128, 0.24);
      --seg-thumb: #3A3A3C;
      --input-bg: rgba(118, 118, 128, 0.18);
      --nav-bg: rgba(28, 28, 30, 0.82);
    }
  }
  * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", sans-serif; }
  body { margin: 0; padding: 0; background: var(--bg); color: var(--text); overflow-x: hidden; user-select: none; -webkit-user-select: none; }

  .screen {
    position: fixed; inset: 0; background: var(--bg);
    overflow-y: auto; -webkit-overflow-scrolling: touch;
    transition: transform 0.34s cubic-bezier(0.28, 0.84, 0.42, 1), opacity 0.28s ease;
    padding-bottom: calc(34px + env(safe-area-inset-bottom));
  }
  .screen.hidden-right { transform: translateX(100%); pointer-events: none; }
  .screen.hidden-left { transform: translateX(-28%); opacity: 0.5; pointer-events: none; }

  .nav-bar {
    position: sticky; top: 0; z-index: 20;
    background: var(--nav-bg);
    backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
    border-bottom: 0.5px solid var(--sep);
    padding: calc(10px + env(safe-area-inset-top)) 16px 10px;
    display: flex; align-items: center; justify-content: space-between;
    min-height: 46px;
  }
  .nav-btn {
    color: var(--blue); font-size: 16px; font-weight: 400;
    background: none; border: none; padding: 4px 0; cursor: pointer;
    display: flex; align-items: center; gap: 4px;
  }
  .nav-btn.bold { font-weight: 600; }
  .nav-title { font-size: 16px; font-weight: 600; letter-spacing: -0.2px; }

  .large-title-wrap { padding: 14px 20px 6px; }
  .large-title { font-size: 28px; font-weight: 700; letter-spacing: -0.6px; margin: 0; }
  .large-subtitle { font-size: 13px; color: var(--text-sec); margin: 3px 0 0; }

  .section-header {
    font-size: 12px; font-weight: 600; color: var(--text-sec);
    text-transform: uppercase; letter-spacing: 0.4px;
    padding: 18px 20px 6px 32px;
  }
  .group-card {
    margin: 0 16px; background: var(--card);
    border-radius: 14px; overflow: hidden;
  }
  .row {
    display: flex; align-items: center; justify-content: space-between;
    padding: 12px 16px; min-height: 48px; position: relative;
    transition: background 0.15s ease;
  }
  .row.tappable:active { background: var(--seg-bg); }
  .row:not(:last-child)::after {
    content: ""; position: absolute; left: 54px; right: 0; bottom: 0;
    height: 0.5px; background: var(--sep);
  }
  .row.no-icon:not(:last-child)::after { left: 16px; }
  .row-left { display: flex; align-items: center; gap: 12px; flex: 1; min-width: 0; }
  .icon-badge {
    width: 28px; height: 28px; border-radius: 7px;
    display: flex; align-items: center; justify-content: center;
    color: #FFFFFF; flex-shrink: 0; font-size: 14px;
  }
  .row-text { display: flex; flex-direction: column; min-width: 0; }
  .row-title { font-size: 16px; font-weight: 400; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .row-sub { font-size: 12px; color: var(--text-sec); margin-top: 1px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .row-right { display: flex; align-items: center; gap: 6px; color: var(--text-sec); font-size: 15px; flex-shrink: 0; }
  .chevron { font-size: 17px; font-weight: 600; opacity: 0.45; }

  .gps-warning-banner {
    margin: 10px 16px 0; background: rgba(255, 159, 10, 0.16);
    border: 1px solid rgba(255, 159, 10, 0.45); border-radius: 13px;
    padding: 10px 14px; font-size: 12.5px; font-weight: 600; color: var(--orange);
    display: flex; align-items: center; justify-content: space-between; gap: 8px;
    cursor: pointer;
  }

  .hero-weather-card {
    margin: 10px 16px 0; background: var(--card); border-radius: 16px;
    padding: 15px 16px; box-shadow: 0 1px 3px rgba(0,0,0,0.04);
  }
  .hw-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px; }
  .hw-city { font-size: 16px; font-weight: 700; }
  .hw-temp { font-size: 28px; font-weight: 800; font-family: ui-monospace, Menlo, monospace; }
  .hw-meta { font-size: 12.5px; color: var(--text-sec); margin-bottom: 10px; }
  .hw-alert {
    padding: 8px 10px; border-radius: 10px; font-size: 12px; font-weight: 700;
    font-family: ui-monospace, Menlo, monospace;
  }

  .ios-switch {
    position: relative; width: 51px; height: 31px;
    background: var(--seg-bg); border-radius: 99px;
    transition: background 0.25s ease; cursor: pointer; flex-shrink: 0;
  }
  .ios-switch.on { background: var(--green); }
  .ios-switch::after {
    content: ""; position: absolute; top: 2px; left: 2px;
    width: 27px; height: 27px; border-radius: 50%; background: #FFF;
    box-shadow: 0 2px 5px rgba(0,0,0,0.22);
    transition: transform 0.25s cubic-bezier(0.3, 1.3, 0.3, 1);
  }
  .ios-switch.on::after { transform: translateX(20px); }

  .seg-control {
    display: flex; background: var(--seg-bg); border-radius: 9px; padding: 2px;
  }
  .seg-btn {
    flex: 1; border: none; background: transparent; color: var(--text);
    font-size: 12px; font-weight: 600; padding: 6px 6px; border-radius: 7px;
    cursor: pointer; transition: all 0.2s ease;
  }
  .seg-btn.active {
    background: var(--seg-thumb);
    box-shadow: 0 1px 3px rgba(0,0,0,0.14);
  }

  .preview-stage {
    margin: 12px 16px; border-radius: 22px; padding: 18px 14px;
    background: radial-gradient(circle at 20% 20%, #10B981 0%, #065F46 45%, #0F172A 100%);
    box-shadow: 0 10px 25px rgba(0,0,0,0.18);
  }
  .theme-grid {
    display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px;
    margin: 12px 16px;
  }
  .theme-tile {
    background: var(--card); border-radius: 14px; padding: 12px;
    border: 2px solid transparent; cursor: pointer;
    transition: transform 0.15s ease, border-color 0.2s ease;
  }
  .theme-tile:active { transform: scale(0.97); }
  .theme-tile.selected { border-color: var(--blue); }
  .tt-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; }
  .tt-swatch {
    width: 32px; height: 32px; border-radius: 9px;
    border: 1px solid rgba(128,128,128,0.25);
    display: flex; align-items: center; justify-content: center;
    font-family: ui-monospace, Menlo, monospace; font-weight: 800; font-size: 12px;
  }
  .tt-check {
    width: 20px; height: 20px; border-radius: 50%; background: var(--blue);
    color: #FFF; font-size: 12px; font-weight: 700;
    display: flex; align-items: center; justify-content: center;
    opacity: 0; transition: opacity 0.2s ease;
  }
  .theme-tile.selected .tt-check { opacity: 1; }
  .tt-name { font-size: 13px; font-weight: 600; }

  .form-group { padding: 11px 16px; display: flex; flex-direction: column; gap: 6px; }
  .form-label { font-size: 12px; font-weight: 600; color: var(--text-sec); }
  .ios-input {
    width: 100%; background: var(--input-bg); border: 1px solid transparent;
    border-radius: 10px; padding: 11px 12px; font-size: 16px; color: var(--text);
    outline: none;
  }
  .ios-input:focus { border-color: var(--blue); }

  .primary-action-btn {
    margin: 16px 16px 0; width: calc(100% - 32px);
    background: var(--blue); color: #FFFFFF; border: none;
    border-radius: 13px; padding: 13px; font-size: 16px; font-weight: 600;
    cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px;
  }

  @keyframes spin { to { transform: rotate(360deg); } }
  .spinner {
    width: 15px; height: 15px; border: 2px solid currentColor;
    border-top-color: transparent; border-radius: 50%;
    animation: spin 0.75s linear infinite; display: inline-block;
  }

  .toast {
    position: fixed; top: calc(14px + env(safe-area-inset-top)); left: 50%;
    transform: translate(-50%, -140%); z-index: 100;
    background: var(--card-elevated); color: var(--text);
    padding: 10px 18px; border-radius: 99px;
    box-shadow: 0 8px 24px rgba(0,0,0,0.24);
    border: 0.5px solid var(--sep);
    font-size: 13.5px; font-weight: 600;
    transition: transform 0.32s cubic-bezier(0.28, 0.84, 0.42, 1);
    white-space: nowrap;
  }
  .toast.show { transform: translate(-50%, 0); }

  .code-pill {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    background: var(--seg-bg); padding: 2px 7px; border-radius: 6px;
    font-size: 13px; color: var(--blue); font-weight: 600;
  }
</style>
</head>
<body>

<div id="toast" class="toast">Listo</div>

<!-- ==================== PANTALLA 1: MENÚ PRINCIPAL ==================== -->
<div id="screen-main" class="screen">
  <div class="nav-bar">
    <span style="width:60px"></span>
    <span class="nav-title">Clima CLI</span>
    <button class="nav-btn bold" onclick="closeApp()">Listo</button>
  </div>

  <div class="large-title-wrap">
    <h1 class="large-title">Clima CLI</h1>
    <p class="large-subtitle">SF Symbols · Unified Typography · tmux &amp; zsh</p>
  </div>

  <div id="gps-fallback-banner" class="gps-warning-banner" style="display:none;" onclick="navigateTo('screen-city')">
    <span>⚠️ GPS no disponible · Toca aquí para fijar tu ciudad</span>
    <span>›</span>
  </div>

  <div class="hero-weather-card">
    <div class="hw-top">
      <div>
        <div class="hw-city" id="hw-city">Ciudad de México</div>
        <div class="hw-meta" id="hw-meta" style="margin:2px 0 0;">Cargando telemetría...</div>
      </div>
      <div class="hw-temp" id="hw-temp">--°C</div>
    </div>
    <div id="hw-alert" class="hw-alert" style="margin-top:8px;">[OK] Sistema listo</div>
  </div>

  <div class="section-header">Telemetría</div>
  <div class="group-card">
    <div class="row tappable" onclick="triggerSync()">
      <div class="row-left">
        <div class="icon-badge" style="background: var(--green);"><span id="sync-icon">↻</span></div>
        <div class="row-text">
          <span class="row-title" id="sync-title" style="color: var(--green); font-weight: 600;">Actualizar clima y calidad del aire</span>
          <span class="row-sub">Consulta Open-Meteo, AQI, PM2.5, UV y calendario</span>
        </div>
      </div>
    </div>
  </div>

  <div class="section-header">Apariencia del Widget</div>
  <div class="group-card">
    <div class="row tappable" onclick="navigateTo('screen-themes')">
      <div class="row-left">
        <div class="icon-badge" style="background: var(--purple);">🎨</div>
        <div class="row-text">
          <span class="row-title">Tema de terminal</span>
          <span class="row-sub">Paletas CLI clásicas y temas macOS</span>
        </div>
      </div>
      <div class="row-right">
        <span id="current-theme-label">Rainbow (Multicolor Neón)</span>
        <span class="chevron">›</span>
      </div>
    </div>

    <div class="row tappable" onclick="navigateTo('screen-footer')">
      <div class="row-left">
        <div class="icon-badge" style="background: var(--blue); font-family:monospace; font-weight:700;">$_</div>
        <div class="row-text">
          <span class="row-title">Pie de terminal (Prompt)</span>
          <span class="row-sub">Estilo tmux + ./sync, Zsh o Bash</span>
        </div>
      </div>
      <div class="row-right">
        <span id="current-footer-label">tmux + ./sync</span>
        <span class="chevron">›</span>
      </div>
    </div>

    <div class="row tappable" onclick="navigateTo('screen-preview')">
      <div class="row-left">
        <div class="icon-badge" style="background: var(--indigo);"></div>
        <div class="row-text">
          <span class="row-title">Vista previa por tamaño</span>
          <span class="row-sub">Small, Medium, Large, Extra Large y Lock</span>
        </div>
      </div>
      <div class="row-right">
        <span>Abrir</span>
        <span class="chevron">›</span>
      </div>
    </div>
  </div>

  <div class="section-header">Ubicación y Notificaciones</div>
  <div class="group-card">
    <div class="row">
      <div class="row-left">
        <div class="icon-badge" style="background: var(--blue);">📍</div>
        <div class="row-text">
          <span class="row-title">Ubicación automática (GPS)</span>
          <span class="row-sub">Detecta tu municipio o ciudad al moverte</span>
        </div>
      </div>
      <div id="gps-switch" class="ios-switch on" onclick="toggleGPS()"></div>
    </div>

    <div id="manual-city-row" class="row tappable" style="display:none;" onclick="navigateTo('screen-city')">
      <div class="row-left">
        <div class="icon-badge" style="background: var(--orange);">🏙️</div>
        <div class="row-text">
          <span class="row-title">Ciudad fija</span>
          <span class="row-sub">Se usa cuando el GPS está desactivado</span>
        </div>
      </div>
      <div class="row-right">
        <span id="manual-city-label">Ciudad de México</span>
        <span class="chevron">›</span>
      </div>
    </div>

    <div class="row">
      <div class="row-left">
        <div class="icon-badge" style="background: var(--indigo);">🔔</div>
        <div class="row-text">
          <span class="row-title">Briefings diarios (3 al día)</span>
          <span class="row-sub">Mañana (07:30), Mediodía (13:00) y Noche (20:30)</span>
        </div>
      </div>
      <div id="briefing-switch" class="ios-switch on" onclick="toggleBriefings()"></div>
    </div>

    <div class="row">
      <div class="row-left">
        <div class="icon-badge" style="background: var(--red);">🚨</div>
        <div class="row-text">
          <span class="row-title">Alertas críticas en tiempo real</span>
          <span class="row-sub">Tormentas, UV extremo o lluvia ≥75%</span>
        </div>
      </div>
      <div id="notif-switch" class="ios-switch on" onclick="toggleNotifications()"></div>
    </div>

    <div class="row tappable" onclick="navigateTo('screen-help')">
      <div class="row-left">
        <div class="icon-badge" style="background: #8E8E93;">?</div>
        <div class="row-text">
          <span class="row-title">Guía de uso y primeros pasos</span>
          <span class="row-sub">Configuración inicial, toque rápido y parámetros</span>
        </div>
      </div>
      <div class="row-right">
        <span class="chevron">›</span>
      </div>
    </div>
  </div>
</div>

<!-- ==================== PANTALLA 2: ESTUDIO DE TEMAS EN VIVO ==================== -->
<div id="screen-themes" class="screen hidden-right">
  <div class="nav-bar">
    <button class="nav-btn" onclick="goBack()">‹ Ajustes</button>
    <span class="nav-title">Tema CLI</span>
    <button class="nav-btn bold" onclick="applyThemeAndBack()">Aplicar</button>
  </div>

  <div class="preview-stage">
    <div id="theme-preview-mount" style="display:flex; justify-content:center;"></div>
  </div>

  <div class="section-header">Selecciona una paleta</div>
  <div id="theme-grid" class="theme-grid"></div>
</div>

<!-- ==================== PANTALLA 2B: SELECTOR DE PIE DE TERMINAL ==================== -->
<div id="screen-footer" class="screen hidden-right">
  <div class="nav-bar">
    <button class="nav-btn" onclick="goBack()">‹ Ajustes</button>
    <span class="nav-title">Pie de Terminal</span>
    <span style="width:60px"></span>
  </div>

  <div class="preview-stage">
    <div id="footer-preview-mount" style="display:flex; justify-content:center;"></div>
  </div>

  <div class="section-header">Estilo de línea de comandos</div>
  <div id="footer-options-card" class="group-card"></div>
</div>

<!-- ==================== PANTALLA 3: VISTA PREVIA POR TAMAÑO ==================== -->
<div id="screen-preview" class="screen hidden-right">
  <div class="nav-bar">
    <button class="nav-btn" onclick="goBack()">‹ Ajustes</button>
    <span class="nav-title">Vista Previa</span>
    <span style="width:60px"></span>
  </div>

  <div style="margin: 12px 16px 8px;">
    <div class="seg-control">
      <button id="sz-small" class="seg-btn" onclick="setPreviewSize('small')">Small</button>
      <button id="sz-medium" class="seg-btn active" onclick="setPreviewSize('medium')">Medium</button>
      <button id="sz-large" class="seg-btn" onclick="setPreviewSize('large')">Large</button>
      <button id="sz-xlarge" class="seg-btn" onclick="setPreviewSize('xlarge')">XL</button>
      <button id="sz-lock" class="seg-btn" onclick="setPreviewSize('lock')">Lock</button>
    </div>
  </div>

  <div class="preview-stage" style="min-height: 245px; display:flex; align-items:center; justify-content:center;">
    <div id="size-preview-mount" style="width:100%; display:flex; justify-content:center;"></div>
  </div>

  <div class="section-header">Formato seleccionado</div>
  <div class="group-card" style="padding: 12px 16px; font-size: 13px; color: var(--text-sec); line-height: 1.45;" id="preview-size-desc">
    Widget Mediano (4x2): Doble panel lleno con Sol, Fase Lunar, 3 horas y barra tmux.
  </div>
</div>

<!-- ==================== PANTALLA 4: CIUDAD FIJA ==================== -->
<div id="screen-city" class="screen hidden-right">
  <div class="nav-bar">
    <button class="nav-btn" onclick="goBack()">‹ Ajustes</button>
    <span class="nav-title">Ciudad Fija</span>
    <button class="nav-btn bold" onclick="saveCity()">Guardar</button>
  </div>

  <div class="section-header">Buscar ubicación</div>
  <div class="group-card">
    <div class="form-group">
      <label class="form-label">Nombre de la ciudad</label>
      <input id="input-city" class="ios-input" type="text" placeholder="Ej. Guadalajara, Monterrey, Madrid">
    </div>
  </div>
  <button id="btn-save-city" class="primary-action-btn" onclick="saveCity()">Buscar y Sincronizar</button>
</div>

<!-- ==================== PANTALLA 5: GUÍA CLI ==================== -->
<div id="screen-help" class="screen hidden-right">
  <div class="nav-bar">
    <button class="nav-btn" onclick="goBack()">‹ Ajustes</button>
    <span class="nav-title">Guía CLI</span>
    <span style="width:60px"></span>
  </div>

  <div class="section-header">Primeros pasos (Usuarios nuevos)</div>
  <div class="group-card" style="padding: 14px 16px; font-size: 14px; line-height: 1.5; margin-bottom: 6px;">
    1. Acepta los permisos de <strong>Ubicación</strong> y <strong>Notificaciones</strong> al abrir por primera vez.<br>
    2. Si prefieres no usar GPS o usas iPad sin GPS, desactívalo y escribe tu ciudad manualmente.<br>
    3. Añade el widget en tu pantalla de inicio en tamaño <strong>Small, Medium, Large o Extra Large</strong>.
  </div>

  <div class="section-header">Toque rápido para refrescar</div>
  <div class="group-card" style="padding: 14px 16px; font-size: 14px; line-height: 1.5;">
    1. Mantén presionado el widget > <strong>Editar widget</strong>.<br>
    2. En <strong>When Interacting</strong>, selecciona <strong>Open URL</strong>.<br>
    3. Al tocar el widget, ejecutará el comando <span class="code-pill">./sync --force</span> al instante.
  </div>

  <div class="section-header">Temas por parámetro (Parameter)</div>
  <div class="group-card">
    <div class="row no-icon">
      <div class="row-text">
        <span class="row-title"><span class="code-pill">rainbow</span> · <span class="code-pill">macos</span> · <span class="code-pill">oled</span> · <span class="code-pill">midnight</span></span>
        <span class="row-sub">Estilo minimalista Apple & macOS</span>
      </div>
    </div>
    <div class="row no-icon">
      <div class="row-text">
        <span class="row-title"><span class="code-pill">matrix</span> · <span class="code-pill">amber</span> · <span class="code-pill">dracula</span> · <span class="code-pill">light</span></span>
        <span class="row-sub">Temas clásicos de terminal</span>
      </div>
    </div>
  </div>
</div>

<script>
  let STATE = ${initialStateJSON};
  let navStack = ["screen-main"];
  let draftTheme = STATE.settings.theme || "rainbow";
  let currentPreviewSize = "medium";

  function sendBridge(action, payload = {}) {
    window.location.href = "jbda://cliweather?data=" + encodeURIComponent(JSON.stringify({ action, ...payload }));
  }

  function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
  }

  function navigateTo(screenId) {
    const current = navStack[navStack.length - 1];
    if (current === screenId) return;
    document.getElementById(current).classList.add("hidden-left");
    const target = document.getElementById(screenId);
    target.classList.remove("hidden-right", "hidden-left");
    navStack.push(screenId);

    if (screenId === "screen-themes") {
      draftTheme = STATE.settings.theme || "rainbow";
      renderThemeStudio();
    } else if (screenId === "screen-footer") {
      renderFooterStudio();
    } else if (screenId === "screen-preview") {
      renderSizePreview();
    } else if (screenId === "screen-city") {
      document.getElementById("input-city").value = STATE.settings.manualCity || "";
    }
  }

  function goBack() {
    if (navStack.length <= 1) return;
    const closing = navStack.pop();
    const prev = navStack[navStack.length - 1];
    document.getElementById(closing).classList.add("hidden-right");
    document.getElementById(prev).classList.remove("hidden-left");
  }

  function closeApp() {
    sendBridge("close");
  }

  function renderMain() {
    const s = STATE.settings;
    const tObj = STATE.themes[s.theme] || STATE.themes.rainbow;
    document.getElementById("current-theme-label").textContent = tObj.name;

    const fObj = STATE.footerStyles[s.footerStyle] || STATE.footerStyles.tmux_sync;
    document.getElementById("current-footer-label").textContent = fObj.name;

    const useGPS = s.useGPS !== false;
    document.getElementById("gps-switch").classList.toggle("on", useGPS);
    document.getElementById("manual-city-row").style.display = useGPS ? "none" : "flex";
    document.getElementById("manual-city-label").textContent = s.manualCity || "Ciudad de México";
    document.getElementById("briefing-switch").classList.toggle("on", s.dailyBriefingsEnabled !== false);
    document.getElementById("notif-switch").classList.toggle("on", s.notificationsEnabled !== false);

    const gpsBanner = document.getElementById("gps-fallback-banner");
    if (gpsBanner) {
      gpsBanner.style.display = (useGPS && STATE.summary && STATE.summary.gpsFallback) ? "flex" : "none";
    }

    if (STATE.summary) {
      document.getElementById("hw-city").textContent = STATE.summary.city + ", " + STATE.summary.country;
      document.getElementById("hw-temp").textContent = STATE.summary.curTemp + "°C";
      document.getElementById("hw-meta").textContent = STATE.summary.desc + " · Sens " + STATE.summary.feelsTemp + "° · Hum " + STATE.summary.hum + "% · Aire: " + STATE.summary.aqiText;

      const al = document.getElementById("hw-alert");
      const lvl = STATE.summary.advice.level;
      const col = lvl === "danger" ? "#FF453A" : (lvl === "warn" ? "#FF9F0A" : "#30D158");
      al.style.background = col + "22";
      al.style.color = col;
      al.textContent = STATE.summary.advice.full;
    }
  }

  function triggerSync() {
    document.getElementById("sync-icon").innerHTML = '<span class="spinner"></span>';
    document.getElementById("sync-title").textContent = "Consultando telemetría...";
    sendBridge("sync");
  }

  function onStateUpdated(newState, msg) {
    STATE = newState;
    document.getElementById("sync-icon").textContent = "↻";
    document.getElementById("sync-title").textContent = "Actualizar clima y calidad del aire";
    const btnCity = document.getElementById("btn-save-city");
    if (btnCity) {
      btnCity.disabled = false;
      btnCity.textContent = "Buscar y Sincronizar";
    }
    renderMain();
    if (msg) showToast(msg);
  }

  function toggleGPS() {
    const next = STATE.settings.useGPS === false;
    STATE.settings.useGPS = next;
    renderMain();
    sendBridge("saveSetting", { key: "useGPS", value: next });
    showToast(next ? "GPS automático activado" : "Modo ciudad fija");
  }

  function toggleBriefings() {
    const next = STATE.settings.dailyBriefingsEnabled === false;
    STATE.settings.dailyBriefingsEnabled = next;
    renderMain();
    sendBridge("saveSetting", { key: "dailyBriefingsEnabled", value: next });
    showToast(next ? "Briefings diarios activados" : "Briefings diarios desactivados");
  }

  function toggleNotifications() {
    const next = STATE.settings.notificationsEnabled === false;
    STATE.settings.notificationsEnabled = next;
    renderMain();
    sendBridge("saveSetting", { key: "notificationsEnabled", value: next });
    showToast(next ? "Alertas críticas activadas" : "Alertas críticas desactivadas");
  }

  function saveCity() {
    const city = document.getElementById("input-city").value.trim();
    if (!city) return;
    const btn = document.getElementById("btn-save-city");
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner"></span> Buscando coordenadas...';
    sendBridge("saveCity", { city });
    goBack();
  }

  /* ==================== SIMULADOR CLI + VENTANA macOS ==================== */
  function buildCliSimHTML(themeKey, sizeMode, overrideFooter = null) {
    const t = STATE.themes[themeKey] || STATE.themes.rainbow;
    const fStyle = overrideFooter || STATE.settings.footerStyle || "tmux_sync";
    const sum = STATE.summary || {
      city: "CDMX",
      country: "MX",
      curTemp: 21,
      feelsTemp: 20,
      minTemp: 11,
      maxTemp: 24,
      hum: 45,
      wind: 12,
      uv: 6,
      sunrise: "06:52",
      sunset: "17:58",
      desc: "Despejado",
      aqiText: "Buena (32)",
      nextEvent: "15:00 Reunión",
      hourlyRows: [
        { time: "15:00", temp: 23, desc: "Despejado", rain: 10 },
        { time: "17:00", temp: 20, desc: "Nublado", rain: 15 },
        { time: "19:00", temp: 16, desc: "Despejado", rain: 0 }
      ],
      dailyRows: [
        { day: "MAR", min: 10, max: 24, rain: 10 },
        { day: "MIE", min: 11, max: 25, rain: 0 },
        { day: "JUE", min: 10, max: 23, rain: 20 }
      ],
      advice: { level: "ok", short: "Clima estable y agradable", full: "[OK] Condiciones estables y aire favorable" }
    };

    const alCol = sum.advice.level === "danger" ? "#FF453A" : (sum.advice.level === "warn" ? "#FFD60A" : "#32D74B");
    const pillTag = sum.advice.level === "danger" ? "ALERTA" : (sum.advice.level === "warn" ? "AVISO" : "OK");

    const promptFooter = (compact) => {
      let leftHTML = "";
      if (fStyle === "zsh_suggest") {
        leftHTML = \`<strong style="color:\${t.loc};">❯</strong> <span style="color:\${t.muted};">\${compact ? "sync" : "weather --watch"}</span><strong style="color:\${t.prompt};">│</strong>\`;
      } else if (fStyle === "bash_classic") {
        leftHTML = \`<strong style="color:\${t.prompt};">\${compact ? "$" : "user@ios:~/weather $"}</strong> <strong style="color:\${t.loc};">_</strong>\`;
      } else {
        leftHTML = \`<strong style="color:\${t.loc};">\${compact ? "[0] zsh*" : "[0] 0:zsh*"}</strong> <span style="color:\${t.border};">│</span> <strong style="color:\${t.prompt};">\${compact ? "./sync _" : "$ ./sync --force _"}</strong>\`;
      }
      return \`
        <div style="display:flex; justify-content:space-between; align-items:center; font-size:\${compact ? "7.5px" : "8px"}; padding-top:1px;">
          <div>\${leftHTML}</div>
          <span style="color:\${t.muted}; font-weight:700;">↻ 21:30</span>
        </div>\`;
    };

    const macBar = (title, right) => \`
      <div style="background:\${t.titleBarBg || t.bgStart}; padding:5px 10px; display:flex; align-items:center; justify-content:space-between; border-bottom:1px solid \${t.border};">
        <div style="display:flex; align-items:center; gap:6px;">
          <div style="display:flex; gap:4.5px;">
            <i style="width:7.5px; height:7.5px; border-radius:50%; background:#FF5F56; display:block;"></i>
            <i style="width:7.5px; height:7.5px; border-radius:50%; background:#FFBD2E; display:block;"></i>
            <i style="width:7.5px; height:7.5px; border-radius:50%; background:#27C93F; display:block;"></i>
          </div>
          \${title ? \`<span style="font-family:ui-monospace,Menlo,monospace; font-size:8.5px; color:\${t.muted};">\${title}</span>\` : ""}
        </div>
        <div style="display:flex; align-items:center; gap:5px;">
          <span style="font-family:ui-monospace,Menlo,monospace; font-size:9px; font-weight:700; color:\${t.date};">\${right}</span>
          <span style="font-family:ui-monospace,Menlo,monospace; font-size:7.5px; font-weight:800; color:\${alCol}; background:\${alCol}33; border:1px solid \${alCol}88; padding:1px 5px; border-radius:5px;">\${pillTag}</span>
        </div>
      </div>\`;

    if (sizeMode === "lock") {
      return \`
        <div style="display:flex; flex-direction:column; align-items:center; gap:12px; color:#FFF; padding:6px 0;">
          <div style="font-size:42px; font-weight:700; letter-spacing:-1px; line-height:1;">09:41</div>
          <div style="background:rgba(255,255,255,0.15); backdrop-filter:blur(10px); border-radius:12px; padding:8px 14px; width:215px; font-family:ui-monospace,Menlo,monospace;">
            <div style="font-size:10px; font-weight:700;">$ \${sum.city} · \${sum.curTemp}°C (\${sum.desc})</div>
            <div style="font-size:9.5px; opacity:0.9; margin-top:2px;">❯ \${sum.advice.short}</div>
          </div>
        </div>\`;
    }

    if (sizeMode === "small") {
      return \`
        <div style="width:170px; height:170px; border-radius:22px; overflow:hidden; background:linear-gradient(180deg,\${t.bgStart},\${t.bgEnd}); border:1px solid \${t.border}; box-shadow:0 10px 24px rgba(0,0,0,0.38); display:flex; flex-direction:column; font-family:ui-monospace,Menlo,monospace;">
          \${macBar("", "Clima CLI")}
          <div style="padding:6px 8px; flex:1; display:flex; flex-direction:column; justify-content:space-between;">
            <div style="border:1px solid \${t.border}; border-radius:7px; padding:5px 7px;">
              <div style="display:flex; justify-content:space-between; font-size:8.5px; margin-bottom:2px;">
                <strong style="color:\${t.prompt};">$ status -s</strong>
                <span style="color:\${t.muted};">UV \${sum.uv}</span>
              </div>
              <div style="font-size:10.5px; font-weight:700; color:\${t.loc};">\${sum.city}</div>
              <div style="font-size:12px; font-weight:800; color:\${t.temp}; margin:1px 0;">☀ \${sum.curTemp}°C · \${sum.desc}</div>
              <div style="font-size:8.5px; color:\${t.date};">↑\${sum.maxTemp}° / ↓\${sum.minTemp}°</div>
              <div style="font-size:8px; color:\${t.daily};">Sol ↑\${sum.sunrise} ↓\${sum.sunset} · 🌗</div>
            </div>
            <div style="border:1.2px solid \${alCol}; border-radius:6px; padding:3.5px 6px; font-size:8px; font-weight:700; color:\${alCol}; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
              ✓ \${sum.advice.short}
            </div>
            \${promptFooter(true)}
          </div>
        </div>\`;
    }

    if (sizeMode === "medium") {
      return \`
        <div style="width:100%; max-width:335px; border-radius:20px; overflow:hidden; background:linear-gradient(180deg,\${t.bgStart},\${t.bgEnd}); border:1px solid \${t.border}; box-shadow:0 10px 24px rgba(0,0,0,0.38); font-family:ui-monospace,Menlo,monospace;">
          \${macBar("~/weather", "Clima CLI")}
          <div style="padding:7px 9px; display:flex; flex-direction:column; gap:5px;">
            <div style="display:flex; gap:6px;">
              <div style="flex:1; border:1px solid \${t.border}; border-radius:7px; padding:5px 7px; font-size:8.5px; line-height:1.38;">
                <div style="color:\${t.prompt}; font-weight:700;">user@ios:~/weather $</div>
                <div style="color:\${t.loc}; font-weight:700; margin-top:2px;">\${sum.city}, \${sum.country}</div>
                <div style="color:\${t.temp}; font-weight:800; font-size:11px;">☀ \${sum.curTemp}°C · \${sum.desc}</div>
                <div style="color:\${t.date};">↑\${sum.maxTemp}° / ↓\${sum.minTemp}°</div>
                <div style="color:\${t.daily};">Sol ↑\${sum.sunrise} ↓\${sum.sunset} · 🌗</div>
              </div>
              <div style="flex:1; border:1px solid \${t.border}; border-radius:7px; padding:5px 7px; font-size:8.5px; line-height:1.38;">
                <div style="color:\${t.prompt}; font-weight:700;">sys@ios:~/forecast $</div>
                <div style="color:\${t.forecast}; margin-top:2px;">+2H: \${sum.hourlyRows[0]?.time || "15:00"} \${sum.hourlyRows[0]?.temp || 22}°</div>
                <div style="color:\${t.forecast};">+4H: \${sum.hourlyRows[1]?.time || "17:00"} \${sum.hourlyRows[1]?.temp || 19}°</div>
                <div style="color:\${t.daily};">WIND: \${sum.wind} km/h</div>
                <div style="color:\${t.cal}; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">CAL: \${sum.nextEvent}</div>
              </div>
            </div>
            <div style="border:1.2px solid \${alCol}; border-radius:7px; padding:4px 8px; font-size:8.5px; font-weight:700; color:\${alCol}; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
              ✓ \${sum.advice.full}
            </div>
            \${promptFooter(false)}
          </div>
        </div>\`;
    }

    const hHTML = (sum.hourlyRows || []).slice(0, 4).map(r => {
      const col = r.temp <= 10 ? "#64D2FF" : t.forecast;
      return \`
        <div style="display:flex; justify-content:space-between; align-items:center; font-size:8.5px;">
          <span style="color:\${col}; font-weight:700;">☀ \${r.time} · \${r.temp}°C</span>
          <span style="color:\${t.muted};">\${r.desc || sum.desc}</span>
          <span style="color:\${t.date}; font-weight:700;">💧 \${r.rain}%</span>
        </div>\`;
    }).join("");

    const dHTML = (sum.dailyRows || []).slice(0, 3).map(r => \`
      <div style="display:flex; justify-content:space-between; font-size:8.5px;">
        <span style="color:\${t.daily};">☀ \${r.day} <span style="color:#64D2FF;">↓\${r.min}°</span> / <span style="color:\${t.temp};">↑\${r.max}°</span></span>
        <span style="color:\${t.forecast};">💧\${r.rain}%</span>
      </div>\`).join("");

    if (sizeMode === "xlarge") {
      return \`
        <div style="width:100%; max-width:320px; border-radius:22px; overflow:hidden; background:linear-gradient(180deg,\${t.bgStart},\${t.bgEnd}); border:1px solid \${t.border}; box-shadow:0 10px 24px rgba(0,0,0,0.38); font-family:ui-monospace,Menlo,monospace;">
          \${macBar("~/weather", "Extra Large")}
          <div style="padding:8px 10px; display:flex; flex-direction:column; gap:6px;">
            <div style="border:1px solid \${t.border}; border-radius:7px; padding:6px 8px;">
              <div style="color:\${t.prompt}; font-size:8.5px; font-weight:700;">root@iphone:~/weather $ neofetch</div>
              <div style="color:\${t.loc}; font-size:10.5px; font-weight:700; margin-top:2px;">\${sum.city}, \${sum.country}</div>
              <div style="color:\${t.temp}; font-size:13px; font-weight:800;">☀ \${sum.curTemp}°C · \${sum.desc}</div>
            </div>
            <div style="border:1px solid \${t.border}; border-radius:7px; padding:6px 8px; font-size:8.5px; line-height:1.45;">
              <div style="color:\${t.prompt}; font-weight:700;">RESUMEN DEL DÍA (BLOQUES):</div>
              <div style="color:\${t.date};">☀ MAÑANA · ↓\${sum.minTemp}° / ↑\${sum.curTemp}°C · 💧 0%</div>
              <div style="color:\${t.temp};">☀ TARDE  · ↓\${sum.curTemp}° / ↑\${sum.maxTemp}°C · 💧 2%</div>
              <div style="color:\${t.forecast};">🌙 NOCHE  · ↓\${sum.minTemp}° / ↑\${sum.curTemp}°C · 💧 0%</div>
            </div>
            <div style="border:1px solid \${t.border}; border-radius:7px; padding:6px 8px; display:flex; flex-direction:column; gap:3.5px;">
              <div style="font-size:8.5px; font-weight:700; color:\${t.prompt};">PRÓXIMAS 12 HORAS:</div>
              \${hHTML}
            </div>
            <div style="display:flex; gap:6px;">
              <div style="flex:1; border:1px solid \${t.border}; border-radius:7px; padding:6px 8px; display:flex; flex-direction:column; gap:2px;">
                <div style="font-size:8.5px; font-weight:700; color:\${t.prompt};">4 DÍAS:</div>
                \${dHTML}
              </div>
              <div style="flex:1; border:1px solid \${t.border}; border-radius:7px; padding:6px 8px; font-size:8.5px; line-height:1.4;">
                <div style="font-size:8.5px; font-weight:700; color:\${t.prompt};">AIRE & SISTEMA:</div>
                <div style="color:\${t.loc};">\${sum.aqiText}</div>
                <div style="color:\${t.cal}; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">\${sum.nextEvent}</div>
              </div>
            </div>
            <div style="border:1.2px solid \${alCol}; border-radius:6px; padding:4.5px 7px; font-size:8.5px; font-weight:700; color:\${alCol}; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
              ✓ \${sum.advice.full}
            </div>
            \${promptFooter(false)}
          </div>
        </div>\`;
    }

    // Large (4x4)
    return \`
      <div style="width:100%; max-width:335px; border-radius:22px; overflow:hidden; background:linear-gradient(180deg,\${t.bgStart},\${t.bgEnd}); border:1px solid \${t.border}; box-shadow:0 10px 24px rgba(0,0,0,0.38); font-family:ui-monospace,Menlo,monospace;">
        \${macBar("~/weather", "Clima CLI")}
        <div style="padding:7px 10px; display:flex; flex-direction:column; gap:6px;">
          <div style="border:1px solid \${t.border}; border-radius:7px; padding:6px 8px;">
            <div style="display:flex; justify-content:space-between; font-size:8.5px; margin-bottom:3px;">
              <strong style="color:\${t.prompt};">root@iphone:~/weather $ neofetch</strong>
              <span style="color:\${t.date};">\${sum.aqiText}</span>
            </div>
            <div style="display:flex; align-items:center; gap:10px;">
              <div style="font-size:26px; color:\${t.temp};">☀</div>
              <div style="flex:1; font-size:9px; line-height:1.35;">
                <div style="color:\${t.loc}; font-weight:700;">\${sum.city}, \${sum.country}</div>
                <div style="color:\${t.temp}; font-weight:800;">\${sum.curTemp}°C · \${sum.desc}</div>
                <div style="color:\${t.date};">↑\${sum.maxTemp}° / ↓\${sum.minTemp}°</div>
              </div>
            </div>
          </div>
          <div style="border:1px solid \${t.border}; border-radius:7px; padding:6px 8px; display:flex; flex-direction:column; gap:3.5px;">
            <div style="font-size:8.5px; font-weight:700; color:\${t.prompt};">PRÓXIMAS 12 HORAS:</div>
            \${hHTML}
          </div>
          <div style="display:flex; gap:6px;">
            <div style="flex:1; border:1px solid \${t.border}; border-radius:7px; padding:6px 8px; display:flex; flex-direction:column; gap:2px;">
              <div style="font-size:8.5px; font-weight:700; color:\${t.prompt};">3 DÍAS:</div>
              \${dHTML}
            </div>
            <div style="flex:1; border:1px solid \${t.border}; border-radius:7px; padding:6px 8px; font-size:8.5px; line-height:1.35;">
              <div style="font-size:8.5px; font-weight:700; color:\${t.prompt};">AGENDA & SISTEMA:</div>
              <div style="color:\${t.cal}; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">\${sum.nextEvent}</div>
              <div style="color:\${t.date};">Viento: \${sum.wind} km/h</div>
            </div>
          </div>
          <div style="border:1.2px solid \${alCol}; border-radius:7px; padding:4.5px 8px; font-size:8.5px; font-weight:700; color:\${alCol}; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
            ✓ \${sum.advice.full}
          </div>
          \${promptFooter(false)}
        </div>
      </div>\`;
  }

  /* ==================== THEME STUDIO ==================== */
  function selectDraftTheme(key) {
    draftTheme = key;
    renderThemeStudio();
  }

  function applyThemeAndBack() {
    STATE.settings.theme = draftTheme;
    sendBridge("saveSetting", { key: "theme", value: draftTheme });
    renderMain();
    goBack();
    showToast("Tema aplicado: " + (STATE.themes[draftTheme]?.name || draftTheme));
  }

  function renderThemeStudio() {
    document.getElementById("theme-preview-mount").innerHTML = buildCliSimHTML(draftTheme, "medium");

    const grid = document.getElementById("theme-grid");
    grid.innerHTML = "";
    Object.keys(STATE.themes).forEach(k => {
      const item = STATE.themes[k];
      const tile = document.createElement("div");
      tile.className = "theme-tile" + (k === draftTheme ? " selected" : "");
      tile.onclick = () => selectDraftTheme(k);
      tile.innerHTML = \`
        <div class="tt-header">
          <div class="tt-swatch" style="background: linear-gradient(135deg, \${item.bgStart}, \${item.bgEnd}); color:\${item.prompt};">
            zsh*
          </div>
          <div class="tt-check">✓</div>
        </div>
        <div class="tt-name">\${item.name}</div>
      \`;
      grid.appendChild(tile);
    });
  }

  /* ==================== FOOTER STUDIO ==================== */
  function selectFooterStyle(styleKey) {
    STATE.settings.footerStyle = styleKey;
    sendBridge("saveSetting", { key: "footerStyle", value: styleKey });
    renderMain();
    renderFooterStudio();
    showToast("Pie de terminal actualizado");
  }

  function renderFooterStudio() {
    const currentF = STATE.settings.footerStyle || "tmux_sync";
    document.getElementById("footer-preview-mount").innerHTML = buildCliSimHTML(STATE.settings.theme || "rainbow", "medium", currentF);

    const card = document.getElementById("footer-options-card");
    card.innerHTML = "";
    Object.keys(STATE.footerStyles).forEach(k => {
      const item = STATE.footerStyles[k];
      const row = document.createElement("div");
      row.className = "row no-icon tappable";
      row.onclick = () => selectFooterStyle(k);
      row.innerHTML = \`
        <div class="row-text">
          <span class="row-title" style="font-weight:600;">\${item.name}</span>
          <span class="row-sub" style="font-family:ui-monospace,Menlo,monospace;">\${item.desc}</span>
        </div>
        <div class="row-right">
          \${k === currentF ? '<span style="color:var(--blue); font-weight:700; font-size:17px;">✓</span>' : ""}
        </div>
      \`;
      card.appendChild(row);
    });
  }

  /* ==================== SIZE PREVIEW ==================== */
  function setPreviewSize(sz) {
    currentPreviewSize = sz;
    renderSizePreview();
  }

  function renderSizePreview() {
    ["small", "medium", "large", "xlarge", "lock"].forEach(k => {
      document.getElementById("sz-" + k).classList.toggle("active", currentPreviewSize === k);
    });
    const descs = {
      small: "Widget Pequeño (2x2): Tipografía homologada con ↑Máx / ↓Mín, Humedad, Sol, Fase Lunar y barra tmux.",
      medium: "Widget Mediano (4x2): Doble panel lleno con Sol, Fase Lunar, 3 horas (+2H/+4H/+6H) y barra tmux.",
      large: "Widget Grande (4x4): Escala tipográfica TYPE_SCALE unificada con ↓Mín (azul) / ↑Máx (ámbar) y viento horario.",
      xlarge: "Widget Extra Grande (Pantalla completa): Barra macOS calibrada, colores térmicos diferenciados y 4 días.",
      lock: "Pantalla de Bloqueo: Resumen monoespaciado de alto contraste junto al reloj de iOS."
    };
    document.getElementById("preview-size-desc").textContent = descs[currentPreviewSize] || "";
    document.getElementById("size-preview-mount").innerHTML = buildCliSimHTML(STATE.settings.theme || "rainbow", currentPreviewSize);
  }

  renderMain();
</script>
</body>
</html>`;
}

function buildAppStateSnapshot(data, nextEvent, settings) {
  let summary = null;
  if (data && data.weather) {
    const w = data.weather;
    const baseIdx = findCurrentHourlyIndex(w.hourly.time);
    const hourlyRows = [];
    for (let i = 1; i <= 6; i++) {
      const idx = baseIdx + (i * 2);
      if (idx < w.hourly.time.length) {
        hourlyRows.push({
          time: w.hourly.time[idx].split("T")[1],
          temp: Math.round(w.hourly.temperature_2m[idx]),
          desc: getWeatherDesc((w.hourly.weather_code && w.hourly.weather_code[idx]) || 0),
          rain: w.hourly.precipitation_probability[idx] || 0
        });
      }
    }
    const dailyRows = [];
    for (let d = 1; d <= 4; d++) {
      if (d < w.daily.time.length) {
        dailyRows.push({
          day: getDayName(w.daily.time[d]),
          min: Math.round(w.daily.temperature_2m_min[d]),
          max: Math.round(w.daily.temperature_2m_max[d]),
          rain: w.daily.precipitation_probability_max[d] || 0
        });
      }
    }

    summary = {
      city: data.city,
      country: data.country,
      curTemp: Math.round(w.current.temperature_2m),
      feelsTemp: Math.round(w.current.apparent_temperature),
      minTemp: Math.round(w.daily.temperature_2m_min[0]),
      maxTemp: Math.round(w.daily.temperature_2m_max[0]),
      hum: w.current.relative_humidity_2m,
      wind: Math.round(w.current.wind_speed_10m),
      uv: Math.round((w.hourly.uv_index && w.hourly.uv_index[baseIdx]) || 0),
      sunrise: w.daily.sunrise[0].split("T")[1],
      sunset: w.daily.sunset[0].split("T")[1],
      desc: getWeatherDesc(w.current.weather_code),
      aqiText: getAqiLabel(data.aqi),
      gpsFallback: Boolean(data.gpsFallback),
      nextEvent,
      hourlyRows,
      dailyRows,
      advice: generateAdvice(data)
    };
  }

  return {
    settings,
    themes: THEMES,
    footerStyles: FOOTER_STYLES,
    summary
  };
}

async function showAppMenu() {
  const webView = new WebView();
  const settings = readSettings();
  const [data, nextEvent] = await Promise.all([
    fetchData(false, settings),
    getNextEvent()
  ]);

  await evaluateWeatherAlertNotification(data, settings);

  const html = buildAppleHIGAppHTML(JSON.stringify(buildAppStateSnapshot(data, nextEvent, settings)));
  await webView.loadHTML(html);

  webView.shouldAllowRequest = (req) => {
    const url = req.url || "";
    if (!url.startsWith("jbda://cliweather")) return true;

    try {
      const raw = decodeURIComponent(url.split("data=")[1] || "{}");
      const msg = JSON.parse(raw);

      if (msg.action === "close") {
        (async () => {
          const sNow = readSettings();
          const dNow = loadAnyCache();
          const evNow = await getNextEvent();
          Script.setWidget(createWidget(dNow, evNow, { immediateRefresh: true }, sNow));
          if (typeof App !== "undefined" && App.close) App.close();
        })();
        return false;
      }

      if (msg.action === "saveSetting") {
        (async () => {
          const sNow = readSettings();
          sNow[msg.key] = msg.value;
          saveSettings(sNow);
          const dNow = loadAnyCache();
          const evNow = await getNextEvent();
          await evaluateWeatherAlertNotification(dNow, sNow);
          Script.setWidget(createWidget(dNow, evNow, { immediateRefresh: true }, sNow));
        })();
        return false;
      }

      if (msg.action === "sync") {
        (async () => {
          const sNow = readSettings();
          const [dFresh, evFresh] = await Promise.all([
            fetchData(true, sNow),
            getNextEvent()
          ]);
          await evaluateWeatherAlertNotification(dFresh, sNow);
          const snapJSON = JSON.stringify(buildAppStateSnapshot(dFresh, evFresh, sNow));
          await webView.evaluateJavaScript(`onStateUpdated(${snapJSON}, "✅ Clima, AQI y briefings actualizados")`);
          Script.setWidget(createWidget(dFresh, evFresh, { immediateRefresh: true }, sNow));
        })();
        return false;
      }

      if (msg.action === "saveCity") {
        (async () => {
          const sNow = readSettings();
          const geo = await geocodeCityName(msg.city);
          if (geo) {
            sNow.manualCity = geo.name;
            sNow.manualLat = geo.lat;
            sNow.manualLon = geo.lon;
            sNow.useGPS = false;
            saveSettings(sNow);
          }
          const [dFresh, evFresh] = await Promise.all([
            fetchData(true, sNow),
            getNextEvent()
          ]);
          await evaluateWeatherAlertNotification(dFresh, sNow);
          const snapJSON = JSON.stringify(buildAppStateSnapshot(dFresh, evFresh, sNow));
          const toastTxt = geo ? `✅ Ciudad fijada: ${geo.name}` : "⚠️ No se encontró la ciudad";
          await webView.evaluateJavaScript(`onStateUpdated(${snapJSON}, ${JSON.stringify(toastTxt)})`);
          Script.setWidget(createWidget(dFresh, evFresh, { immediateRefresh: true }, sNow));
        })();
        return false;
      }
    } catch (e) {}

    return false;
  };

  await webView.present(false);

  const finalSettings = readSettings();
  const finalData = loadAnyCache();
  const finalEv = await getNextEvent();
  Script.setWidget(createWidget(finalData, finalEv, { immediateRefresh: true }, finalSettings));
}

// ======================================================
// PUNTO DE ENTRADA PRINCIPAL
// ======================================================

async function main() {
  if (config.runsInWidget) {
    const settings = readSettings();
    const [data, nextEvent] = await Promise.all([
      fetchData(false, settings),
      getNextEvent()
    ]);
    await evaluateWeatherAlertNotification(data, settings);
    const widget = createWidget(data, nextEvent, {}, settings);
    Script.setWidget(widget);
    Script.complete();
    return;
  }

  const qp = args.queryParameters || {};
  if (qp.refresh === "1") {
    if (!args.widgetParameter && qp.widgetParam) {
      args.widgetParameter = qp.widgetParam;
    }
    const settings = readSettings();
    const [data, nextEvent] = await Promise.all([
      fetchData(true, settings),
      getNextEvent()
    ]);
    await evaluateWeatherAlertNotification(data, settings);
    const widget = createWidget(data, nextEvent, { immediateRefresh: true }, settings);
    Script.setWidget(widget);
    Script.complete();
    if (typeof App !== "undefined" && App.close) {
      App.close();
    }
    return;
  }

  await showAppMenu();
  Script.complete();
}

await main();