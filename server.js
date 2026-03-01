const compression = require("compression");
const express = require("express");
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

const app = express();
const ROOT_DIR = __dirname;

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) {
    return;
  }

  const raw = fs.readFileSync(filePath, "utf8");
  raw.split(/\r?\n/).forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) {
      return;
    }

    const separator = trimmed.indexOf("=");
    if (separator <= 0) {
      return;
    }

    const key = trimmed.slice(0, separator).trim();
    if (!key || process.env[key] !== undefined) {
      return;
    }

    let value = trimmed.slice(separator + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    process.env[key] = value;
  });
}

loadEnvFile(path.join(ROOT_DIR, ".env"));

const PORT = Number(process.env.PORT || 8080);
const INDEX_PATH = path.join(ROOT_DIR, "index.html");
const FAVICON_PATH = path.join(ROOT_DIR, "favicon.ico");

const REQUEST_TIMEOUT_MS = Number(process.env.REQUEST_TIMEOUT_MS || 15000);
const CATALOG_TTL_MS = Number(process.env.CATALOG_TTL_MS || 10 * 60 * 1000);
const CATALOG_STALE_MS = Number(process.env.CATALOG_STALE_MS || 6 * 60 * 60 * 1000);
const WORLD_TYPES_PAGE_LIMIT = Math.max(1, Math.round(Number(process.env.WORLD_TYPES_PAGE_LIMIT || 1000)));
const WORLD_TYPES_MAX_PAGES = Math.max(1, Math.round(Number(process.env.WORLD_TYPES_MAX_PAGES || 50)));

const SHIPS_UPSTREAM =
  process.env.SHIPS_UPSTREAM || "https://gamingwithdaopa.ellatha.com/media/evefrontier/ships.json";
const MODULES_UPSTREAM =
  process.env.MODULES_UPSTREAM || "https://gamingwithdaopa.ellatha.com/media/evefrontier/modules.json";
const WORLD_UPSTREAM = process.env.WORLD_UPSTREAM || "https://world-api-stillness.live.tech.evefrontier.com";
const FRONTIER_DATA_DIR = path.join(ROOT_DIR, "data");
const FRONTIER_USERS_DIR = path.join(FRONTIER_DATA_DIR, "users");
const SESSION_COOKIE_NAME = "frontier_sid";
const SESSION_TTL_MS = Number(process.env.SESSION_TTL_MS || 1000 * 60 * 60 * 24 * 30);
const SESSION_COOKIE_SECURE = String(process.env.SESSION_COOKIE_SECURE || "").toLowerCase() === "true";
const SESSION_SECRET = process.env.SESSION_SECRET || "frontier-dev-session-secret";
const DISCORD_CLIENT_ID = process.env.DISCORD_CLIENT_ID || "";
const DISCORD_CLIENT_SECRET = process.env.DISCORD_CLIENT_SECRET || "";
const DISCORD_REDIRECT_URI =
  process.env.DISCORD_REDIRECT_URI || `http://localhost:${PORT}/auth/discord/callback`;
const DISCORD_AUTH_URL = "https://discord.com/oauth2/authorize";
const DISCORD_TOKEN_URL = "https://discord.com/api/oauth2/token";
const DISCORD_ME_URL = "https://discord.com/api/users/@me";
const DISCORD_OAUTH_SCOPES = "identify";
const MAX_USER_FITS = Number(process.env.MAX_USER_FITS || 200);

const SLOT_ORDER = ["high", "mid", "low", "engine"];

const MODULE_GROUP_SLOT_HINTS = {
  "Projectile Weapon": "high",
  "Precursor Weapon": "high",
  "Plasma Weapon": "high",
  "Mass Driver Weapon": "high",
  "Asteroid Mining Laser": "high",
  "Heat Ejector": "high",
  "Crude Extractor": "high",
  "Propulsion Module": "mid",
  "Hydrogen Engines": "engine",
  "Crude Engines": "engine",
  Engines: "engine",
  "Warp Accelerator": "mid",
  "Warp Scrambler": "mid",
  "Stasis Web": "mid",
  "Shield Hardener": "mid",
  "Shield Recharger": "mid",
  "Defensive System": "low",
  "Flex Armor Hardener": "low",
  "Nanitic Brace": "low",
  "Armor Repair Unit": "low",
  "Hull Repair Unit": "low",
  "Expanded Cargohold": "low",
};

const SHIP_GROUP_DEFAULT = {
  corvette: {
    size: "small",
    slots: { high: 2, mid: 2, low: 2, engine: 1 },
    resources: { powergrid: 85, cpu: 95, capacitor: 260, capRecharge: 190 },
  },
  frigate: {
    size: "small",
    slots: { high: 3, mid: 3, low: 3, engine: 1 },
    resources: { powergrid: 180, cpu: 140, capacitor: 360, capRecharge: 210 },
  },
  destroyer: {
    size: "small",
    slots: { high: 4, mid: 3, low: 3, engine: 1 },
    resources: { powergrid: 380, cpu: 170, capacitor: 620, capRecharge: 260 },
  },
  cruiser: {
    size: "medium",
    slots: { high: 5, mid: 4, low: 4, engine: 1 },
    resources: { powergrid: 900, cpu: 260, capacitor: 1300, capRecharge: 350 },
  },
  battlecruiser: {
    size: "medium",
    slots: { high: 6, mid: 5, low: 5, engine: 1 },
    resources: { powergrid: 2200, cpu: 360, capacitor: 2200, capRecharge: 430 },
  },
  battleship: {
    size: "large",
    slots: { high: 7, mid: 6, low: 6, engine: 1 },
    resources: { powergrid: 6000, cpu: 520, capacitor: 4200, capRecharge: 620 },
  },
  shuttle: {
    size: "small",
    slots: { high: 1, mid: 1, low: 1, engine: 1 },
    resources: { powergrid: 45, cpu: 55, capacitor: 120, capRecharge: 150 },
  },
};

const catalogCache = {
  entry: null,
};
const authStateCache = new Map();
const sessionCache = new Map();

function nowMs() {
  return Date.now();
}

function getCacheState(cacheEntry) {
  if (!cacheEntry) {
    return { kind: "miss", entry: null };
  }

  const now = nowMs();
  if (now < cacheEntry.expiresAt) {
    return { kind: "fresh", entry: cacheEntry };
  }

  if (now < cacheEntry.staleUntil) {
    return { kind: "stale", entry: cacheEntry };
  }

  return { kind: "miss", entry: null };
}

function setCatalogCache(payload) {
  const now = nowMs();
  catalogCache.entry = {
    payload,
    fetchedAt: now,
    expiresAt: now + CATALOG_TTL_MS,
    staleUntil: now + CATALOG_TTL_MS + CATALOG_STALE_MS,
  };
}

function base64Url(inputBuffer) {
  return Buffer.from(inputBuffer)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

function randomToken(bytes = 24) {
  return base64Url(crypto.randomBytes(bytes));
}

function signValue(value) {
  return base64Url(crypto.createHmac("sha256", SESSION_SECRET).update(value).digest());
}

function parseCookies(req) {
  const header = req.headers?.cookie;
  if (!header) {
    return {};
  }

  return String(header)
    .split(";")
    .map((part) => part.trim())
    .filter(Boolean)
    .reduce((acc, chunk) => {
      const separatorIndex = chunk.indexOf("=");
      if (separatorIndex <= 0) {
        return acc;
      }

      const name = chunk.slice(0, separatorIndex).trim();
      const rawValue = chunk.slice(separatorIndex + 1);
      acc[name] = decodeURIComponent(rawValue);
      return acc;
    }, {});
}

function extractSessionId(req) {
  const cookies = parseCookies(req);
  const rawCookie = cookies[SESSION_COOKIE_NAME];
  if (!rawCookie) {
    return null;
  }

  const separator = rawCookie.lastIndexOf(".");
  if (separator <= 0) {
    return null;
  }

  const token = rawCookie.slice(0, separator);
  const signature = rawCookie.slice(separator + 1);
  if (!token || !signature) {
    return null;
  }

  const expected = signValue(token);
  if (
    expected.length !== signature.length ||
    !crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature))
  ) {
    return null;
  }

  return token;
}

function setSessionCookie(res, sessionId) {
  const signed = `${sessionId}.${signValue(sessionId)}`;
  const cookieParts = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(signed)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    `Max-Age=${Math.max(1, Math.floor(SESSION_TTL_MS / 1000))}`,
  ];
  if (SESSION_COOKIE_SECURE) {
    cookieParts.push("Secure");
  }
  const cookie = cookieParts.join("; ");
  res.setHeader("Set-Cookie", cookie);
}

function clearSessionCookie(res) {
  const cookieParts = [
    `${SESSION_COOKIE_NAME}=`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    "Max-Age=0",
  ];
  if (SESSION_COOKIE_SECURE) {
    cookieParts.push("Secure");
  }
  const cookie = cookieParts.join("; ");
  res.setHeader("Set-Cookie", cookie);
}

function currentSessionFromRequest(req) {
  const sessionId = extractSessionId(req);
  if (!sessionId) {
    return null;
  }

  const session = sessionCache.get(sessionId);
  if (!session) {
    return null;
  }

  if (nowMs() >= session.expiresAt) {
    sessionCache.delete(sessionId);
    return null;
  }

  return { sessionId, ...session };
}

function requireAuth(req, res, next) {
  const current = currentSessionFromRequest(req);
  if (!current) {
    res.status(401).json({
      error: "not_authenticated",
      message: "Sign in with Discord to access saved fits.",
    });
    return;
  }

  req.frontierSession = current;
  next();
}

function userDirectory(userId) {
  const normalized = String(userId || "").trim();
  if (!/^\d{6,30}$/.test(normalized)) {
    throw new Error("invalid user id");
  }
  return path.join(FRONTIER_USERS_DIR, normalized);
}

function userFitsPath(userId) {
  return path.join(userDirectory(userId), "fits.json");
}

function ensureDirectory(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function readJsonFile(filePath, fallback) {
  if (!fs.existsSync(filePath)) {
    return fallback;
  }

  try {
    const raw = fs.readFileSync(filePath, "utf8");
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function normalizeSavedFitRecord(entry) {
  if (!entry || typeof entry !== "object") {
    return null;
  }

  const id = typeof entry.id === "string" && entry.id.trim()
    ? entry.id.trim()
    : `fit-${Date.now().toString(36)}-${randomToken(6)}`;

  const name = typeof entry.name === "string" && entry.name.trim() ? entry.name.trim() : "Unnamed Fit";
  const shipId = typeof entry.shipId === "string" ? entry.shipId : "";
  const slots = entry.slots && typeof entry.slots === "object" ? entry.slots : {};
  const fuel = entry.fuel && typeof entry.fuel === "object"
    ? entry.fuel
    : {
        id: entry.fuelId,
        units: entry.fuelUnits,
      };
  const fuelId = typeof fuel?.id === "string" ? fuel.id : "";
  const fuelUnits = Math.max(0, Math.round(toNumber(fuel?.units, 0)));

  return {
    id,
    name,
    shipId,
    slots,
    fuel: {
      id: fuelId,
      units: fuelUnits,
    },
    savedAt: typeof entry.savedAt === "string" && entry.savedAt ? entry.savedAt : new Date().toISOString(),
  };
}

function readUserFits(userId) {
  const filePath = userFitsPath(userId);
  const raw = readJsonFile(filePath, []);
  if (!Array.isArray(raw)) {
    return [];
  }

  return raw
    .map((entry) => normalizeSavedFitRecord(entry))
    .filter(Boolean)
    .slice(0, MAX_USER_FITS)
    .sort((a, b) => String(b.savedAt || "").localeCompare(String(a.savedAt || "")));
}

function writeUserFits(userId, fits) {
  const nextFits = Array.isArray(fits)
    ? fits
      .map((entry) => normalizeSavedFitRecord(entry))
      .filter(Boolean)
      .slice(0, MAX_USER_FITS)
    : [];

  const dirPath = userDirectory(userId);
  ensureDirectory(dirPath);
  fs.writeFileSync(userFitsPath(userId), JSON.stringify(nextFits, null, 2), "utf8");
  return nextFits
    .slice()
    .sort((a, b) => String(b.savedAt || "").localeCompare(String(a.savedAt || "")));
}

function upsertUserFit(userId, payload) {
  const fit = normalizeSavedFitRecord(payload);
  if (!fit) {
    throw new Error("invalid fit payload");
  }
  if (!fit.shipId) {
    throw new Error("fit shipId is required");
  }

  const existing = readUserFits(userId);
  const index = existing.findIndex((entry) => entry.id === fit.id);
  if (index >= 0) {
    existing[index] = {
      ...existing[index],
      ...fit,
      savedAt: new Date().toISOString(),
    };
  } else {
    existing.unshift({
      ...fit,
      savedAt: new Date().toISOString(),
    });
  }

  return writeUserFits(userId, existing);
}

function deleteUserFit(userId, fitId) {
  const normalizedId = String(fitId || "").trim();
  if (!normalizedId) {
    return readUserFits(userId);
  }

  const existing = readUserFits(userId);
  const next = existing.filter((entry) => entry.id !== normalizedId);
  return writeUserFits(userId, next);
}

function discordConfigured() {
  return Boolean(DISCORD_CLIENT_ID && DISCORD_CLIENT_SECRET && DISCORD_REDIRECT_URI);
}

function oauthStatePayload(req) {
  return {
    nonce: randomToken(18),
    createdAt: nowMs(),
    returnTo: "/",
    userAgent: String(req.headers["user-agent"] || ""),
    ip: String(req.ip || ""),
  };
}

function sanitizeDiscordUser(raw) {
  if (!raw || typeof raw !== "object") {
    return null;
  }

  const id = String(raw.id || "");
  if (!/^\d{6,30}$/.test(id)) {
    return null;
  }

  return {
    id,
    username: String(raw.username || "Unknown"),
    discriminator: String(raw.discriminator || "0"),
    globalName: typeof raw.global_name === "string" ? raw.global_name : "",
    avatar: typeof raw.avatar === "string" ? raw.avatar : "",
  };
}

function discordAvatarUrl(user) {
  if (!user?.id || !user?.avatar) {
    return "";
  }
  return `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png?size=96`;
}

async function exchangeDiscordCodeForToken(code) {
  const body = new URLSearchParams({
    client_id: DISCORD_CLIENT_ID,
    client_secret: DISCORD_CLIENT_SECRET,
    grant_type: "authorization_code",
    code,
    redirect_uri: DISCORD_REDIRECT_URI,
    scope: DISCORD_OAUTH_SCOPES,
  });

  const response = await fetch(DISCORD_TOKEN_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body,
  });

  if (!response.ok) {
    throw new Error(`discord token exchange failed (${response.status})`);
  }

  const payload = await response.json();
  if (!payload?.access_token) {
    throw new Error("discord token response missing access_token");
  }

  return payload.access_token;
}

async function fetchDiscordIdentity(accessToken) {
  const response = await fetch(DISCORD_ME_URL, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    throw new Error(`discord identity request failed (${response.status})`);
  }

  const payload = await response.json();
  const user = sanitizeDiscordUser(payload);
  if (!user) {
    throw new Error("discord identity payload invalid");
  }

  return user;
}

function registerSessionForUser(user) {
  const sessionId = randomToken(24);
  const now = nowMs();
  sessionCache.set(sessionId, {
    user,
    createdAt: now,
    expiresAt: now + SESSION_TTL_MS,
  });
  return sessionId;
}

function clearExpiredAuthStates() {
  const expiryMs = 10 * 60 * 1000;
  const now = nowMs();
  for (const [stateToken, entry] of authStateCache.entries()) {
    if (!entry || now - toNumber(entry.createdAt, 0) > expiryMs) {
      authStateCache.delete(stateToken);
    }
  }
}

function clearExpiredSessions() {
  const now = nowMs();
  for (const [sessionId, session] of sessionCache.entries()) {
    if (!session || now >= toNumber(session.expiresAt, 0)) {
      sessionCache.delete(sessionId);
    }
  }
}

function toNumber(value, fallback = 0) {
  const next = Number(value);
  return Number.isFinite(next) ? next : fallback;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function parseStringNumber(value) {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : null;
  }

  if (typeof value !== "string") {
    return null;
  }

  const cleaned = value.trim();
  if (!cleaned) {
    return null;
  }

  const next = Number(cleaned);
  return Number.isFinite(next) ? next : null;
}

function normalizeStatEntryValue(entry) {
  if (entry && typeof entry === "object" && entry.value !== undefined) {
    return entry.value;
  }
  return entry;
}

function getStatNumber(stats, keys, fallback = 0) {
  for (const key of keys) {
    const raw = normalizeStatEntryValue(stats?.[key]);
    const parsed = parseStringNumber(raw);
    if (Number.isFinite(parsed)) {
      return parsed;
    }
  }
  return fallback;
}

function getStatString(stats, keys, fallback = "") {
  for (const key of keys) {
    const raw = normalizeStatEntryValue(stats?.[key]);
    if (typeof raw === "string" && raw.trim()) {
      return raw.trim();
    }
  }
  return fallback;
}

function asSeconds(value) {
  if (!Number.isFinite(value) || value <= 0) {
    return 0;
  }

  if (value >= 1000) {
    return value / 1000;
  }

  return value;
}

function inferShipSizeFromGroup(group) {
  const lowered = String(group || "").toLowerCase();
  if (/battleship/.test(lowered)) {
    return "large";
  }
  if (/battlecruiser|cruiser/.test(lowered)) {
    return "medium";
  }
  return "small";
}

function inferShipDefaults(group) {
  const lowered = String(group || "").toLowerCase();

  if (lowered.includes("combat battlecruiser")) {
    return SHIP_GROUP_DEFAULT.battlecruiser;
  }

  if (lowered.includes("battlecruiser")) {
    return SHIP_GROUP_DEFAULT.battlecruiser;
  }

  if (lowered.includes("battleship")) {
    return SHIP_GROUP_DEFAULT.battleship;
  }

  if (lowered.includes("cruiser")) {
    return SHIP_GROUP_DEFAULT.cruiser;
  }

  if (lowered.includes("destroyer")) {
    return SHIP_GROUP_DEFAULT.destroyer;
  }

  if (lowered.includes("frigate")) {
    return SHIP_GROUP_DEFAULT.frigate;
  }

  if (lowered.includes("corvette")) {
    return SHIP_GROUP_DEFAULT.corvette;
  }

  if (lowered.includes("shuttle")) {
    return SHIP_GROUP_DEFAULT.shuttle;
  }

  return SHIP_GROUP_DEFAULT.frigate;
}

function normalizeResistance(rawValue) {
  const value = toNumber(rawValue, 1);

  if (value >= 0 && value <= 1.2) {
    return clamp((1 - value) * 100, 0, 95);
  }

  return clamp(value, 0, 95);
}

function normalizeResistanceBonus(rawValue) {
  const value = toNumber(rawValue, 0);
  if (!Number.isFinite(value) || value === 0) {
    return 0;
  }

  if (value < 0) {
    return Math.abs(value);
  }

  return value;
}

function inferAlignTime(stats, mass) {
  const inertia = getStatNumber(stats, ["Inertia Modifier"], 0.6);
  if (inertia > 0 && mass > 0) {
    const rough = (inertia * Math.log(Math.max(2, mass))) / 2.1;
    return clamp(rough, 2, 24);
  }
  return clamp(inertia * 8, 2.2, 18);
}

function inferCapRechargeSeconds(stats, capacitorValue, fallbackSeconds) {
  const rawCycle = getStatNumber(stats, ["Attribute 79"], 0);
  if (rawCycle > 0) {
    return clamp(asSeconds(rawCycle), 60, 4000);
  }

  const rechargeRate = getStatNumber(stats, ["Capacitor Recharge"], 0);
  if (rechargeRate > 0 && capacitorValue > 0) {
    const derived = (capacitorValue / rechargeRate) * 2.5;
    return clamp(derived, 60, 4000);
  }

  return fallbackSeconds;
}

function parseShipFromLive(rawShip) {
  const stats = rawShip?.stats || {};
  const defaults = inferShipDefaults(rawShip?.group);
  const hpFallback = defaults.size === "large"
    ? { shield: 2200, armor: 1900, hull: 1850 }
    : defaults.size === "medium"
      ? { shield: 1250, armor: 1100, hull: 980 }
      : { shield: 650, armor: 520, hull: 500 };

  const slots = {
    high: Math.max(0, Math.round(getStatNumber(stats, ["High Slots"], defaults.slots.high))),
    mid: Math.max(0, Math.round(getStatNumber(stats, ["Medium Slots"], defaults.slots.mid))),
    low: Math.max(0, Math.round(getStatNumber(stats, ["Low Slots"], defaults.slots.low))),
    engine: Math.max(
      0,
      Math.round(getStatNumber(stats, ["Engine Slots", "Rig Slots"], defaults.slots.engine)),
    ),
  };

  const powergrid = Math.max(1, getStatNumber(stats, ["Powergrid Output"], defaults.resources.powergrid));
  const cpu = Math.max(1, getStatNumber(stats, ["CPU Output"], defaults.resources.cpu));
  const capacitor = Math.max(1, getStatNumber(stats, ["Capacitor"], defaults.resources.capacitor));
  const capRecharge = inferCapRechargeSeconds(stats, capacitor, defaults.resources.capRecharge);
  const fuelCapacity = Math.max(0, getStatNumber(stats, ["Fuel Capacity"], 0));

  const shieldRaw = getStatNumber(stats, ["Shield Capacity"], hpFallback.shield);
  const armorRaw = getStatNumber(stats, ["Armor Hitpoints"], hpFallback.armor);
  const hullRaw = getStatNumber(stats, ["Structure Hitpoints"], hpFallback.hull);

  const shieldHp = Math.max(1, shieldRaw > 0 ? shieldRaw : hpFallback.shield);
  const armorHp = Math.max(1, armorRaw > 0 ? armorRaw : hpFallback.armor);
  const hullHp = Math.max(1, hullRaw > 0 ? hullRaw : hpFallback.hull);

  const shieldRes = {
    em: normalizeResistance(getStatNumber(stats, ["Shield EM Damage Resistance"], 1)),
    therm: normalizeResistance(getStatNumber(stats, ["Shield Thermal Damage Resistance"], 1)),
    kin: normalizeResistance(getStatNumber(stats, ["Shield Kinetic Damage Resistance"], 1)),
    exp: normalizeResistance(getStatNumber(stats, ["Shield Explosive Damage Resistance"], 1)),
  };

  const armorRes = {
    em: normalizeResistance(getStatNumber(stats, ["Armor EM Damage Resistance"], 1)),
    therm: normalizeResistance(getStatNumber(stats, ["Armor Thermal Damage Resistance"], 1)),
    kin: normalizeResistance(getStatNumber(stats, ["Armor Kinetic Damage Resistance"], 1)),
    exp: normalizeResistance(getStatNumber(stats, ["Armor Explosive Damage Resistance"], 1)),
  };

  const hullRes = {
    em: normalizeResistance(getStatNumber(stats, ["Structure EM Damage Resistance"], 1)),
    therm: normalizeResistance(getStatNumber(stats, ["Structure Thermal Damage Resistance"], 1)),
    kin: normalizeResistance(getStatNumber(stats, ["Structure Kinetic Damage Resistance"], 1)),
    exp: normalizeResistance(getStatNumber(stats, ["Structure Explosive Damage Resistance"], 1)),
  };

  return {
    id: String(rawShip?.typeID ?? rawShip?.id ?? ""),
    name: String(rawShip?.name || "Unknown Hull"),
    description: String(rawShip?.description || "").trim(),
    image: String(rawShip?.iconUrl || "").trim(),
    className: String(rawShip?.group || "Ship"),
    moduleSize: inferShipSizeFromGroup(rawShip?.group),
    slots,
    resources: {
      powergrid,
      cpu,
      capacitor,
      capRecharge,
      fuelCapacity,
    },
    hp: {
      shield: shieldHp,
      armor: armorHp,
      hull: hullHp,
    },
    resists: {
      shield: shieldRes,
      armor: armorRes,
      hull: hullRes,
    },
    mobility: {
      speed: Math.max(1, getStatNumber(stats, ["Maximum Velocity"], 140)),
      align: inferAlignTime(stats, toNumber(rawShip?.mass, 0)),
    },
    offense: {
      baseDps: 0,
      baseVolley: 0,
    },
    meta: {
      typeId: rawShip?.typeID ?? rawShip?.id ?? null,
      iconId: rawShip?.iconID ?? null,
      graphicId: rawShip?.graphicID ?? null,
      source: "live-ship-database",
    },
  };
}

function inferModuleSlot(groupName, moduleName) {
  const direct = MODULE_GROUP_SLOT_HINTS[groupName];
  if (direct) {
    return direct;
  }

  const blob = `${groupName || ""} ${moduleName || ""}`.toLowerCase();

  if (/engine|onboard jump drive|warp fuel/.test(blob)) {
    return "engine";
  }

  if (/weapon|laser|coilgun|cannon|plasma|disintegrator|extractor|ejector/.test(blob)) {
    return "high";
  }

  if (/scrambler|web|propulsion|shield hardener|shield recharger|shield/.test(blob)) {
    return "mid";
  }

  if (/armor|repair|defensive|cargohold|nanitic|brace|hull/.test(blob)) {
    return "low";
  }

  if (/rig/.test(blob)) {
    return "engine";
  }

  return "mid";
}

function inferModuleSize(groupName, moduleName, stats) {
  const chargeSize = getStatNumber(stats, ["Charge size"], 0);
  if (chargeSize > 0) {
    if (chargeSize <= 1.4) {
      return "small";
    }
    if (chargeSize <= 2.4) {
      return "medium";
    }
    return "large";
  }

  const fitClass = getStatString(stats, ["Can be fitted to"], "").toLowerCase();
  if (fitClass.includes("battleship")) {
    return "large";
  }
  if (fitClass.includes("cruiser") || fitClass.includes("battlecruiser")) {
    return "medium";
  }
  if (fitClass) {
    return "small";
  }

  const name = String(moduleName || "").toLowerCase();
  if (/\(l\)|\s+l\b|\blarge\b/.test(name)) {
    return "large";
  }
  if (/\(m\)|\s+m\b|\bmedium\b/.test(name)) {
    return "medium";
  }
  if (/\(s\)|\s+s\b|\bsmall\b|\bxs\b/.test(name)) {
    return "small";
  }

  const group = String(groupName || "").toLowerCase();
  if (/battleship/.test(group)) {
    return "large";
  }
  if (/battlecruiser|cruiser/.test(group)) {
    return "medium";
  }

  const pg = getStatNumber(stats, ["Powergrid Usage"], 0);
  if (pg >= 1500) {
    return "large";
  }
  if (pg >= 120) {
    return "medium";
  }

  return "small";
}

function computeWeaponProfile(groupName, size, stats) {
  const group = String(groupName || "").toLowerCase();
  const isCombatWeapon = /(projectile weapon|precursor weapon|plasma weapon|mass driver weapon)/.test(group);
  if (!isCombatWeapon) {
    return { dps: 0, volley: 0 };
  }

  const baseDamageBySize = {
    small: 34,
    medium: 98,
    large: 240,
  };

  const baseDamage = baseDamageBySize[size] || baseDamageBySize.small;
  const damageModifier = getStatNumber(stats, ["Damage Modifier"], 1);
  const cycleBonus = getStatNumber(stats, ["Damage Multiplier Bonus Per Cycle"], 0) / 100;
  const maxBonus = getStatNumber(stats, ["Maximum Damage Multiplier Bonus"], 0) / 100;
  const chargesPerCycle = Math.max(1, getStatNumber(stats, ["Charges Per Cycle"], 1));

  const rate = asSeconds(getStatNumber(stats, ["Rate of fire", "Activation time / duration"], 0));
  const cycleTime = rate > 0 ? rate : 2.6;

  const effectiveDamageMultiplier = Math.max(0.1, damageModifier + cycleBonus + maxBonus);
  const volley = baseDamage * effectiveDamageMultiplier * chargesPerCycle;
  const dps = volley / Math.max(0.25, cycleTime);

  return {
    dps,
    volley,
  };
}

function deriveBonuses(groupName, moduleName, stats) {
  const bonuses = {};
  const groupBlob = `${groupName || ""} ${moduleName || ""}`.toLowerCase();

  const speedBonus = getStatNumber(stats, ["Maximum Velocity Bonus"], 0);
  if (speedBonus > 0) {
    bonuses.speedPercent = speedBonus;
  }

  const shieldHp = getStatNumber(stats, ["Shield Hitpoint Bonus"], 0);
  if (shieldHp > 0) {
    bonuses.shieldHpFlat = shieldHp;
  }

  const armorHp = getStatNumber(stats, ["Armor Hitpoint Bonus"], 0);
  if (armorHp > 0) {
    bonuses.armorHpFlat = armorHp;
  }

  const cargoDamageBonus = getStatNumber(stats, ["Maximum Damage Multiplier Bonus"], 0);
  if (cargoDamageBonus > 0 && !/weapon/.test(groupBlob)) {
    bonuses.dpsPercent = cargoDamageBonus;
  }

  const capPenalty = getStatNumber(stats, ["Capacitor Recharge Penalty"], 0);
  if (capPenalty > 0) {
    bonuses.capRechargePercent = -(capPenalty * 5.2);
  }

  const capRechargeBonus = getStatNumber(stats, ["Capacitor Recharge"], 0);
  if (capRechargeBonus > 0) {
    bonuses.capRechargePercent = toNumber(bonuses.capRechargePercent, 0) + capRechargeBonus;
  }

  const resistSource = {
    em: normalizeResistanceBonus(
      getStatNumber(stats, ["EM Damage Resistance Bonus", "Active Em Damage Resistance"], 0),
    ),
    therm: normalizeResistanceBonus(
      getStatNumber(stats, ["Thermal Damage Resistance Bonus", "Active Thermal Damage Resistance"], 0),
    ),
    kin: normalizeResistanceBonus(
      getStatNumber(stats, ["Kinetic Damage Resistance Bonus", "Active Kinetic Damage Resistance"], 0),
    ),
    exp: normalizeResistanceBonus(
      getStatNumber(stats, ["Explosive Damage Resistance Bonus", "Active Explosive Damage Resistance"], 0),
    ),
  };

  const hasResist = Object.values(resistSource).some((value) => value > 0);
  if (hasResist) {
    if (/shield|field array/.test(groupBlob)) {
      bonuses.shieldResist = resistSource;
    } else if (/armor|plate|nanitic|hull/.test(groupBlob)) {
      bonuses.armorResist = resistSource;
    } else {
      bonuses.shieldResist = resistSource;
      bonuses.armorResist = resistSource;
    }
  }

  return bonuses;
}

function inferEngineFuelFamily(groupName, moduleName) {
  const blob = `${groupName || ""} ${moduleName || ""}`.toLowerCase();
  if (/crude|\bcd\d/.test(blob)) {
    return "crude";
  }
  if (/hydrogen|embark|sojourn/.test(blob)) {
    return "hydrogen";
  }
  return "";
}

function parseModuleFromLive(rawModule) {
  const stats = rawModule?.stats || {};
  const name = String(rawModule?.name || "Unknown Module");
  const group = String(rawModule?.group || "Utility");
  const slot = inferModuleSlot(group, name);
  const size = inferModuleSize(group, name, stats);

  const activationCost = getStatNumber(stats, ["Activation Cost"], 0);
  const activationDuration = asSeconds(getStatNumber(stats, ["Activation time / duration"], 0));
  const capPenalty = getStatNumber(stats, ["Capacitor Recharge Penalty"], 0);

  let capUse = 0;
  if (activationCost > 0 && activationDuration > 0) {
    capUse += activationCost / activationDuration;
  }
  if (capPenalty > 0) {
    capUse += capPenalty;
  }

  const warpFuelMultiplier = getStatNumber(stats, ["Warp Fuel Multiplier"], 0);
  const onboardJumpDrive = getStatNumber(stats, ["Onboard Jump Drive"], 0) > 0.5;
  const engineFuelFamily = slot === "engine" ? inferEngineFuelFamily(group, name) : "";

  const weaponProfile = computeWeaponProfile(group, size, stats);
  const bonuses = deriveBonuses(group, name, stats);

  return {
    id: String(rawModule?.typeID ?? rawModule?.id ?? ""),
    name,
    slot,
    size,
    group,
    description: String(rawModule?.description || ""),
    icon: String(rawModule?.iconUrl || "").trim(),
    powergrid: Math.max(0, getStatNumber(stats, ["Powergrid Usage"], 0)),
    cpu: Math.max(0, getStatNumber(stats, ["CPU usage", "CPU Usage"], 0)),
    capUse,
    dps: weaponProfile.dps,
    volley: weaponProfile.volley,
    bonuses,
    engine:
      slot === "engine"
        ? {
            warpFuelMultiplier,
            onboardJumpDrive,
            fuelFamily: engineFuelFamily,
          }
        : null,
    meta: {
      typeId: rawModule?.typeID ?? rawModule?.id ?? null,
      iconId: rawModule?.iconID ?? null,
      graphicId: rawModule?.graphicID ?? null,
      source: "live-module-database",
    },
  };
}

function dedupeById(entries) {
  const seen = new Set();
  const output = [];

  for (const entry of entries) {
    if (!entry?.id) {
      continue;
    }

    if (seen.has(entry.id)) {
      continue;
    }

    seen.add(entry.id);
    output.push(entry);
  }

  return output;
}

function validateCatalog(payload) {
  if (!payload || typeof payload !== "object") {
    throw new Error("catalog payload missing");
  }

  if (!Array.isArray(payload.ships) || payload.ships.length === 0) {
    throw new Error("catalog has no ships");
  }

  if (!Array.isArray(payload.modules) || payload.modules.length === 0) {
    throw new Error("catalog has no modules");
  }
}

async function fetchJsonWithTimeout(url) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`upstream ${response.status} ${response.statusText}`);
    }

    return await response.json();
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchCatalogFromLiveDatabase() {
  const [shipsRaw, modulesRaw] = await Promise.all([
    fetchJsonWithTimeout(SHIPS_UPSTREAM),
    fetchJsonWithTimeout(MODULES_UPSTREAM),
  ]);

  const shipsList = Array.isArray(shipsRaw?.ships) ? shipsRaw.ships : [];
  const modulesList = Array.isArray(modulesRaw?.modules) ? modulesRaw.modules : [];

  const ships = dedupeById(
    shipsList
      .map((entry) => parseShipFromLive(entry))
      .filter((entry) => entry.id && entry.name),
  );

  const modules = dedupeById(
    modulesList
      .map((entry) => parseModuleFromLive(entry))
      .filter((entry) => entry.id && entry.name && SLOT_ORDER.includes(entry.slot)),
  );

  const payload = {
    source: "live-ship-module-database",
    fetched_at: new Date().toISOString(),
    ships,
    modules,
    meta: {
      ships_upstream: SHIPS_UPSTREAM,
      modules_upstream: MODULES_UPSTREAM,
    },
  };

  validateCatalog(payload);
  return payload;
}

function inferFallbackSlot(groupName, moduleName) {
  return inferModuleSlot(groupName, moduleName);
}

function inferFallbackSize(groupName, moduleName) {
  const blob = `${groupName || ""} ${moduleName || ""}`.toLowerCase();

  if (/\(l\)|\blarge\b|battleship/.test(blob)) {
    return "large";
  }
  if (/\(m\)|\bmedium\b|battlecruiser|cruiser/.test(blob)) {
    return "medium";
  }
  return "small";
}

function parseShipFromWorldType(typeEntry) {
  const defaults = inferShipDefaults(typeEntry?.groupName);

  return {
    id: String(typeEntry?.id ?? ""),
    name: String(typeEntry?.name || "Unknown Hull"),
    description: String(typeEntry?.description || "").trim(),
    image: String(typeEntry?.iconUrl || "").trim(),
    className: String(typeEntry?.groupName || "Ship"),
    moduleSize: defaults.size,
    slots: deepClone(defaults.slots),
    resources: deepClone(defaults.resources),
    hp: {
      shield: defaults.size === "large" ? 2200 : defaults.size === "medium" ? 1250 : 650,
      armor: defaults.size === "large" ? 1900 : defaults.size === "medium" ? 1100 : 520,
      hull: defaults.size === "large" ? 1850 : defaults.size === "medium" ? 980 : 500,
    },
    resists: {
      shield: { em: 20, therm: 30, kin: 40, exp: 50 },
      armor: { em: 50, therm: 40, kin: 30, exp: 20 },
      hull: { em: 0, therm: 0, kin: 0, exp: 0 },
    },
    mobility: {
      speed: defaults.size === "large" ? 115 : defaults.size === "medium" ? 210 : 345,
      align: defaults.size === "large" ? 13.5 : defaults.size === "medium" ? 8.8 : 4.8,
    },
    offense: {
      baseDps: 0,
      baseVolley: 0,
    },
    meta: {
      typeId: typeEntry?.id ?? null,
      iconId: typeEntry?.iconID ?? null,
      source: "world-api-fallback",
    },
  };
}

function parseModuleFromWorldType(typeEntry) {
  const groupName = String(typeEntry?.groupName || "Utility");
  const name = String(typeEntry?.name || "Unknown Module");
  const slot = inferFallbackSlot(groupName, name);
  const size = inferFallbackSize(groupName, name);

  return {
    id: String(typeEntry?.id ?? ""),
    name,
    slot,
    size,
    group: groupName,
    description: String(typeEntry?.description || ""),
    icon: String(typeEntry?.iconUrl || "").trim(),
    powergrid: size === "large" ? 850 : size === "medium" ? 170 : 24,
    cpu: size === "large" ? 45 : size === "medium" ? 24 : 12,
    capUse: size === "large" ? 12 : size === "medium" ? 5 : 2,
    dps: 0,
    volley: 0,
    bonuses: {},
    engine: null,
    meta: {
      typeId: typeEntry?.id ?? null,
      iconId: typeEntry?.iconID ?? null,
      source: "world-api-fallback",
    },
  };
}

function deepClone(value) {
  return JSON.parse(JSON.stringify(value));
}

async function fetchAllWorldTypes() {
  const types = [];
  const base = WORLD_UPSTREAM.replace(/\/$/, "");
  const limit = WORLD_TYPES_PAGE_LIMIT;
  let offset = 0;
  let page = 0;
  let expectedTotal = null;

  while (page < WORLD_TYPES_MAX_PAGES) {
    const url = `${base}/v2/types?limit=${limit}&offset=${offset}`;
    const payload = await fetchJsonWithTimeout(url);
    const chunk = Array.isArray(payload?.data) ? payload.data : [];
    const total = Number(payload?.metadata?.total);
    if (Number.isFinite(total) && total >= 0) {
      expectedTotal = Math.round(total);
    }

    if (chunk.length === 0) {
      break;
    }

    types.push(...chunk);

    if (chunk.length < limit) {
      break;
    }

    if (expectedTotal !== null && types.length >= expectedTotal) {
      break;
    }

    page += 1;
    offset += limit;
  }

  return {
    types,
    fetchedCount: types.length,
    expectedTotal: expectedTotal === null ? null : expectedTotal,
    pageLimit: limit,
  };
}

async function fetchCatalogFromWorldApiFallback() {
  const worldTypes = await fetchAllWorldTypes();
  const types = worldTypes.types;

  const ships = dedupeById(
    types
      .filter((entry) => String(entry?.categoryName || "").toLowerCase() === "ship")
      .map((entry) => parseShipFromWorldType(entry)),
  );

  const modules = dedupeById(
    types
      .filter((entry) => String(entry?.categoryName || "").toLowerCase() === "module")
      .map((entry) => parseModuleFromWorldType(entry)),
  );

  const next = {
    source: "world-api-fallback",
    fetched_at: new Date().toISOString(),
    ships,
    modules,
    meta: {
      world_upstream: WORLD_UPSTREAM,
      reason: "live ship/module database unavailable",
      world_types_fetched: worldTypes.fetchedCount,
      world_types_total: worldTypes.expectedTotal,
      world_types_page_limit: worldTypes.pageLimit,
    },
  };

  validateCatalog(next);
  return next;
}

async function buildCatalogPayload() {
  try {
    return await fetchCatalogFromLiveDatabase();
  } catch (primaryError) {
    const fallback = await fetchCatalogFromWorldApiFallback();
    fallback.meta = {
      ...(fallback.meta || {}),
      primary_error: String(primaryError?.message || primaryError),
      ships_upstream: SHIPS_UPSTREAM,
      modules_upstream: MODULES_UPSTREAM,
    };
    return fallback;
  }
}

app.use(compression());
app.use(express.json({ limit: "1mb" }));

app.get("/favicon.ico", (req, res) => {
  if (!fs.existsSync(FAVICON_PATH)) {
    res.status(404).end();
    return;
  }
  res.sendFile(FAVICON_PATH);
});

app.get("/auth/session", (req, res) => {
  const current = currentSessionFromRequest(req);
  if (!current) {
    res.json({
      authenticated: false,
      user: null,
      discordConfigured: discordConfigured(),
    });
    return;
  }

  res.json({
    authenticated: true,
    user: {
      id: current.user.id,
      username: current.user.username,
      discriminator: current.user.discriminator,
      globalName: current.user.globalName,
      avatarUrl: discordAvatarUrl(current.user),
    },
    discordConfigured: discordConfigured(),
  });
});

app.get("/auth/discord", (req, res) => {
  if (!discordConfigured()) {
    res.status(503).json({
      error: "discord_not_configured",
      message: "Discord OAuth is not configured on this server.",
    });
    return;
  }

  clearExpiredAuthStates();
  const stateToken = randomToken(20);
  authStateCache.set(stateToken, oauthStatePayload(req));

  const params = new URLSearchParams({
    client_id: DISCORD_CLIENT_ID,
    response_type: "code",
    redirect_uri: DISCORD_REDIRECT_URI,
    scope: DISCORD_OAUTH_SCOPES,
    state: stateToken,
  });

  res.redirect(`${DISCORD_AUTH_URL}?${params.toString()}`);
});

app.get("/auth/discord/callback", async (req, res) => {
  if (!discordConfigured()) {
    res.status(503).send("Discord OAuth not configured.");
    return;
  }

  clearExpiredAuthStates();

  const incomingState = String(req.query?.state || "");
  const code = String(req.query?.code || "");
  const statePayload = authStateCache.get(incomingState);
  authStateCache.delete(incomingState);

  if (!statePayload || !code) {
    res.status(400).send("Invalid Discord OAuth callback.");
    return;
  }

  try {
    const accessToken = await exchangeDiscordCodeForToken(code);
    const user = await fetchDiscordIdentity(accessToken);
    const sessionId = registerSessionForUser(user);
    setSessionCookie(res, sessionId);
    res.redirect("/");
  } catch (error) {
    res.status(502).send(`Discord sign-in failed: ${String(error?.message || error)}`);
  }
});

app.post("/auth/logout", (req, res) => {
  const current = currentSessionFromRequest(req);
  if (current?.sessionId) {
    sessionCache.delete(current.sessionId);
  }
  clearSessionCookie(res);
  res.json({ ok: true });
});

app.get("/api/health", (req, res) => {
  const cacheState = getCacheState(catalogCache.entry);
  res.json({
    status: "ok",
    service: "frontier-fittings",
    catalog_cache: cacheState.kind,
    ships_upstream: SHIPS_UPSTREAM,
    modules_upstream: MODULES_UPSTREAM,
    world_upstream: WORLD_UPSTREAM,
    server_time: new Date().toISOString(),
  });
});

app.get("/api/fits", requireAuth, (req, res) => {
  const userId = req.frontierSession.user.id;
  const fits = readUserFits(userId);
  res.json({ fits });
});

app.post("/api/fits", requireAuth, (req, res) => {
  try {
    const userId = req.frontierSession.user.id;
    const fits = upsertUserFit(userId, req.body);
    res.json({ fits });
  } catch (error) {
    res.status(400).json({
      error: "fit_save_failed",
      message: String(error?.message || error),
    });
  }
});

app.delete("/api/fits/:id", requireAuth, (req, res) => {
  try {
    const userId = req.frontierSession.user.id;
    const fits = deleteUserFit(userId, req.params.id);
    res.json({ fits });
  } catch (error) {
    res.status(400).json({
      error: "fit_delete_failed",
      message: String(error?.message || error),
    });
  }
});

app.get("/api/catalog", async (req, res) => {
  const current = getCacheState(catalogCache.entry);

  if (current.kind === "fresh") {
    res.setHeader("X-Cache", "HIT");
    res.json(current.entry.payload);
    return;
  }

  try {
    const payload = await buildCatalogPayload();
    setCatalogCache(payload);
    res.setHeader("X-Cache", current.kind === "stale" ? "REFRESH" : "MISS");
    res.json(payload);
  } catch (error) {
    if (current.kind === "stale") {
      res.setHeader("X-Cache", "STALE");
      res.setHeader("X-Cache-Warning", "Serving stale catalog due to upstream failure");
      res.json(current.entry.payload);
      return;
    }

    res.status(502).json({
      error: "catalog_unavailable",
      message: "Unable to load ship/module catalog from configured upstream sources.",
      detail: String(error?.message || error),
    });
  }
});

app.use(express.static(ROOT_DIR, { index: "index.html" }));

app.get("*", (req, res) => {
  res.sendFile(INDEX_PATH);
});

ensureDirectory(FRONTIER_USERS_DIR);
setInterval(() => {
  clearExpiredAuthStates();
  clearExpiredSessions();
}, 60 * 1000).unref();

app.listen(PORT, () => {
  console.log(`Frontier Fittings listening on http://localhost:${PORT}`);
  console.log(`Ships upstream: ${SHIPS_UPSTREAM}`);
  console.log(`Modules upstream: ${MODULES_UPSTREAM}`);
  console.log(`World fallback: ${WORLD_UPSTREAM}`);
  console.log(`Session cookie secure: ${SESSION_COOKIE_SECURE ? "true" : "false"}`);
  console.log(`Discord OAuth configured: ${discordConfigured() ? "yes" : "no"}`);
  console.log(`Fit storage path: ${FRONTIER_USERS_DIR}`);
});
