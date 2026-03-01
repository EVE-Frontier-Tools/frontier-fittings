const SLOT_ORDER = ["high", "mid", "low", "engine"];
const SLOT_LABEL = {
  high: "High Slots",
  mid: "Mid Slots",
  low: "Low Slots",
  engine: "Engine Slot",
};
const SLOT_SHORT = {
  high: "H",
  mid: "M",
  low: "L",
  engine: "E",
};
const SLOT_FILTER_ORDER = ["all", ...SLOT_ORDER];
const MODULE_SIZE_RANK = {
  small: 1,
  medium: 2,
  large: 3,
};
const LOCAL_MODULE_ICON_MAP_URL = "/assets/data/module-icon-map.json";
const LOCAL_SHIP_IMAGE_BASE_URL = "/assets/img/ships";
const LOCAL_MODULE_ICON_BASE_URL = "/assets/img/fittings";
const LOCAL_MODULE_ICON_KEYS = new Set([
  "25778",
  "25784",
  "2582348",
  "2582359",
  "2582360",
  "2582361",
  "2582363",
  "2582366",
  "2582367",
  "2582391",
  "2582393",
  "2582397",
  "2582398",
  "2582401",
  "2582402",
  "2582403",
  "2582404",
  "2582408",
  "2582414",
  "2582415",
  "2582416",
  "27027",
  "27028",
  "27039",
  "27040",
  "27052",
]);
const WORLD_FUELS_API_URL = "https://world-api-stillness.live.tech.evefrontier.com/v2/fuels?limit=100&offset=0";
const EF_FUEL_DISTANCE_CONSTANT = 0.0000001;
const EF_SHIP_MASS_BY_NAME = {
  carom: 7200000,
  stride: 7900000,
  reflex: 9750000,
  recurve: 10400000,
  reiver: 10200000,
  usv: 30266600,
  lorha: 31369320,
  mcf: 52313760,
  tades: 74655480,
  haf: 81883000,
  maul: 548435920,
  chumaq: 1739489520,
};
const EF_DEFAULT_SHIP_MASS_BY_SIZE = {
  small: 10000000,
  medium: 50000000,
  large: 600000000,
};
const DEFAULT_FUELS = [
  { id: "d1fuel", name: "D1 Fuel", quality: 10, family: "hydrogen", icon: "https://artifacts.evefrontier.com/types/88335.png" },
  { id: "d2fuel", name: "D2 Fuel", quality: 15, family: "hydrogen", icon: "https://artifacts.evefrontier.com/types/88319.png" },
  { id: "eu40fuel", name: "EU-40 Fuel", quality: 40, family: "crude", icon: "https://artifacts.evefrontier.com/types/78516.png" },
  { id: "eu90fuel", name: "EU-90 Fuel", quality: 90, family: "crude", icon: "https://artifacts.evefrontier.com/types/78437.png" },
  { id: "sof40fuel", name: "SOF-40 Fuel", quality: 40, family: "crude", icon: "https://artifacts.evefrontier.com/types/84868.png" },
  { id: "sof80fuel", name: "SOF-80 Fuel", quality: 80, family: "crude", icon: "https://artifacts.evefrontier.com/types/78515.png" },
];

const MAX_SAVED_FITS = 120;

let MODULE_ICON_BY_NAME = {};
let FUELS = DEFAULT_FUELS.slice();
const LOCAL_SHIP_IMAGE_KEYS = new Set([
  "chumaq",
  "haf",
  "lorha",
  "maul",
  "mcf",
  "recurve",
  "reflex",
  "reiver",
  "tades",
  "usv",
  "wend",
]);

let SHIPS = [
  {
    id: "falconer-nova",
    name: "Falconer Nova",
    className: "Frigate",
    moduleSize: "small",
    slots: { high: 3, mid: 3, low: 2, engine: 1 },
    resources: { powergrid: 52, cpu: 220, capacitor: 420, capRecharge: 180 },
    hp: { shield: 460, armor: 340, hull: 320 },
    resists: {
      shield: { em: 20, therm: 34, kin: 46, exp: 54 },
      armor: { em: 50, therm: 38, kin: 30, exp: 20 },
      hull: { em: 0, therm: 0, kin: 0, exp: 0 },
    },
    mobility: { speed: 430, align: 4.2 },
    offense: { baseDps: 0, baseVolley: 0 },
  },
  {
    id: "reaver-jackal",
    name: "Reaver Jackal",
    className: "Frigate",
    moduleSize: "small",
    slots: { high: 4, mid: 2, low: 2, engine: 1 },
    resources: { powergrid: 58, cpu: 205, capacitor: 400, capRecharge: 175 },
    hp: { shield: 410, armor: 380, hull: 360 },
    resists: {
      shield: { em: 28, therm: 36, kin: 42, exp: 48 },
      armor: { em: 52, therm: 44, kin: 30, exp: 18 },
      hull: { em: 0, therm: 0, kin: 0, exp: 0 },
    },
    mobility: { speed: 410, align: 4.4 },
    offense: { baseDps: 0, baseVolley: 0 },
  },
  {
    id: "darter-surveyor",
    name: "Darter Surveyor",
    className: "Frigate",
    moduleSize: "small",
    slots: { high: 2, mid: 4, low: 2, engine: 1 },
    resources: { powergrid: 46, cpu: 250, capacitor: 480, capRecharge: 170 },
    hp: { shield: 430, armor: 300, hull: 330 },
    resists: {
      shield: { em: 22, therm: 34, kin: 44, exp: 52 },
      armor: { em: 50, therm: 36, kin: 30, exp: 22 },
      hull: { em: 0, therm: 0, kin: 0, exp: 0 },
    },
    mobility: { speed: 445, align: 3.9 },
    offense: { baseDps: 0, baseVolley: 0 },
  },
  {
    id: "solace-warden",
    name: "Solace Warden",
    className: "Cruiser",
    moduleSize: "medium",
    slots: { high: 5, mid: 4, low: 4, engine: 1 },
    resources: { powergrid: 640, cpu: 510, capacitor: 2050, capRecharge: 380 },
    hp: { shield: 1650, armor: 1420, hull: 1320 },
    resists: {
      shield: { em: 18, therm: 32, kin: 46, exp: 56 },
      armor: { em: 52, therm: 42, kin: 32, exp: 20 },
      hull: { em: 0, therm: 0, kin: 0, exp: 0 },
    },
    mobility: { speed: 280, align: 8.2 },
    offense: { baseDps: 0, baseVolley: 0 },
  },
  {
    id: "ember-vandal",
    name: "Ember Vandal",
    className: "Cruiser",
    moduleSize: "medium",
    slots: { high: 5, mid: 3, low: 5, engine: 1 },
    resources: { powergrid: 700, cpu: 470, capacitor: 1880, capRecharge: 390 },
    hp: { shield: 1480, armor: 1620, hull: 1400 },
    resists: {
      shield: { em: 26, therm: 36, kin: 42, exp: 48 },
      armor: { em: 56, therm: 44, kin: 30, exp: 16 },
      hull: { em: 0, therm: 0, kin: 0, exp: 0 },
    },
    mobility: { speed: 265, align: 8.8 },
    offense: { baseDps: 0, baseVolley: 0 },
  },
  {
    id: "helix-bastion",
    name: "Helix Bastion",
    className: "Battlecruiser",
    moduleSize: "medium",
    slots: { high: 6, mid: 5, low: 5, engine: 1 },
    resources: { powergrid: 980, cpu: 630, capacitor: 3150, capRecharge: 470 },
    hp: { shield: 2900, armor: 2400, hull: 2300 },
    resists: {
      shield: { em: 24, therm: 38, kin: 48, exp: 58 },
      armor: { em: 54, therm: 44, kin: 34, exp: 22 },
      hull: { em: 0, therm: 0, kin: 0, exp: 0 },
    },
    mobility: { speed: 180, align: 12.1 },
    offense: { baseDps: 0, baseVolley: 0 },
  },
];

let MODULES = [
  {
    id: "light-coil-blaster-i",
    name: "Light Coil Blaster I",
    slot: "high",
    size: "small",
    group: "Hybrid Weapon",
    description: "Close range burst turret with strong thermal output.",
    powergrid: 8,
    cpu: 18,
    capUse: 4.6,
    dps: 34,
    volley: 96,
  },
  {
    id: "light-rail-lance-i",
    name: "Light Rail Lance I",
    slot: "high",
    size: "small",
    group: "Hybrid Weapon",
    description: "Longer range rail turret with steady pressure.",
    powergrid: 9,
    cpu: 21,
    capUse: 3.8,
    dps: 30,
    volley: 112,
  },
  {
    id: "pulse-laser-emitter-i",
    name: "Pulse Laser Emitter I",
    slot: "high",
    size: "small",
    group: "Energy Weapon",
    description: "Fast cycle laser with balanced damage profile.",
    powergrid: 10,
    cpu: 20,
    capUse: 5.1,
    dps: 33,
    volley: 98,
  },
  {
    id: "swarm-rocket-rack-i",
    name: "Swarm Rocket Rack I",
    slot: "high",
    size: "small",
    group: "Missile Weapon",
    description: "Rapid launcher for short engagements.",
    powergrid: 7,
    cpu: 22,
    capUse: 1.4,
    dps: 37,
    volley: 86,
  },
  {
    id: "micro-neutralizer-i",
    name: "Micro Neutralizer I",
    slot: "high",
    size: "small",
    group: "Energy Warfare",
    description: "Drains target capacitor at close range.",
    powergrid: 12,
    cpu: 24,
    capUse: 12.5,
    dps: 0,
    volley: 0,
    bonuses: {
      dpsPercent: 2,
    },
  },
  {
    id: "compact-nosferatu-i",
    name: "Compact Nosferatu I",
    slot: "high",
    size: "small",
    group: "Energy Warfare",
    description: "Energy siphon to improve capacitor sustain.",
    powergrid: 6,
    cpu: 17,
    capUse: -2.2,
    dps: 0,
    volley: 0,
  },
  {
    id: "micro-repair-link-i",
    name: "Micro Remote Repair Link I",
    slot: "high",
    size: "small",
    group: "Logistics",
    description: "Support projector for allied armor patches.",
    powergrid: 9,
    cpu: 26,
    capUse: 8.5,
    dps: 0,
    volley: 0,
  },
  {
    id: "medium-autocannon-array-i",
    name: "Medium Autocannon Array I",
    slot: "high",
    size: "medium",
    group: "Projectile Weapon",
    description: "High pressure autocannon battery.",
    powergrid: 72,
    cpu: 31,
    capUse: 2,
    dps: 84,
    volley: 236,
  },
  {
    id: "medium-railgun-array-i",
    name: "Medium Railgun Array I",
    slot: "high",
    size: "medium",
    group: "Hybrid Weapon",
    description: "Medium rail battery tuned for sustained range.",
    powergrid: 88,
    cpu: 34,
    capUse: 5.4,
    dps: 78,
    volley: 294,
  },
  {
    id: "heavy-missile-rack-i",
    name: "Heavy Missile Rack I",
    slot: "high",
    size: "medium",
    group: "Missile Weapon",
    description: "Medium launcher with flexible payload output.",
    powergrid: 64,
    cpu: 40,
    capUse: 1.8,
    dps: 88,
    volley: 254,
  },
  {
    id: "medium-pulse-beam-i",
    name: "Medium Pulse Beam I",
    slot: "high",
    size: "medium",
    group: "Energy Weapon",
    description: "Heavy pulse laser cluster for close fleet actions.",
    powergrid: 92,
    cpu: 33,
    capUse: 8.2,
    dps: 86,
    volley: 272,
  },
  {
    id: "medium-neutralizer-i",
    name: "Medium Neutralizer I",
    slot: "high",
    size: "medium",
    group: "Energy Warfare",
    description: "Large drain cycle, typically fit on brawlers.",
    powergrid: 110,
    cpu: 46,
    capUse: 21,
    dps: 0,
    volley: 0,
    bonuses: {
      dpsPercent: 4,
    },
  },
  {
    id: "remote-armor-link-i",
    name: "Remote Armor Link I",
    slot: "high",
    size: "medium",
    group: "Logistics",
    description: "Medium armor projection for gang support.",
    powergrid: 68,
    cpu: 42,
    capUse: 15,
    dps: 0,
    volley: 0,
  },
  {
    id: "1mn-afterburner-i",
    name: "1MN Afterburner I",
    slot: "mid",
    size: "small",
    group: "Propulsion",
    description: "Compact thrust drive for frigate maneuvering.",
    powergrid: 4,
    cpu: 21,
    capUse: 4.9,
    dps: 0,
    volley: 0,
    bonuses: {
      speedPercent: 56,
    },
  },
  {
    id: "5mn-microwarpdrive-i",
    name: "5MN Microwarpdrive I",
    slot: "mid",
    size: "small",
    group: "Propulsion",
    description: "Rapid burst propulsion with high cap pressure.",
    powergrid: 11,
    cpu: 36,
    capUse: 11.8,
    dps: 0,
    volley: 0,
    bonuses: {
      speedPercent: 138,
    },
  },
  {
    id: "small-shield-extender-i",
    name: "Small Shield Extender I",
    slot: "mid",
    size: "small",
    group: "Shield Tank",
    description: "Adds raw shield buffer.",
    powergrid: 3,
    cpu: 22,
    capUse: 0,
    dps: 0,
    volley: 0,
    bonuses: {
      shieldHpFlat: 240,
    },
  },
  {
    id: "small-multispectrum-hardener-i",
    name: "Small Multispectrum Hardener I",
    slot: "mid",
    size: "small",
    group: "Shield Tank",
    description: "Boosts omni shield resistances.",
    powergrid: 2,
    cpu: 30,
    capUse: 3.2,
    dps: 0,
    volley: 0,
    bonuses: {
      shieldResistAll: 12,
    },
  },
  {
    id: "small-capacitor-battery-i",
    name: "Small Capacitor Battery I",
    slot: "mid",
    size: "small",
    group: "Capacitor",
    description: "Improves capacitor pool and stability.",
    powergrid: 3,
    cpu: 18,
    capUse: 0,
    dps: 0,
    volley: 0,
    bonuses: {
      capacitorFlat: 120,
      capRechargePercent: 8,
    },
  },
  {
    id: "stasis-webifier-i",
    name: "Stasis Webifier I",
    slot: "mid",
    size: "small",
    group: "Control",
    description: "Reduces target velocity for tackle teams.",
    powergrid: 1,
    cpu: 28,
    capUse: 1.2,
    dps: 0,
    volley: 0,
  },
  {
    id: "warp-scrambler-i",
    name: "Warp Scrambler I",
    slot: "mid",
    size: "small",
    group: "Control",
    description: "Short range warp disruption system.",
    powergrid: 1,
    cpu: 30,
    capUse: 1.6,
    dps: 0,
    volley: 0,
  },
  {
    id: "target-painter-i",
    name: "Target Painter I",
    slot: "mid",
    size: "small",
    group: "Control",
    description: "Signature bloom for improved weapon application.",
    powergrid: 1,
    cpu: 24,
    capUse: 1.8,
    dps: 0,
    volley: 0,
    bonuses: {
      dpsPercent: 5,
    },
  },
  {
    id: "10mn-afterburner-i",
    name: "10MN Afterburner I",
    slot: "mid",
    size: "medium",
    group: "Propulsion",
    description: "Cruiser class afterburner with sustained boost.",
    powergrid: 42,
    cpu: 32,
    capUse: 12,
    dps: 0,
    volley: 0,
    bonuses: {
      speedPercent: 54,
    },
  },
  {
    id: "50mn-microwarpdrive-i",
    name: "50MN Microwarpdrive I",
    slot: "mid",
    size: "medium",
    group: "Propulsion",
    description: "Heavy thrust drive for aggressive repositioning.",
    powergrid: 98,
    cpu: 42,
    capUse: 26,
    dps: 0,
    volley: 0,
    bonuses: {
      speedPercent: 132,
    },
  },
  {
    id: "medium-shield-extender-i",
    name: "Medium Shield Extender I",
    slot: "mid",
    size: "medium",
    group: "Shield Tank",
    description: "Cruiser scale shield buffer extension.",
    powergrid: 34,
    cpu: 28,
    capUse: 0,
    dps: 0,
    volley: 0,
    bonuses: {
      shieldHpFlat: 1180,
    },
  },
  {
    id: "medium-multispectrum-hardener-i",
    name: "Medium Multispectrum Hardener I",
    slot: "mid",
    size: "medium",
    group: "Shield Tank",
    description: "Boosts omni shield resist profile.",
    powergrid: 12,
    cpu: 39,
    capUse: 8.4,
    dps: 0,
    volley: 0,
    bonuses: {
      shieldResistAll: 14,
    },
  },
  {
    id: "medium-capacitor-battery-i",
    name: "Medium Capacitor Battery I",
    slot: "mid",
    size: "medium",
    group: "Capacitor",
    description: "Expands capacitor pool for sustained operation.",
    powergrid: 18,
    cpu: 28,
    capUse: 0,
    dps: 0,
    volley: 0,
    bonuses: {
      capacitorFlat: 560,
      capRechargePercent: 10,
    },
  },
  {
    id: "signal-disruptor-i",
    name: "Signal Disruptor I",
    slot: "mid",
    size: "medium",
    group: "Control",
    description: "Electronic pressure and tracking interference.",
    powergrid: 7,
    cpu: 40,
    capUse: 6,
    dps: 0,
    volley: 0,
    bonuses: {
      dpsPercent: 3,
    },
  },
  {
    id: "gyrostabilizer-i",
    name: "Gyrostabilizer I",
    slot: "low",
    size: "small",
    group: "Damage",
    description: "Projectile and hybrid damage amplifier.",
    powergrid: 1,
    cpu: 24,
    capUse: 0,
    dps: 0,
    volley: 0,
    bonuses: {
      dpsPercent: 10,
    },
  },
  {
    id: "ballistic-control-i",
    name: "Ballistic Control I",
    slot: "low",
    size: "small",
    group: "Damage",
    description: "Missile damage and cycle optimization.",
    powergrid: 1,
    cpu: 25,
    capUse: 0,
    dps: 0,
    volley: 0,
    bonuses: {
      dpsPercent: 9,
    },
  },
  {
    id: "heat-sink-array-i",
    name: "Heat Sink Array I",
    slot: "low",
    size: "small",
    group: "Damage",
    description: "Energy weapon output amplifier.",
    powergrid: 1,
    cpu: 24,
    capUse: 0,
    dps: 0,
    volley: 0,
    bonuses: {
      dpsPercent: 11,
    },
  },
  {
    id: "damage-control-i",
    name: "Damage Control I",
    slot: "low",
    size: "small",
    group: "Defense",
    description: "Emergency reinforcement across all layers.",
    powergrid: 1,
    cpu: 20,
    capUse: 0,
    dps: 0,
    volley: 0,
    bonuses: {
      shieldResistAll: 8,
      armorResistAll: 8,
      hullResistAll: 12,
    },
  },
  {
    id: "nanofiber-structure-i",
    name: "Nanofiber Structure I",
    slot: "low",
    size: "small",
    group: "Mobility",
    description: "Lightweight structure tuning for higher speed.",
    powergrid: 1,
    cpu: 16,
    capUse: 0,
    dps: 0,
    volley: 0,
    bonuses: {
      speedPercent: 12,
    },
  },
  {
    id: "reactor-control-unit-i",
    name: "Reactor Control Unit I",
    slot: "low",
    size: "small",
    group: "Fitting",
    description: "Reactor optimization for additional powergrid headroom.",
    powergrid: 1,
    cpu: 18,
    capUse: 0,
    dps: 0,
    volley: 0,
    bonuses: {
      powergridPercent: 12,
    },
  },
  {
    id: "co-processor-i",
    name: "Co-Processor I",
    slot: "low",
    size: "small",
    group: "Fitting",
    description: "Expands available CPU for complex module stacks.",
    powergrid: 1,
    cpu: 12,
    capUse: 0,
    dps: 0,
    volley: 0,
    bonuses: {
      cpuPercent: 10,
    },
  },
  {
    id: "small-armor-plate-i",
    name: "Small Armor Plate I",
    slot: "low",
    size: "small",
    group: "Armor Tank",
    description: "Adds reinforced armor buffer.",
    powergrid: 5,
    cpu: 9,
    capUse: 0,
    dps: 0,
    volley: 0,
    bonuses: {
      armorHpFlat: 260,
    },
  },
  {
    id: "medium-armor-plate-i",
    name: "Medium Armor Plate I",
    slot: "low",
    size: "medium",
    group: "Armor Tank",
    description: "Cruiser class armor plating module.",
    powergrid: 72,
    cpu: 28,
    capUse: 0,
    dps: 0,
    volley: 0,
    bonuses: {
      armorHpFlat: 980,
    },
  },
  {
    id: "shield-power-relay-i",
    name: "Shield Power Relay I",
    slot: "low",
    size: "small",
    group: "Shield Tank",
    description: "Improves shield buffer and recharge at the cost of CPU.",
    powergrid: 1,
    cpu: 26,
    capUse: 0,
    dps: 0,
    volley: 0,
    bonuses: {
      shieldHpPercent: 10,
      capRechargePercent: 6,
    },
  },
  {
    id: "embark",
    name: "Embark",
    slot: "engine",
    size: "small",
    group: "Hydrogen Engines",
    description: "Shuttle hydrogen engine with low fitting load.",
    powergrid: 4,
    cpu: 2,
    capUse: -1,
    dps: 0,
    volley: 0,
    bonuses: {},
    engine: {
      warpFuelMultiplier: -0.6,
      onboardJumpDrive: false,
      fuelFamily: "hydrogen",
    },
  },
  {
    id: "sojourn",
    name: "Sojourn",
    slot: "engine",
    size: "small",
    group: "Hydrogen Engines",
    description: "Corvette-grade hydrogen engine with onboard jump drive.",
    powergrid: 5,
    cpu: 3,
    capUse: -1.2,
    dps: 0,
    volley: 0,
    bonuses: {},
    engine: {
      warpFuelMultiplier: -0.55,
      onboardJumpDrive: true,
      fuelFamily: "hydrogen",
    },
  },
  {
    id: "celerity-cd01",
    name: "Celerity CD01",
    slot: "engine",
    size: "small",
    group: "Crude Engines",
    description: "Destroyer-class crude engine with reliable jump support.",
    powergrid: 16,
    cpu: 10,
    capUse: -2.2,
    dps: 0,
    volley: 0,
    bonuses: {},
    engine: {
      warpFuelMultiplier: -0.425,
      onboardJumpDrive: true,
      fuelFamily: "crude",
    },
  },
  {
    id: "tempo-cd41",
    name: "Tempo CD41",
    slot: "engine",
    size: "small",
    group: "Crude Engines",
    description: "Improved destroyer crude engine tuned for warp efficiency.",
    powergrid: 18,
    cpu: 10,
    capUse: -2.8,
    dps: 0,
    volley: 0,
    bonuses: {},
    engine: {
      warpFuelMultiplier: -0.475,
      onboardJumpDrive: true,
      fuelFamily: "crude",
    },
  },
  {
    id: "velocity-cd81",
    name: "Velocity CD81",
    slot: "engine",
    size: "small",
    group: "Crude Engines",
    description: "High-efficiency destroyer crude engine for longer jumps.",
    powergrid: 20,
    cpu: 10,
    capUse: -3.4,
    dps: 0,
    volley: 0,
    bonuses: {},
    engine: {
      warpFuelMultiplier: -0.5,
      onboardJumpDrive: true,
      fuelFamily: "crude",
    },
  },
  {
    id: "celerity-cd02",
    name: "Celerity CD02",
    slot: "engine",
    size: "medium",
    group: "Crude Engines",
    description: "Battlecruiser crude engine balancing fit cost and range.",
    powergrid: 40,
    cpu: 35,
    capUse: -4.5,
    dps: 0,
    volley: 0,
    bonuses: {},
    engine: {
      warpFuelMultiplier: -0.425,
      onboardJumpDrive: true,
      fuelFamily: "crude",
    },
  },
  {
    id: "tempo-cd42",
    name: "Tempo CD42",
    slot: "engine",
    size: "medium",
    group: "Crude Engines",
    description: "Battlecruiser crude engine with stronger fuel economy.",
    powergrid: 45,
    cpu: 35,
    capUse: -6,
    dps: 0,
    volley: 0,
    bonuses: {},
    engine: {
      warpFuelMultiplier: -0.475,
      onboardJumpDrive: true,
      fuelFamily: "crude",
    },
  },
  {
    id: "velocity-cd82",
    name: "Velocity CD82",
    slot: "engine",
    size: "medium",
    group: "Crude Engines",
    description: "Battlecruiser crude engine optimized for maximum range.",
    powergrid: 50,
    cpu: 35,
    capUse: -8,
    dps: 0,
    volley: 0,
    bonuses: {},
    engine: {
      warpFuelMultiplier: -0.5,
      onboardJumpDrive: true,
      fuelFamily: "crude",
    },
  },
  {
    id: "celerity-cd03",
    name: "Celerity CD03",
    slot: "engine",
    size: "large",
    group: "Crude Engines",
    description: "Battleship crude engine for stable long-haul jumps.",
    powergrid: 160,
    cpu: 40,
    capUse: -11.5,
    dps: 0,
    volley: 0,
    bonuses: {},
    engine: {
      warpFuelMultiplier: -0.425,
      onboardJumpDrive: true,
      fuelFamily: "crude",
    },
  },
  {
    id: "tempo-cd43",
    name: "Tempo CD43",
    slot: "engine",
    size: "large",
    group: "Crude Engines",
    description: "Battleship crude engine tuned for reduced fuel burn.",
    powergrid: 180,
    cpu: 40,
    capUse: -14,
    dps: 0,
    volley: 0,
    bonuses: {},
    engine: {
      warpFuelMultiplier: -0.475,
      onboardJumpDrive: true,
      fuelFamily: "crude",
    },
  },
];

let SHIP_BY_ID = new Map(SHIPS.map((ship) => [ship.id, ship]));
let MODULE_BY_ID = new Map(MODULES.map((module) => [module.id, module]));

const NUMBER_FORMAT = new Intl.NumberFormat(undefined, { maximumFractionDigits: 1 });
const TIME_FORMAT = new Intl.DateTimeFormat(undefined, {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

const state = {
  shipId: SHIPS[0].id,
  fitName: "",
  slots: createEmptySlots(SHIPS[0]),
  slotActivation: createEmptySlotActivation(SHIPS[0]),
  catalogSource: "bundled-fallback",
  savedFits: [],
  selectedSavedFitId: "",
  auth: {
    loading: true,
    authenticated: false,
    user: null,
    discordConfigured: false,
  },
  moduleFilter: "all",
  moduleSearch: "",
  fuelId: FUELS[0]?.id || "",
  fuelUnits: 0,
  lastChangedAt: null,
  message: {
    text: "",
    tone: "",
    expiresAt: 0,
  },
};

let workspaceLayoutRaf = 0;
let exportMode = "fit";

const elements = {
  fittingRacks: document.getElementById("fitting-racks"),
  sideColumn: document.getElementById("side-column"),
  fitStats: document.getElementById("fit-stats"),
  moduleLibrary: document.getElementById("module-library"),
  shipSelect: document.getElementById("ship-select"),
  shipDescription: document.getElementById("ship-description"),
  fitNameInput: document.getElementById("fit-name"),
  newFitButton: document.getElementById("new-fit"),
  saveFitButton: document.getElementById("save-fit"),
  exportFitButton: document.getElementById("export-fit"),
  importFitButton: document.getElementById("import-fit"),
  savedFitSelect: document.getElementById("saved-fit-select"),
  loadFitButton: document.getElementById("load-fit"),
  deleteFitButton: document.getElementById("delete-fit"),
  clearAllSlotsButton: document.getElementById("clear-all-slots"),
  fitMessage: document.getElementById("fit-message"),
  authCopy: document.getElementById("auth-copy"),
  authLoginButton: document.getElementById("auth-login"),
  authLogoutButton: document.getElementById("auth-logout"),
  topbarAvatar: document.getElementById("topbar-avatar"),
  rackGrid: document.getElementById("rack-grid"),
  moduleFilterGroup: document.getElementById("module-filter-group"),
  moduleSearchInput: document.getElementById("module-search"),
  moduleList: document.getElementById("module-list"),
  fitStatusChip: document.getElementById("fit-status-chip"),
  metricHull: document.getElementById("metric-hull"),
  metricSlots: document.getElementById("metric-slots"),
  metricCondition: document.getElementById("metric-condition"),
  snapshotHull: document.getElementById("snapshot-hull"),
  snapshotSlots: document.getElementById("snapshot-slots"),
  snapshotFill: document.getElementById("snapshot-fill"),
  snapshotLoad: document.getElementById("snapshot-load"),
  snapshotUpdated: document.getElementById("snapshot-updated"),
  fitVisualizer: document.getElementById("fit-visualizer"),
  fitVisualStage: document.getElementById("fit-visual-stage"),
  fitShipCore: document.getElementById("fit-ship-core"),
  fitShipImage: document.getElementById("fit-ship-image"),
  fitShipFallback: document.getElementById("fit-ship-fallback"),
  fitHighSlots: document.getElementById("fit-high-slots"),
  fitMidSlots: document.getElementById("fit-mid-slots"),
  fitLowSlots: document.getElementById("fit-low-slots"),
  fitEngineSlots: document.getElementById("fit-engine-slots"),
  fuelSelect: document.getElementById("fuel-select"),
  fuelUnitsInput: document.getElementById("fuel-units"),
  fuelIcon: document.getElementById("fuel-icon"),
  fuelQuality: document.getElementById("fuel-quality"),
  fuelFamily: document.getElementById("fuel-family"),
  fuelCapacity: document.getElementById("fuel-capacity"),
  jumpEngine: document.getElementById("jump-engine"),
  jumpRange: document.getElementById("jump-range"),
  pgUsage: document.getElementById("pg-usage"),
  cpuUsage: document.getElementById("cpu-usage"),
  capUsage: document.getElementById("cap-usage"),
  pgBar: document.getElementById("pg-bar"),
  cpuBar: document.getElementById("cpu-bar"),
  capBar: document.getElementById("cap-bar"),
  statDps: document.getElementById("stat-dps"),
  statVolley: document.getElementById("stat-volley"),
  statEhp: document.getElementById("stat-ehp"),
  statSpeed: document.getElementById("stat-speed"),
  statCapDelta: document.getElementById("stat-cap-delta"),
  statCapPeak: document.getElementById("stat-cap-peak"),
  resistanceTableBody: document.getElementById("resistance-table-body"),
  fitWarnings: document.getElementById("fit-warnings"),
  importModal: document.getElementById("import-modal"),
  importInput: document.getElementById("import-input"),
  importCloseButton: document.getElementById("import-close"),
  importCancelButton: document.getElementById("import-cancel"),
  importApplyButton: document.getElementById("import-apply"),
  exportModal: document.getElementById("export-modal"),
  exportOutput: document.getElementById("export-output"),
  exportHint: document.getElementById("export-hint"),
  exportModeGroup: document.getElementById("export-mode-group"),
  exportCloseButton: document.getElementById("export-close"),
  exportCancelButton: document.getElementById("export-cancel"),
  exportCopyButton: document.getElementById("export-copy"),
};

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function toNumber(value, fallback = 0) {
  const next = Number(value);
  return Number.isFinite(next) ? next : fallback;
}

function deepClone(value) {
  return JSON.parse(JSON.stringify(value));
}

function normalizeLookupKey(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "");
}

async function fetchJsonApi(url, options = {}) {
  const response = await fetch(url, {
    credentials: "same-origin",
    ...options,
    headers: {
      ...(options.headers || {}),
    },
  });

  let payload = null;
  const contentType = String(response.headers.get("content-type") || "");
  if (contentType.includes("application/json")) {
    payload = await response.json();
  }

  if (!response.ok) {
    const message = payload?.message || `Request failed (${response.status})`;
    throw new Error(message);
  }

  return payload;
}

async function refreshAuthState() {
  try {
    const payload = await fetchJsonApi("/auth/session");
    state.auth.authenticated = Boolean(payload?.authenticated);
    state.auth.user = payload?.user || null;
    state.auth.discordConfigured = Boolean(payload?.discordConfigured);
  } catch {
    state.auth.authenticated = false;
    state.auth.user = null;
    state.auth.discordConfigured = false;
  } finally {
    state.auth.loading = false;
  }
}

async function refreshSavedFitsFromServer() {
  if (!state.auth.authenticated) {
    state.savedFits = [];
    state.selectedSavedFitId = "";
    return;
  }

  try {
    const payload = await fetchJsonApi("/api/fits");
    const serverFits = Array.isArray(payload?.fits) ? payload.fits : [];
    state.savedFits = serverFits
      .map((entry) => {
        const ship = shipById(entry?.shipId);
        const normalizedSlots = normalizeSlotsForShip(entry?.slots, ship);
        const normalizedSlotActivation = normalizeSlotActivationForShip(entry?.slots, normalizedSlots, ship);
        const normalizedFuelId = normalizeLookupKey(entry?.fuel?.id || entry?.fuelId || state.fuelId);
        const activeFuel = fuelById(normalizedFuelId);

        return {
          id: typeof entry?.id === "string" ? entry.id : `fit-${Date.now()}-${Math.random().toString(16).slice(2)}`,
          name: typeof entry?.name === "string" && entry.name.trim() ? entry.name.trim() : `${ship.name} Fit`,
          shipId: ship.id,
          slots: {
            ...normalizedSlots,
            activation: normalizedSlotActivation,
          },
          fuelId: activeFuel?.id || FUELS[0]?.id || "",
          fuelUnits: Math.max(0, Math.round(toNumber(entry?.fuel?.units ?? entry?.fuelUnits, 0))),
          savedAt: typeof entry?.savedAt === "string" ? entry.savedAt : new Date().toISOString(),
        };
      })
      .slice(0, MAX_SAVED_FITS);
  } catch (error) {
    console.error("Unable to load saved fits:", error);
    state.savedFits = [];
    state.selectedSavedFitId = "";
    throw error;
  }
}

function normalizeFuelRecord(rawFuel) {
  const sourceType = rawFuel?.type && typeof rawFuel.type === "object" ? rawFuel.type : null;
  const sourceName = sourceType?.name || rawFuel?.name || "";
  const id = normalizeLookupKey(rawFuel?.id || sourceType?.id || sourceName);
  if (!id) {
    return null;
  }

  const rawFamily = String(rawFuel?.family || sourceType?.groupName || "").toLowerCase();
  let family = rawFamily;
  if (rawFamily.includes("hydrogen")) {
    family = "hydrogen";
  } else if (rawFamily.includes("crude")) {
    family = "crude";
  }

  const icon = String(rawFuel?.icon || sourceType?.iconUrl || "").trim();
  const quality = Math.max(0, toNumber(rawFuel?.quality ?? rawFuel?.efficiency, 0));

  return {
    id,
    name: String(sourceName || "Unknown Fuel"),
    quality,
    family,
    icon,
  };
}

async function loadVisualCatalogs() {
  try {
    const moduleIconResponse = await fetch(LOCAL_MODULE_ICON_MAP_URL);
    if (moduleIconResponse.ok) {
      const moduleIconMap = await moduleIconResponse.json();
      const nextModuleIconByName = {};
      Object.entries(moduleIconMap || {}).forEach(([name, url]) => {
        const key = normalizeLookupKey(name);
        if (key && typeof url === "string" && url.trim()) {
          nextModuleIconByName[key] = url.trim();
        }
      });
      MODULE_ICON_BY_NAME = nextModuleIconByName;
    }

    const fuelCatalogResponse = await fetch(WORLD_FUELS_API_URL);
    if (fuelCatalogResponse.ok) {
      const payload = await fuelCatalogResponse.json();
      const sourceFuels = Array.isArray(payload?.data)
        ? payload.data
        : Array.isArray(payload)
          ? payload
          : [];
      const nextFuels = sourceFuels.map(normalizeFuelRecord).filter(Boolean);
      if (nextFuels.length > 0) {
        FUELS = nextFuels;
      }
    }
  } catch (error) {
    console.warn("Visual catalog load failed. Using bundled fuel/icon defaults.", error);
  }
}

function rebuildCatalogIndexes() {
  SHIP_BY_ID = new Map(SHIPS.map((ship) => [ship.id, ship]));
  MODULE_BY_ID = new Map(MODULES.map((module) => [module.id, module]));
}

function clampSlots(rawSlots = {}) {
  return {
    high: Math.max(0, Math.round(toNumber(rawSlots.high, 0))),
    mid: Math.max(0, Math.round(toNumber(rawSlots.mid, 0))),
    low: Math.max(0, Math.round(toNumber(rawSlots.low, 0))),
    engine: Math.max(
      0,
      Math.round(toNumber(rawSlots.engine, toNumber(rawSlots.rig, 0))),
    ),
  };
}

function normalizeShipRecord(rawShip) {
  const normalizedSlots = clampSlots(rawShip?.slots);
  const fallbackSlots = {
    high: normalizedSlots.high || 1,
    mid: normalizedSlots.mid || 1,
    low: normalizedSlots.low || 1,
    engine: normalizedSlots.engine || 1,
  };

  return {
    id: String(rawShip?.id || ""),
    name: String(rawShip?.name || "Unknown Hull"),
    description: String(rawShip?.description || "").trim(),
    className: String(rawShip?.className || "Ship"),
    moduleSize: ["small", "medium", "large"].includes(rawShip?.moduleSize) ? rawShip.moduleSize : "small",
    slots: fallbackSlots,
    resources: {
      powergrid: Math.max(1, toNumber(rawShip?.resources?.powergrid, 1)),
      cpu: Math.max(1, toNumber(rawShip?.resources?.cpu, 1)),
      capacitor: Math.max(1, toNumber(rawShip?.resources?.capacitor, 1)),
      capRecharge: Math.max(20, toNumber(rawShip?.resources?.capRecharge, 180)),
      fuelCapacity: Math.max(0, toNumber(rawShip?.resources?.fuelCapacity, 0)),
    },
    hp: {
      shield: Math.max(1, toNumber(rawShip?.hp?.shield, 100)),
      armor: Math.max(1, toNumber(rawShip?.hp?.armor, 100)),
      hull: Math.max(1, toNumber(rawShip?.hp?.hull, 100)),
    },
    resists: {
      shield: {
        em: clamp(toNumber(rawShip?.resists?.shield?.em, 0), 0, 95),
        therm: clamp(toNumber(rawShip?.resists?.shield?.therm, 0), 0, 95),
        kin: clamp(toNumber(rawShip?.resists?.shield?.kin, 0), 0, 95),
        exp: clamp(toNumber(rawShip?.resists?.shield?.exp, 0), 0, 95),
      },
      armor: {
        em: clamp(toNumber(rawShip?.resists?.armor?.em, 0), 0, 95),
        therm: clamp(toNumber(rawShip?.resists?.armor?.therm, 0), 0, 95),
        kin: clamp(toNumber(rawShip?.resists?.armor?.kin, 0), 0, 95),
        exp: clamp(toNumber(rawShip?.resists?.armor?.exp, 0), 0, 95),
      },
      hull: {
        em: clamp(toNumber(rawShip?.resists?.hull?.em, 0), 0, 95),
        therm: clamp(toNumber(rawShip?.resists?.hull?.therm, 0), 0, 95),
        kin: clamp(toNumber(rawShip?.resists?.hull?.kin, 0), 0, 95),
        exp: clamp(toNumber(rawShip?.resists?.hull?.exp, 0), 0, 95),
      },
    },
    mobility: {
      speed: Math.max(1, toNumber(rawShip?.mobility?.speed, 100)),
      align: Math.max(1, toNumber(rawShip?.mobility?.align, 8)),
    },
    offense: {
      baseDps: Math.max(0, toNumber(rawShip?.offense?.baseDps, 0)),
      baseVolley: Math.max(0, toNumber(rawShip?.offense?.baseVolley, 0)),
    },
    image: String(rawShip?.image || rawShip?.iconUrl || "").trim(),
    meta: {
      typeId: rawShip?.meta?.typeId ?? rawShip?.typeID ?? rawShip?.id ?? null,
      iconId: rawShip?.meta?.iconId ?? rawShip?.iconID ?? null,
    },
  };
}

function shipDescriptionText(ship) {
  const rawDescription = String(ship?.description || "").trim();
  if (rawDescription) {
    return rawDescription;
  }

  if (!ship) {
    return "No hull details available.";
  }

  const slotSummary = `Slots ${slotMatrixText(ship)}`;
  const fuelSummary = ship?.resources?.fuelCapacity > 0
    ? `Fuel bay ${NUMBER_FORMAT.format(ship.resources.fuelCapacity)}`
    : "Fuel bay size unavailable";
  return `${ship.className} hull optimized for ${ship.moduleSize} fittings. ${slotSummary}. ${fuelSummary}.`;
}

function normalizeModuleRecord(rawModule) {
  const normalizedSlot = rawModule?.slot === "rig" ? "engine" : rawModule?.slot;

  return {
    id: String(rawModule?.id || ""),
    name: String(rawModule?.name || "Unknown Module"),
    slot: SLOT_ORDER.includes(normalizedSlot) ? normalizedSlot : "mid",
    size: ["small", "medium", "large"].includes(rawModule?.size) ? rawModule.size : "small",
    group: String(rawModule?.group || "Utility"),
    description: String(rawModule?.description || ""),
    powergrid: Math.max(0, toNumber(rawModule?.powergrid, 0)),
    cpu: Math.max(0, toNumber(rawModule?.cpu, 0)),
    capUse: toNumber(rawModule?.capUse, 0),
    dps: Math.max(0, toNumber(rawModule?.dps, 0)),
    volley: Math.max(0, toNumber(rawModule?.volley, 0)),
    bonuses: rawModule?.bonuses && typeof rawModule.bonuses === "object" ? rawModule.bonuses : {},
    icon: String(rawModule?.icon || rawModule?.iconUrl || "").trim(),
    engine:
      rawModule?.engine && typeof rawModule.engine === "object"
        ? {
            warpFuelMultiplier: toNumber(rawModule.engine.warpFuelMultiplier, 0),
            onboardJumpDrive: Boolean(rawModule.engine.onboardJumpDrive),
            fuelFamily: String(rawModule.engine.fuelFamily || "").toLowerCase(),
          }
        : null,
    meta: {
      typeId: rawModule?.meta?.typeId ?? rawModule?.typeID ?? rawModule?.id ?? null,
      iconId: rawModule?.meta?.iconId ?? rawModule?.iconID ?? null,
    },
  };
}

async function loadCatalogFromApi() {
  try {
    const response = await fetch("/api/catalog");
    if (!response.ok) {
      throw new Error(`catalog request failed (${response.status})`);
    }

    const payload = await response.json();
    if (!Array.isArray(payload?.ships) || !Array.isArray(payload?.modules)) {
      throw new Error("catalog payload missing ships/modules arrays");
    }

    const liveShips = payload.ships.map(normalizeShipRecord).filter((ship) => ship.id);
    const liveModules = payload.modules.map(normalizeModuleRecord).filter((module) => module.id);

    if (liveShips.length === 0 || liveModules.length === 0) {
      throw new Error("catalog payload did not include usable data");
    }

    SHIPS = liveShips;
    MODULES = liveModules;
    rebuildCatalogIndexes();

    return {
      ok: true,
      source: String(payload.source || "live-catalog"),
      ships: liveShips.length,
      modules: liveModules.length,
      cache: response.headers.get("X-Cache") || "MISS",
    };
  } catch (error) {
    console.warn("Live catalog load failed. Using bundled fallback catalog.", error);
    rebuildCatalogIndexes();
    return {
      ok: false,
      source: "bundled-fallback",
      ships: SHIPS.length,
      modules: MODULES.length,
    };
  }
}

function shipById(shipId) {
  return SHIP_BY_ID.get(shipId) || SHIPS[0] || null;
}

function moduleById(moduleId) {
  return MODULE_BY_ID.get(moduleId) || null;
}

function fuelById(fuelId) {
  return FUELS.find((fuel) => fuel.id === fuelId) || FUELS[0] || null;
}

function fuelQualityDecimal(fuel) {
  const raw = Math.max(0, toNumber(fuel?.quality, 0));
  if (raw <= 1) {
    return raw;
  }
  return raw / 100;
}

function shipMassKg(ship) {
  const byName = EF_SHIP_MASS_BY_NAME[normalizeLookupKey(ship?.name)];
  if (Number.isFinite(byName) && byName > 0) {
    return byName;
  }
  return EF_DEFAULT_SHIP_MASS_BY_SIZE[ship?.moduleSize] || EF_DEFAULT_SHIP_MASS_BY_SIZE.small;
}

function fuelFamilyLabel(family) {
  if (family === "crude") {
    return "Crude";
  }
  if (family === "hydrogen") {
    return "Hydrogen";
  }
  return "Universal";
}

function inferEngineFuelFamily(module) {
  const explicitFamily = String(module?.engine?.fuelFamily || "").toLowerCase();
  if (explicitFamily) {
    return explicitFamily;
  }

  const blob = `${module?.group || ""} ${module?.name || ""}`.toLowerCase();
  if (/crude|\bcd\d/.test(blob)) {
    return "crude";
  }
  if (/hydrogen|embark|sojourn/.test(blob)) {
    return "hydrogen";
  }
  return "";
}

function isFuelCompatibleWithEngine(fuel, engineModule) {
  if (!fuel || !engineModule) {
    return false;
  }

  const engineFamily = inferEngineFuelFamily(engineModule);
  if (!engineFamily || !fuel.family) {
    return true;
  }
  return engineFamily === fuel.family;
}

function shipJumpRangeScale(ship) {
  if (ship?.moduleSize === "large") {
    return 0.68;
  }
  if (ship?.moduleSize === "medium") {
    return 0.84;
  }
  return 1;
}

function moduleIconUrl(module) {
  const iconUrl = String(module?.icon || "").trim();
  if (/^https?:\/\//i.test(iconUrl) || iconUrl.startsWith("/")) {
    return iconUrl;
  }

  const iconId = module?.meta?.iconId;
  const normalizedIconId = String(iconId || "");
  if (/^\d+$/.test(normalizedIconId) && LOCAL_MODULE_ICON_KEYS.has(normalizedIconId)) {
    return `${LOCAL_MODULE_ICON_BASE_URL}/icon-${normalizedIconId}.png`;
  }

  const key = normalizeLookupKey(module?.name);
  const candidate = MODULE_ICON_BY_NAME[key];
  if (typeof candidate === "string" && candidate.trim()) {
    return candidate.trim();
  }

  const typeId = module?.meta?.typeId ?? module?.id;
  if (/^\d+$/.test(String(typeId || ""))) {
    const artifactUrl = `https://artifacts.evefrontier.com/types/${typeId}.png`;
    return artifactUrl;
  }

  return "";
}

function primaryEngineModule() {
  const equippedEngines = Array.isArray(state.slots.engine) ? state.slots.engine : [];
  for (const moduleId of equippedEngines) {
    if (!moduleId) {
      continue;
    }
    const module = moduleById(moduleId);
    if (module && module.slot === "engine") {
      return module;
    }
  }
  return null;
}

function compatibleFuelsForShip(ship, engineModule = null) {
  if (!Array.isArray(FUELS) || FUELS.length === 0) {
    return [];
  }

  if (engineModule) {
    return FUELS.filter((fuel) => isFuelCompatibleWithEngine(fuel, engineModule));
  }

  const compatibleEngineFuelFamilies = new Set(
    MODULES
      .filter((module) => module.slot === "engine" && isModuleCompatibleWithShip(ship, module))
      .map((module) => inferEngineFuelFamily(module))
      .filter(Boolean),
  );

  if (compatibleEngineFuelFamilies.size === 0) {
    return FUELS.slice();
  }

  return FUELS.filter((fuel) => {
    const family = String(fuel?.family || "").toLowerCase();
    return !family || compatibleEngineFuelFamilies.has(family);
  });
}

function createEmptySlots(ship) {
  return {
    high: Array.from({ length: ship.slots.high }, () => null),
    mid: Array.from({ length: ship.slots.mid }, () => null),
    low: Array.from({ length: ship.slots.low }, () => null),
    engine: Array.from({ length: ship.slots.engine }, () => null),
  };
}

function createEmptySlotActivation(ship) {
  return {
    high: Array.from({ length: ship.slots.high }, () => false),
    mid: Array.from({ length: ship.slots.mid }, () => false),
    low: Array.from({ length: ship.slots.low }, () => false),
    engine: Array.from({ length: ship.slots.engine }, () => false),
  };
}

function isPassiveModule(module) {
  if (!module) {
    return true;
  }
  if (module.slot === "low") {
    return true;
  }
  if (module.slot === "engine") {
    return false;
  }

  const capUse = Math.abs(toNumber(module.capUse, 0));
  const dps = Math.abs(toNumber(module.dps, 0));
  const volley = Math.abs(toNumber(module.volley, 0));
  return capUse === 0 && dps === 0 && volley === 0;
}

function isToggleableModule(module) {
  return Boolean(module) && !isPassiveModule(module);
}

function defaultActivationForModule(module) {
  return isToggleableModule(module);
}

function normalizeSlotsForShip(rawSlots, ship) {
  const next = {};

  SLOT_ORDER.forEach((slotType) => {
    const slotCount = ship.slots[slotType];
    const source =
      slotType === "engine"
        ? Array.isArray(rawSlots?.engine)
          ? rawSlots.engine
          : Array.isArray(rawSlots?.rig)
            ? rawSlots.rig
            : []
        : Array.isArray(rawSlots?.[slotType])
          ? rawSlots[slotType]
          : [];

    next[slotType] = Array.from({ length: slotCount }, (_, index) => {
      const candidate = source[index];
      if (!candidate || typeof candidate !== "string") {
        return null;
      }
      const module = moduleById(candidate);
      if (!module || module.slot !== slotType) {
        return null;
      }
      return module.id;
    });
  });

  return next;
}

function normalizeSlotActivationForShip(rawSlots, normalizedSlots, ship) {
  const next = createEmptySlotActivation(ship);
  const rawActivation = rawSlots?.activation && typeof rawSlots.activation === "object" ? rawSlots.activation : {};

  SLOT_ORDER.forEach((slotType) => {
    const source = Array.isArray(rawActivation?.[slotType]) ? rawActivation[slotType] : [];
    next[slotType] = normalizedSlots[slotType].map((moduleId, index) => {
      if (!moduleId) {
        return false;
      }

      const module = moduleById(moduleId);
      if (!isToggleableModule(module)) {
        return false;
      }

      const rawFlag = source[index];
      return typeof rawFlag === "boolean" ? rawFlag : defaultActivationForModule(module);
    });
  });

  return next;
}

function moduleEnabledInSlot(slotType, index, module = null) {
  const resolvedModule = module || moduleById(state.slots?.[slotType]?.[index]);
  if (!resolvedModule) {
    return false;
  }
  if (!isToggleableModule(resolvedModule)) {
    return true;
  }
  return Boolean(state.slotActivation?.[slotType]?.[index]);
}

function serializeSlotsWithActivation(ship, rawSlots, rawActivation) {
  const slots = normalizeSlotsForShip(rawSlots, ship);
  const serialized = {
    ...deepClone(slots),
    activation: {},
  };

  SLOT_ORDER.forEach((slotType) => {
    serialized.activation[slotType] = slots[slotType].map((moduleId, index) => {
      if (!moduleId) {
        return false;
      }
      const module = moduleById(moduleId);
      if (!isToggleableModule(module)) {
        return false;
      }
      return Boolean(rawActivation?.[slotType]?.[index]);
    });
  });

  return serialized;
}

function moduleSizeRank(moduleSize) {
  return MODULE_SIZE_RANK[moduleSize] || 1;
}

function isModuleCompatibleWithShip(ship, module) {
  const shipRank = moduleSizeRank(ship.moduleSize);
  const moduleRank = moduleSizeRank(module.size);
  return moduleRank <= shipRank;
}

function getModulesForSlot(ship, slotType) {
  return MODULES
    .filter((module) => module.slot === slotType && isModuleCompatibleWithShip(ship, module))
    .sort((a, b) => {
      if (a.group !== b.group) {
        return a.group.localeCompare(b.group);
      }
      return a.name.localeCompare(b.name);
    });
}

function firstOpenSlotIndex(slotType) {
  return state.slots[slotType].findIndex((moduleId) => !moduleId);
}

function equippedModules() {
  const entries = [];

  SLOT_ORDER.forEach((slotType) => {
    state.slots[slotType].forEach((moduleId, index) => {
      if (!moduleId) {
        return;
      }
      const module = moduleById(moduleId);
      if (!module) {
        return;
      }
      entries.push({
        slotType,
        index,
        module,
        enabled: moduleEnabledInSlot(slotType, index, module),
      });
    });
  });

  return entries;
}

function applyResistBonus(profile, bonusAll = 0, bonusByType = null) {
  const next = {
    em: profile.em,
    therm: profile.therm,
    kin: profile.kin,
    exp: profile.exp,
  };

  ["em", "therm", "kin", "exp"].forEach((type) => {
    const specific = toNumber(bonusByType?.[type], 0);
    const boosted = toNumber(next[type], 0) + toNumber(bonusAll, 0) + specific;
    next[type] = clamp(boosted, 0, 90);
  });

  return next;
}

function averageResist(profile) {
  return (profile.em + profile.therm + profile.kin + profile.exp) / 4;
}

function computeEhp(layerHp, resistProfile) {
  const average = averageResist(resistProfile) / 100;
  const damageMultiplier = Math.max(0.1, 1 - average);
  return layerHp / damageMultiplier;
}

function calculateFitSnapshot() {
  const ship = shipById(state.shipId);
  const equipped = equippedModules();
  const engineModule = equipped.find((entry) => entry.slotType === "engine" && entry.enabled)?.module || null;
  const compatibleFuels = compatibleFuelsForShip(ship, engineModule);
  const selectedFuel = compatibleFuels.find((fuel) => fuel.id === state.fuelId) || compatibleFuels[0] || null;
  const fuelUnits = Math.max(0, Math.round(toNumber(state.fuelUnits, 0)));
  const fuelCapacity = Math.max(0, toNumber(ship.resources.fuelCapacity, 0));

  const baseShield = toNumber(ship.hp.shield, 0);
  const baseArmor = toNumber(ship.hp.armor, 0);
  const baseHull = toNumber(ship.hp.hull, 0);

  let powergridUsed = 0;
  let cpuUsed = 0;
  let capacitorUse = 0;
  let dpsFlat = toNumber(ship.offense.baseDps, 0);
  let volleyFlat = toNumber(ship.offense.baseVolley, 0);

  let shieldHp = baseShield;
  let armorHp = baseArmor;
  let hullHp = baseHull;
  let capacitor = toNumber(ship.resources.capacitor, 0);

  let powergridPercent = 0;
  let cpuPercent = 0;
  let dpsPercent = 0;
  let speedPercent = 0;
  let capRechargePercent = 0;
  let shieldHpPercent = 0;
  let armorHpPercent = 0;
  let hullHpPercent = 0;

  let shieldResists = deepClone(ship.resists.shield);
  let armorResists = deepClone(ship.resists.armor);
  let hullResists = deepClone(ship.resists.hull);

  const incompatibilities = [];

  equipped.forEach((entry) => {
    const module = entry.module;
    const compatible = isModuleCompatibleWithShip(ship, module);
    if (!compatible) {
      incompatibilities.push(module.name);
    }

    // Fitted modules always consume fitting resources, even when toggled offline.
    powergridUsed += toNumber(module.powergrid, 0);
    cpuUsed += toNumber(module.cpu, 0);

    if (!entry.enabled) {
      return;
    }

    capacitorUse += toNumber(module.capUse, 0);
    dpsFlat += toNumber(module.dps, 0);
    volleyFlat += toNumber(module.volley, 0);

    const bonus = module.bonuses || {};

    shieldHp += toNumber(bonus.shieldHpFlat, 0);
    armorHp += toNumber(bonus.armorHpFlat, 0);
    hullHp += toNumber(bonus.hullHpFlat, 0);
    capacitor += toNumber(bonus.capacitorFlat, 0);

    powergridPercent += toNumber(bonus.powergridPercent, 0);
    cpuPercent += toNumber(bonus.cpuPercent, 0);
    dpsPercent += toNumber(bonus.dpsPercent, 0);
    speedPercent += toNumber(bonus.speedPercent, 0);
    capRechargePercent += toNumber(bonus.capRechargePercent, 0);
    shieldHpPercent += toNumber(bonus.shieldHpPercent, 0);
    armorHpPercent += toNumber(bonus.armorHpPercent, 0);
    hullHpPercent += toNumber(bonus.hullHpPercent, 0);

    shieldResists = applyResistBonus(shieldResists, bonus.shieldResistAll, bonus.shieldResist);
    armorResists = applyResistBonus(armorResists, bonus.armorResistAll, bonus.armorResist);
    hullResists = applyResistBonus(hullResists, bonus.hullResistAll, bonus.hullResist);
  });

  shieldHp *= 1 + shieldHpPercent / 100;
  armorHp *= 1 + armorHpPercent / 100;
  hullHp *= 1 + hullHpPercent / 100;

  const powergridCap = toNumber(ship.resources.powergrid, 0) * (1 + powergridPercent / 100);
  const cpuCap = toNumber(ship.resources.cpu, 0) * (1 + cpuPercent / 100);

  const capRechargeBase = toNumber(ship.resources.capRecharge, 1);
  const capRecharge = Math.max(40, capRechargeBase * (1 - capRechargePercent / 100));
  const capPeak = (capacitor / capRecharge) * 2.5;
  const capDelta = capPeak - capacitorUse;

  const dps = Math.max(0, dpsFlat * (1 + dpsPercent / 100));
  const volley = Math.max(0, volleyFlat * (1 + dpsPercent / 100));
  const speed = Math.max(0, toNumber(ship.mobility.speed, 0) * (1 + speedPercent / 100));

  const ehpShield = computeEhp(shieldHp, shieldResists);
  const ehpArmor = computeEhp(armorHp, armorResists);
  const ehpHull = computeEhp(hullHp, hullResists);
  const ehpTotal = ehpShield + ehpArmor + ehpHull;

  const slotCapacity = SLOT_ORDER.reduce((total, slotType) => total + ship.slots[slotType], 0);
  const filledSlots = equipped.length;
  const warpFuelMultiplier = toNumber(engineModule?.engine?.warpFuelMultiplier, 0);
  const engineSupportsJump = Boolean(engineModule?.engine?.onboardJumpDrive);
  const fuelCompatible = selectedFuel && engineModule ? isFuelCompatibleWithEngine(selectedFuel, engineModule) : false;
  const selectedFuelQuality = fuelQualityDecimal(selectedFuel);
  const currentShipMass = shipMassKg(ship);
  const efMapTripDistanceLy =
    currentShipMass > 0 && selectedFuelQuality > 0
      ? (fuelUnits * selectedFuelQuality) / (EF_FUEL_DISTANCE_CONSTANT * currentShipMass)
      : 0;
  const jumpRangeLy =
    engineModule && engineSupportsJump && selectedFuel && fuelUnits > 0 && fuelCompatible
      ? efMapTripDistanceLy
      : 0;

  const warnings = [];

  if (incompatibilities.length > 0) {
    warnings.push({
      tone: "danger",
      text: `Incompatible modules for hull size: ${incompatibilities.join(", ")}`,
    });
  }

  if (powergridUsed > powergridCap + 0.01) {
    warnings.push({
      tone: "danger",
      text: "Powergrid budget exceeded.",
    });
  }

  if (cpuUsed > cpuCap + 0.01) {
    warnings.push({
      tone: "danger",
      text: "CPU budget exceeded.",
    });
  }

  if (capDelta < 0) {
    warnings.push({
      tone: capDelta < -8 ? "danger" : "warn",
      text: "Capacitor unstable under sustained activation.",
    });
  }

  if (filledSlots === 0) {
    warnings.push({
      tone: "warn",
      text: "No modules fitted yet.",
    });
  }

  if (filledSlots < Math.floor(slotCapacity * 0.4)) {
    warnings.push({
      tone: "warn",
      text: "Low slot utilization. Fit may be incomplete.",
    });
  }

  if (!engineModule) {
    warnings.push({
      tone: "warn",
      text: "No engine fitted. Jump performance unavailable.",
    });
  } else if (!engineSupportsJump) {
    warnings.push({
      tone: "warn",
      text: "Fitted engine does not provide onboard jump drive.",
    });
  }

  if (fuelUnits <= 0) {
    warnings.push({
      tone: "warn",
      text: "No fuel loaded for jump planning.",
    });
  }

  if (fuelCapacity > 0 && fuelUnits > fuelCapacity) {
    warnings.push({
      tone: "danger",
      text: "Fuel load exceeds hull fuel capacity.",
    });
  }

  if (engineModule && selectedFuel && !fuelCompatible) {
    warnings.push({
      tone: "warn",
      text: "Loaded fuel is incompatible with fitted engine family.",
    });
  }

  if (compatibleFuels.length === 0) {
    warnings.push({
      tone: "warn",
      text: "No compatible fuel available for current hull/engine setup.",
    });
  }

  const dangerCount = warnings.filter((warning) => warning.tone === "danger").length;
  const warnCount = warnings.filter((warning) => warning.tone === "warn").length;

  let fitCondition = "Nominal";
  let fitConditionTone = "ok";

  if (dangerCount > 0) {
    fitCondition = "Overfit";
    fitConditionTone = "danger";
  } else if (warnCount > 0) {
    fitCondition = "Unstable";
    fitConditionTone = "warn";
  }

  const loadPg = powergridCap > 0 ? (powergridUsed / powergridCap) * 100 : 0;
  const loadCpu = cpuCap > 0 ? (cpuUsed / cpuCap) * 100 : 0;
  const loadCap = capPeak > 0 ? (capacitorUse / capPeak) * 100 : capacitorUse > 0 ? 999 : 0;

  return {
    ship,
    powergridUsed,
    powergridCap,
    cpuUsed,
    cpuCap,
    capacitorUse,
    capacitor,
    capRecharge,
    capPeak,
    capDelta,
    dps,
    volley,
    speed,
    shieldHp,
    armorHp,
    hullHp,
    shieldResists,
    armorResists,
    hullResists,
    ehpShield,
    ehpArmor,
    ehpHull,
    ehpTotal,
    warnings,
    fitCondition,
    fitConditionTone,
    loadPg,
    loadCpu,
    loadCap,
    filledSlots,
    slotCapacity,
    fuel: selectedFuel,
    compatibleFuels,
    fuelUnits,
    fuelCapacity,
    engineModule,
    engineSupportsJump,
    warpFuelMultiplier,
    fuelCompatible,
    jumpRangeLy,
  };
}

function moduleUsageText(module) {
  const capUse = toNumber(module.capUse, 0);
  const capText = capUse >= 0 ? `CAP ${NUMBER_FORMAT.format(capUse)}/s` : `CAP +${NUMBER_FORMAT.format(Math.abs(capUse))}/s`;
  if (module.slot === "engine") {
    const warpFuelMultiplier = toNumber(module?.engine?.warpFuelMultiplier, 0);
    return `PG ${NUMBER_FORMAT.format(module.powergrid)} | CPU ${NUMBER_FORMAT.format(module.cpu)} | WFM ${NUMBER_FORMAT.format(
      warpFuelMultiplier,
    )}`;
  }
  return `PG ${NUMBER_FORMAT.format(module.powergrid)} | CPU ${NUMBER_FORMAT.format(module.cpu)} | ${capText}`;
}

function renderShipSelect() {
  elements.shipSelect.innerHTML = SHIPS.map((ship) => {
    return `<option value="${escapeHtml(ship.id)}">${escapeHtml(ship.name)} (${escapeHtml(ship.className)})</option>`;
  }).join("");
  elements.shipSelect.value = state.shipId;
}

function renderShipDescription(snapshot) {
  if (!elements.shipDescription) {
    return;
  }

  const ship = snapshot?.ship || shipById(state.shipId);
  elements.shipDescription.textContent = shipDescriptionText(ship);
}

function renderFuelControls(snapshot) {
  if (!elements.fuelSelect || !elements.fuelUnitsInput) {
    return;
  }

  if (!Array.isArray(FUELS) || FUELS.length === 0) {
    elements.fuelSelect.innerHTML = '<option value="">No fuel catalog</option>';
    elements.fuelSelect.value = "";
    elements.fuelSelect.disabled = true;
    elements.fuelUnitsInput.value = "0";
    return;
  }

  const ship = snapshot?.ship || shipById(state.shipId);
  const availableFuels =
    Array.isArray(snapshot?.compatibleFuels) && snapshot.compatibleFuels.length > 0
      ? snapshot.compatibleFuels
      : compatibleFuelsForShip(ship, snapshot?.engineModule || primaryEngineModule());

  if (availableFuels.length === 0) {
    elements.fuelSelect.innerHTML = '<option value="">No compatible fuel</option>';
    elements.fuelSelect.value = "";
    elements.fuelSelect.disabled = true;
    elements.fuelUnitsInput.value = "0";
    elements.fuelUnitsInput.max = "";

    if (elements.fuelIcon) {
      elements.fuelIcon.src = "";
      elements.fuelIcon.alt = "";
      elements.fuelIcon.classList.add("hidden");
    }
    if (elements.fuelQuality) {
      elements.fuelQuality.textContent = "-";
    }
    if (elements.fuelFamily) {
      elements.fuelFamily.textContent = "-";
    }
    if (elements.fuelCapacity) {
      elements.fuelCapacity.textContent = "-";
    }
    if (elements.jumpEngine) {
      elements.jumpEngine.textContent = snapshot?.engineModule ? snapshot.engineModule.name : "No engine fitted";
    }
    if (elements.jumpRange) {
      elements.jumpRange.textContent = "-";
    }
    return;
  }

  const selectedFuel = snapshot?.fuel && availableFuels.some((fuel) => fuel.id === snapshot.fuel.id)
    ? snapshot.fuel
    : availableFuels.find((fuel) => fuel.id === state.fuelId) || availableFuels[0];

  if (selectedFuel && state.fuelId !== selectedFuel.id) {
    state.fuelId = selectedFuel.id;
  }

  elements.fuelSelect.disabled = false;
  elements.fuelSelect.innerHTML = availableFuels.map((fuel) => {
    return `<option value="${escapeHtml(fuel.id)}">${escapeHtml(fuel.name)} (Q${NUMBER_FORMAT.format(fuel.quality)})</option>`;
  }).join("");
  elements.fuelSelect.value = selectedFuel?.id || "";

  const displayUnits = Math.max(0, Math.round(toNumber(state.fuelUnits, 0)));
  if (elements.fuelUnitsInput.value !== String(displayUnits)) {
    elements.fuelUnitsInput.value = String(displayUnits);
  }

  const capacity = Math.max(0, Math.round(toNumber(snapshot?.fuelCapacity, 0)));
  elements.fuelUnitsInput.max = capacity > 0 ? String(capacity) : "";

  if (elements.fuelIcon) {
    if (selectedFuel?.icon) {
      elements.fuelIcon.src = selectedFuel.icon;
      elements.fuelIcon.alt = `${selectedFuel.name} icon`;
      elements.fuelIcon.classList.remove("hidden");
    } else {
      elements.fuelIcon.src = "";
      elements.fuelIcon.alt = "";
      elements.fuelIcon.classList.add("hidden");
    }
  }

  if (elements.fuelQuality) {
    elements.fuelQuality.textContent = selectedFuel ? `Q${NUMBER_FORMAT.format(selectedFuel.quality)}` : "-";
  }
  if (elements.fuelFamily) {
    elements.fuelFamily.textContent = selectedFuel ? fuelFamilyLabel(selectedFuel.family) : "-";
  }
  if (elements.fuelCapacity) {
    elements.fuelCapacity.textContent = capacity > 0 ? NUMBER_FORMAT.format(capacity) : "-";
  }
  if (elements.jumpEngine) {
    elements.jumpEngine.textContent = snapshot?.engineModule
      ? `${snapshot.engineModule.name} (${snapshot.engineSupportsJump ? "jump-ready" : "no jump drive"})`
      : "No engine fitted";
  }
  if (elements.jumpRange) {
    if (!snapshot?.engineModule || !selectedFuel || displayUnits <= 0) {
      elements.jumpRange.textContent = "-";
    } else if (!snapshot.fuelCompatible) {
      elements.jumpRange.textContent = "Fuel mismatch";
    } else {
      elements.jumpRange.textContent = `${NUMBER_FORMAT.format(snapshot.jumpRangeLy)} ly est`;
    }
  }
}

function renderAuthControls() {
  if (!elements.authCopy || !elements.authLoginButton || !elements.authLogoutButton) {
    return;
  }

  const hideTopbarAvatar = () => {
    if (!elements.topbarAvatar) {
      return;
    }
    elements.topbarAvatar.src = "";
    elements.topbarAvatar.alt = "";
    elements.topbarAvatar.classList.add("hidden");
  };

  const showTopbarAvatar = (label) => {
    if (!elements.topbarAvatar) {
      return;
    }
    const avatarUrl = String(state.auth.user?.avatarUrl || "").trim();
    const userSeed = String(state.auth.user?.id || state.auth.user?.username || "0");
    const fallbackIndex = Math.abs(
      userSeed.split("").reduce((acc, char) => (acc * 31 + char.charCodeAt(0)) % 2147483647, 7),
    ) % 6;
    const finalAvatar = avatarUrl || `https://cdn.discordapp.com/embed/avatars/${fallbackIndex}.png`;
    elements.topbarAvatar.src = finalAvatar;
    elements.topbarAvatar.alt = `${label} portrait`;
    elements.topbarAvatar.classList.remove("hidden");
  };

  if (state.auth.loading) {
    elements.authCopy.textContent = "Checking sign-in status...";
    elements.authLoginButton.disabled = true;
    elements.authLogoutButton.classList.add("hidden");
    hideTopbarAvatar();
    return;
  }

  if (!state.auth.discordConfigured) {
    elements.authCopy.textContent = "Discord login is not configured on this server.";
    elements.authLoginButton.disabled = true;
    elements.authLogoutButton.classList.add("hidden");
    hideTopbarAvatar();
    return;
  }

  if (state.auth.authenticated) {
    const label = state.auth.user?.globalName || state.auth.user?.username || "Pilot";
    elements.authCopy.textContent = `Signed in as ${label}. Saved fits sync to your account.`;
    elements.authLoginButton.classList.add("hidden");
    elements.authLoginButton.disabled = false;
    elements.authLogoutButton.classList.remove("hidden");
    showTopbarAvatar(label);
    return;
  }

  elements.authCopy.textContent = "Sign in with Discord to save fits to your account.";
  elements.authLoginButton.classList.remove("hidden");
  elements.authLoginButton.disabled = false;
  elements.authLogoutButton.classList.add("hidden");
  hideTopbarAvatar();
}

function renderSavedFitsSelect() {
  if (!state.auth.authenticated) {
    elements.savedFitSelect.innerHTML = '<option value="">Sign in to manage saved fits</option>';
    elements.savedFitSelect.value = "";
    elements.savedFitSelect.disabled = true;
    elements.saveFitButton.disabled = true;
    elements.loadFitButton.disabled = true;
    elements.deleteFitButton.disabled = true;
    return;
  }

  elements.savedFitSelect.disabled = false;
  elements.saveFitButton.disabled = false;

  if (state.savedFits.length === 0) {
    elements.savedFitSelect.innerHTML = '<option value="">No saved fits</option>';
    elements.savedFitSelect.value = "";
    elements.loadFitButton.disabled = true;
    elements.deleteFitButton.disabled = true;
    return;
  }

  elements.savedFitSelect.innerHTML = state.savedFits
    .slice()
    .sort((a, b) => String(b.savedAt || "").localeCompare(String(a.savedAt || "")))
    .map((fit) => {
      const ship = shipById(fit.shipId);
      const timestamp = fit.savedAt ? new Date(fit.savedAt).toLocaleString() : "Unknown time";
      return `<option value="${escapeHtml(fit.id)}">${escapeHtml(fit.name)} - ${escapeHtml(
        ship.name,
      )} - ${escapeHtml(timestamp)}</option>`;
    })
    .join("");

  if (!state.selectedSavedFitId || !state.savedFits.find((fit) => fit.id === state.selectedSavedFitId)) {
    state.selectedSavedFitId = state.savedFits[0].id;
  }

  elements.savedFitSelect.value = state.selectedSavedFitId;
  elements.loadFitButton.disabled = false;
  elements.deleteFitButton.disabled = false;
}

function renderMessage() {
  const now = Date.now();
  if (!state.message.text || state.message.expiresAt <= now) {
    elements.fitMessage.textContent = "";
    elements.fitMessage.className = "fit-message";
    return;
  }

  elements.fitMessage.textContent = state.message.text;
  elements.fitMessage.className = `fit-message ${state.message.tone}`;
}

function setMessage(text, tone = "ok", ttlMs = 3200) {
  state.message = {
    text,
    tone,
    expiresAt: Date.now() + ttlMs,
  };
  renderMessage();
}

function renderRackGrid(snapshot) {
  const ship = snapshot.ship;

  elements.rackGrid.innerHTML = SLOT_ORDER.map((slotType) => {
    const modules = getModulesForSlot(ship, slotType);

    const buildOptions = (selectedId, incompatibleModule = null) => {
      const options = ['<option value="">[ Empty ]</option>'];

      if (incompatibleModule) {
        options.push(
          `<option value="${escapeHtml(incompatibleModule.id)}" selected>${escapeHtml(incompatibleModule.name)} [incompatible]</option>`,
        );
      }

      modules.forEach((module) => {
        const selected = module.id === selectedId ? " selected" : "";
        options.push(`<option value="${escapeHtml(module.id)}"${selected}>${escapeHtml(module.name)}</option>`);
      });

      return options.join("");
    };

    const slotRows = state.slots[slotType]
      .map((moduleId, index) => {
        const module = moduleId ? moduleById(moduleId) : null;
        const selectedId = module ? module.id : "";
        const moduleCompatible = module ? isModuleCompatibleWithShip(ship, module) : true;
        const incompatibleModule = module && !moduleCompatible ? module : null;
        const modulePassive = module ? isPassiveModule(module) : false;
        const moduleToggleable = module ? isToggleableModule(module) : false;
        const moduleEnabled = module && moduleToggleable ? moduleEnabledInSlot(slotType, index, module) : false;
        const slotState = !module ? "empty" : modulePassive ? "passive" : moduleEnabled ? "on" : "off";
        const slotLabel = `${SLOT_SHORT[slotType]}${index + 1}`;
        const slotStateCopy = !module
          ? "No module fitted."
          : modulePassive
            ? "Passive module."
            : moduleEnabled
              ? "Module online."
              : "Module offline.";

        const metaText = module ? moduleUsageText(module) : "Slot empty";

        return `
          <li class="rack-slot-row ${module ? "" : "empty"} ${escapeHtml(slotState)}">
            <button
              type="button"
              class="slot-index slot-index-toggle ${escapeHtml(slotState)}"
              data-toggle-slot="${escapeHtml(slotType)}"
              data-slot-index="${index}"
              aria-pressed="${moduleToggleable ? String(moduleEnabled) : "false"}"
              title="${escapeHtml(`${slotLabel}: ${slotStateCopy}`)}"
              ${moduleToggleable ? "" : "disabled"}
            >${escapeHtml(slotLabel)}</button>
            <div>
              <select class="slot-select" data-slot-type="${escapeHtml(slotType)}" data-slot-index="${index}">
                ${buildOptions(selectedId, incompatibleModule)}
              </select>
              <p class="slot-meta">${escapeHtml(metaText)}</p>
            </div>
            <button type="button" class="action action-ghost slot-remove" data-remove-slot="${escapeHtml(slotType)}" data-slot-index="${index}">Clear</button>
          </li>
        `;
      })
      .join("");

    return `
      <article class="rack-section">
        <div class="rack-head">
          <div>
            <p class="rack-title">${escapeHtml(SLOT_LABEL[slotType])}</p>
            <p class="rack-count">${ship.slots[slotType]} positions</p>
          </div>
          <button type="button" class="action action-ghost" data-clear-rack="${escapeHtml(slotType)}">Clear Rack</button>
        </div>
        <ul class="rack-slots">${slotRows}</ul>
      </article>
    `;
  }).join("");
}

function scrollToRackSlot(slotType, slotIndex) {
  if (!elements.fittingRacks || !elements.rackGrid) {
    return;
  }

  const focusSlot = () => {
    const selector = `.slot-select[data-slot-type="${slotType}"][data-slot-index="${slotIndex}"]`;
    const select = elements.rackGrid.querySelector(selector);
    if (!(select instanceof HTMLElement)) {
      return false;
    }

    select.focus({ preventScroll: true });
    const row = select.closest(".rack-slot-row");
    if (row instanceof HTMLElement) {
      row.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      row.classList.remove("focused");
      void row.offsetWidth;
      row.classList.add("focused");
      window.setTimeout(() => row.classList.remove("focused"), 1200);
    }
    return true;
  };

  if (focusSlot()) {
    return;
  }

  elements.fittingRacks.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });

  window.setTimeout(() => {
    focusSlot();
  }, 220);
}

function renderModuleList(snapshot) {
  const ship = snapshot.ship;

  const filtered = MODULES.filter((module) => {
    if (state.moduleFilter !== "all" && module.slot !== state.moduleFilter) {
      return false;
    }
    if (!isModuleCompatibleWithShip(ship, module)) {
      return false;
    }
    if (!state.moduleSearch) {
      return true;
    }

    const haystack = `${module.name} ${module.group} ${module.description}`.toLowerCase();
    return haystack.includes(state.moduleSearch.toLowerCase());
  }).sort((a, b) => {
    const slotScoreA = SLOT_ORDER.indexOf(a.slot);
    const slotScoreB = SLOT_ORDER.indexOf(b.slot);
    if (slotScoreA !== slotScoreB) {
      return slotScoreA - slotScoreB;
    }
    if (a.group !== b.group) {
      return a.group.localeCompare(b.group);
    }
    return a.name.localeCompare(b.name);
  });

  if (filtered.length === 0) {
    elements.moduleList.innerHTML = '<li class="module-empty">No compatible modules match this filter.</li>';
    return;
  }

  elements.moduleList.innerHTML = filtered
    .map((module) => {
      const openIndex = firstOpenSlotIndex(module.slot);
      const canQuickFit = openIndex >= 0;
      const iconUrl = moduleIconUrl(module);

      return `
        <li class="module-item">
          <div class="module-main">
            <div class="module-icon-box">
              ${
                iconUrl
                  ? `<img class="module-icon" src="${escapeHtml(iconUrl)}" alt="${escapeHtml(module.name)} icon" loading="lazy" decoding="async" />`
                  : '<span class="module-icon-fallback">MOD</span>'
              }
            </div>
            <div>
              <p class="module-name">${escapeHtml(module.name)}</p>
              <p class="module-sub">${escapeHtml(module.slot.toUpperCase())} - ${escapeHtml(module.group)} - ${escapeHtml(
                module.size,
              )}</p>
              <p class="module-copy">${escapeHtml(module.description)}</p>
            </div>
          </div>
          <div class="module-figures">
            <p class="module-figure">PG ${NUMBER_FORMAT.format(module.powergrid)}</p>
            <p class="module-figure">CPU ${NUMBER_FORMAT.format(module.cpu)}</p>
            <p class="module-figure">${module.slot === "engine" ? `WFM ${NUMBER_FORMAT.format(toNumber(module?.engine?.warpFuelMultiplier, 0))}` : `CAP ${NUMBER_FORMAT.format(module.capUse)}/s`}</p>
            <button
              type="button"
              class="action action-ghost"
              data-fit-module="${escapeHtml(module.id)}"
              ${canQuickFit ? "" : "disabled"}
            >
              Fit
            </button>
          </div>
        </li>
      `;
    })
    .join("");
}

function usageTone(percent) {
  if (percent > 100) {
    return "danger";
  }
  if (percent > 85) {
    return "warn";
  }
  return "ok";
}

function updateResourceBar(barElement, percent) {
  const normalized = Math.max(0, percent);
  barElement.style.width = `${Math.min(normalized, 100)}%`;
  barElement.classList.remove("warn", "danger");

  if (normalized > 100) {
    barElement.classList.add("danger");
  } else if (normalized > 85) {
    barElement.classList.add("warn");
  }
}

function formatSigned(value) {
  const rounded = NUMBER_FORMAT.format(Math.abs(value));
  return value >= 0 ? `+${rounded}` : `-${rounded}`;
}

function slotMatrixText(ship) {
  return `H${ship.slots.high} / M${ship.slots.mid} / L${ship.slots.low} / E${ship.slots.engine}`;
}

function distributeArcAngles(count, startDeg, endDeg) {
  if (!Number.isFinite(count) || count <= 0) {
    return [];
  }

  let normalizedStart = startDeg;
  let normalizedEnd = endDeg;

  if (normalizedEnd < normalizedStart) {
    normalizedEnd += 360;
  }

  if (count === 1) {
    const midpoint = ((normalizedStart + normalizedEnd) / 2) % 360;
    return [midpoint];
  }

  const step = (normalizedEnd - normalizedStart) / (count - 1);
  return Array.from({ length: count }, (_, index) => (normalizedStart + index * step) % 360);
}

function shortModuleToken(name) {
  const cleaned = String(name || "")
    .replace(/\([^)]*\)/g, " ")
    .replace(/[^a-zA-Z0-9\s]/g, " ")
    .trim();

  if (!cleaned) {
    return "--";
  }

  const words = cleaned.split(/\s+/).filter(Boolean);
  if (words.length === 1) {
    return words[0].slice(0, 3).toUpperCase();
  }

  return words
    .slice(0, 3)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

function syncShipVisualizerImageState() {
  if (!elements.fitShipCore || !elements.fitShipImage) {
    return;
  }

  if (elements.fitShipImage.complete && elements.fitShipImage.naturalWidth > 0) {
    elements.fitShipCore.classList.add("has-image");
  }
}

function normalizeShipImageName(shipName) {
  return String(shipName || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function localShipImageUrl(ship) {
  const key = normalizeShipImageName(ship?.name);
  if (!key) {
    return "";
  }
  if (LOCAL_SHIP_IMAGE_KEYS.has(key)) {
    return `${LOCAL_SHIP_IMAGE_BASE_URL}/${key}.png`;
  }
  return "";
}

function shipImageUrl(ship) {
  const configuredImage = String(ship?.image || "").trim();
  if (/^https?:\/\//i.test(configuredImage) || configuredImage.startsWith("/")) {
    return configuredImage;
  }

  const localImage = localShipImageUrl(ship);
  if (localImage) {
    return localImage;
  }

  const candidate = ship?.meta?.typeId ?? ship?.id ?? "";
  if (!/^\d+$/.test(String(candidate))) {
    return "";
  }
  return `https://artifacts.evefrontier.com/types/${candidate}.png`;
}

function shipSilhouetteDataUrl(ship) {
  const className = String(ship?.className || "").toLowerCase();
  const label = String(ship?.name || "SHIP")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("") || "SHIP";

  let hullPoints = "256,56 360,190 318,214 338,292 258,276 228,354 182,286 96,304 130,226 88,196";
  let accent = "#56cfff";

  if (className.includes("battlecruiser") || className.includes("battleship")) {
    hullPoints = "256,38 390,176 342,210 378,310 280,286 246,378 182,290 84,314 120,214 72,182";
    accent = "#ff8f46";
  } else if (className.includes("cruiser") || className.includes("destroyer")) {
    hullPoints = "256,50 372,182 330,212 348,298 266,282 236,360 178,286 92,304 126,220 84,188";
    accent = "#6df8bf";
  } else if (className.includes("shuttle")) {
    hullPoints = "256,76 334,188 300,214 312,266 258,250 238,304 198,252 146,270 164,212 130,186";
    accent = "#9ed0ff";
  }

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" role="img" aria-label="Ship silhouette">
      <defs>
        <radialGradient id="bg" cx="30%" cy="24%" r="86%">
          <stop offset="0%" stop-color="#8cb8ff" stop-opacity="0.55" />
          <stop offset="52%" stop-color="#2d3a56" stop-opacity="0.45" />
          <stop offset="100%" stop-color="#06090f" stop-opacity="1" />
        </radialGradient>
        <linearGradient id="hull" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="#4a5566" />
          <stop offset="48%" stop-color="#1a1f2a" />
          <stop offset="100%" stop-color="#0a0d14" />
        </linearGradient>
      </defs>
      <rect width="512" height="512" fill="url(#bg)" />
      <polygon points="${hullPoints}" fill="url(#hull)" stroke="${accent}" stroke-opacity="0.78" stroke-width="6" />
      <circle cx="256" cy="256" r="196" fill="none" stroke="${accent}" stroke-opacity="0.24" stroke-width="2" />
      <text x="50%" y="90%" fill="#dfe7ff" font-family="monospace" font-size="44" letter-spacing="6" text-anchor="middle">${label}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function setShipVisualizerImage(ship) {
  if (!elements.fitShipCore || !elements.fitShipImage || !elements.fitShipFallback) {
    return;
  }

  const fallbackLabel =
    ship?.name
      ?.split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || "")
      .join("") || "SHIP";

  elements.fitShipFallback.textContent = fallbackLabel;
  elements.fitShipImage.alt = ship?.name ? `${ship.name} hull render` : "Ship hull render";
  elements.fitShipImage.dataset.fallbackSrc = shipSilhouetteDataUrl(ship);

  const imageUrl = shipImageUrl(ship);
  if (!imageUrl) {
    elements.fitShipCore.classList.remove("has-image");
    elements.fitShipImage.dataset.src = "";
    elements.fitShipImage.src = elements.fitShipImage.dataset.fallbackSrc;
    syncShipVisualizerImageState();
    return;
  }

  if (elements.fitShipImage.dataset.src !== imageUrl) {
    elements.fitShipCore.classList.remove("has-image");
    elements.fitShipImage.dataset.src = imageUrl;
    elements.fitShipImage.src = imageUrl;
  }

  syncShipVisualizerImageState();
}

function slotArcForType(slotType, slotCount = 0) {
  const count = Math.max(1, Math.round(toNumber(slotCount, 1)));

  const centerByType = {
    high: 270,
    mid: 0,
    low: 122,
    engine: 188,
  };

  const uniformStep = 13;
  const uniformEdgePad = 6;

  const maxSpanByType = {
    high: 92,
    mid: 92,
    low: 92,
    engine: 34,
  };

  const center = toNumber(centerByType[slotType], 270);
  const maxSpan = toNumber(maxSpanByType[slotType], 84);

  const desiredSpan = uniformEdgePad * 2 + Math.max(0, count - 1) * uniformStep;
  const span = Math.min(maxSpan, desiredSpan);
  const halfSpan = span / 2;

  return {
    start: center - halfSpan,
    end: center + halfSpan,
  };
}

function arcSpanDegrees(startDeg, endDeg) {
  let start = toNumber(startDeg, 0) % 360;
  let end = toNumber(endDeg, 0) % 360;

  if (start < 0) {
    start += 360;
  }
  if (end < 0) {
    end += 360;
  }
  if (end < start) {
    end += 360;
  }

  return Math.max(0, end - start);
}

function slotRadiusPercent(stageSize, slotSize) {
  const safeStageSize = Math.max(1, toNumber(stageSize, 1));
  const shipRect = elements.fitShipCore?.getBoundingClientRect?.() || null;
  const ringElement = elements.fitVisualStage?.querySelector?.(".fit-visual-ring") || null;
  const ringRect = ringElement?.getBoundingClientRect?.() || null;

  const shipDiameter = Math.max(1, toNumber(shipRect?.width, safeStageSize * 0.56));
  const ringDiameter = Math.max(
    shipDiameter + clamp(toNumber(slotSize, 36), 20, 80) + 8,
    toNumber(ringRect?.width, safeStageSize * 0.94),
  );

  const innerRadiusPx = shipDiameter / 2;
  const outerRadiusPx = ringDiameter / 2;

  // Center module nodes in the annulus so inner and outer radial gaps match.
  const radiusPx = (innerRadiusPx + outerRadiusPx) / 2;
  return clamp((radiusPx / safeStageSize) * 100, 26, 42);
}

function syncFitVisualizerStageSize() {
  if (!elements.fitVisualizer || !elements.fitVisualStage) {
    return;
  }

  const rect = elements.fitVisualizer.getBoundingClientRect();
  const size = Math.floor(Math.min(toNumber(rect.width, 0), toNumber(rect.height, 0)) - 12);
  if (!Number.isFinite(size) || size <= 0) {
    return;
  }

  const nextSize = `${size}px`;
  if (elements.fitVisualizer.style.getPropertyValue("--fit-stage-size") !== nextSize) {
    elements.fitVisualizer.style.setProperty("--fit-stage-size", nextSize);
  }
}

function renderVisualSlotTrack(
  slotType,
  listElement,
  angleByIndex = null,
  forcedSlotSize = null,
  radiusPercentOverride = null,
) {
  if (!listElement) {
    return;
  }

  const rect = listElement?.getBoundingClientRect?.() || null;
  const stageSize = Math.max(0, Math.min(toNumber(rect?.width, 0), toNumber(rect?.height, 0)));
  const slotModules = Array.isArray(state.slots[slotType]) ? state.slots[slotType] : [];
  const arc = slotArcForType(slotType, slotModules.length);
  const angles = distributeArcAngles(slotModules.length, arc.start, arc.end);
  const baseSlotSize = clamp(stageSize * 0.122, 34, 50);
  const baseRadiusPercent = Number.isFinite(radiusPercentOverride)
    ? radiusPercentOverride
    : slotRadiusPercent(stageSize, baseSlotSize);
  const radiusPx = stageSize * (baseRadiusPercent / 100);
  const arcSpan = arcSpanDegrees(arc.start, arc.end);
  const steps = Math.max(slotModules.length - 1, 1);
  const stepDegrees = steps > 0 ? arcSpan / steps : arcSpan;
  const stepRadians = (Math.max(stepDegrees, 1) * Math.PI) / 180;
  const maxSlotSizeByArc = slotModules.length > 1 ? 2 * radiusPx * Math.sin(stepRadians / 2) * 0.93 : baseSlotSize;
  const constrainedSlotSize = Math.min(baseSlotSize, maxSlotSizeByArc);
  const computedSlotSize = clamp(constrainedSlotSize, 30, 50);
  const slotSize = Number.isFinite(forcedSlotSize) ? forcedSlotSize : computedSlotSize;
  const radiusPercent = Number.isFinite(radiusPercentOverride)
    ? radiusPercentOverride
    : slotRadiusPercent(stageSize, slotSize);

  listElement.innerHTML = slotModules
    .map((moduleId, index) => {
      const module = moduleId ? moduleById(moduleId) : null;
      const filled = Boolean(module);
      if (!filled) {
        return "";
      }
      const slotLabel = `${SLOT_SHORT[slotType]}${index + 1}`;
      const moduleName = module?.name || "Empty";
      const token = filled ? shortModuleToken(moduleName) : "--";
      const iconUrl = filled ? moduleIconUrl(module) : "";
      const plannedAngle = Array.isArray(angleByIndex) ? angleByIndex[index] : undefined;
      const angle = Number.isFinite(plannedAngle)
        ? plannedAngle
        : Number.isFinite(angles[index])
          ? angles[index]
          : arc.start;
      const radians = (angle * Math.PI) / 180;
      const left = 50 + radiusPercent * Math.cos(radians);
      const top = 50 + radiusPercent * Math.sin(radians);
      const title = `${slotLabel}: ${moduleName}`;
      const glyph = filled && iconUrl
        ? `<img class="fit-slot-icon" src="${escapeHtml(iconUrl)}" alt="${escapeHtml(moduleName)} icon" loading="lazy" decoding="async" />`
        : `<span class="fit-slot-token">${escapeHtml(token)}</span>`;

      return `
        <li
          class="fit-slot-node ${escapeHtml(slotType)} ${filled ? "filled" : "empty"}"
          data-slot-type="${escapeHtml(slotType)}"
          data-slot-index="${index}"
          role="button"
          tabindex="0"
          aria-label="${escapeHtml(title)}"
          style="left:${Number(left).toFixed(3)}%;top:${Number(top).toFixed(3)}%;--slot-size:${Number(slotSize).toFixed(1)}px"
          title="${escapeHtml(title)}"
        >
          <div class="fit-slot-card">
            <div class="fit-slot-content">${glyph}</div>
          </div>
          <span class="fit-slot-index">${escapeHtml(slotLabel)}</span>
        </li>
      `;
    })
    .join("");
}

function renderFitVisualizer(snapshot) {
  if (!elements.fitVisualizer) {
    return;
  }

  syncFitVisualizerStageSize();

  const ship = snapshot.ship;
  setShipVisualizerImage(ship);
  renderVisualSlotTrack("high", elements.fitHighSlots);
  renderVisualSlotTrack("mid", elements.fitMidSlots);
  renderVisualSlotTrack("low", elements.fitLowSlots);
  renderVisualSlotTrack("engine", elements.fitEngineSlots);
  bindVisualizerSlotNodeInteractions();
}

function activateVisualizerSlotNode(slotNode) {
  if (!(slotNode instanceof Element)) {
    return;
  }

  const slotType = slotNode.getAttribute("data-slot-type");
  const slotIndex = toNumber(slotNode.getAttribute("data-slot-index"), -1);
  if (!slotType || !SLOT_ORDER.includes(slotType) || slotIndex < 0) {
    return;
  }

  scrollToRackSlot(slotType, slotIndex);
}

function bindVisualizerSlotNodeInteractions() {
  if (!elements.fitVisualizer) {
    return;
  }

  elements.fitVisualizer.querySelectorAll(".fit-slot-node").forEach((slotNode) => {
    if (!(slotNode instanceof HTMLElement)) {
      return;
    }

    if (slotNode.dataset.boundClick !== "1") {
      slotNode.dataset.boundClick = "1";
      slotNode.addEventListener("click", () => {
        activateVisualizerSlotNode(slotNode);
      });
    }

    if (slotNode.dataset.boundKeydown !== "1") {
      slotNode.dataset.boundKeydown = "1";
      slotNode.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" && event.key !== " ") {
          return;
        }
        event.preventDefault();
        activateVisualizerSlotNode(slotNode);
      });
    }
  });
}

function renderStats(snapshot) {
  const pgPercent = snapshot.loadPg;
  const cpuPercent = snapshot.loadCpu;
  const capPercent = snapshot.loadCap;

  elements.pgUsage.textContent = `${NUMBER_FORMAT.format(snapshot.powergridUsed)} / ${NUMBER_FORMAT.format(snapshot.powergridCap)}`;
  elements.cpuUsage.textContent = `${NUMBER_FORMAT.format(snapshot.cpuUsed)} / ${NUMBER_FORMAT.format(snapshot.cpuCap)}`;
  elements.capUsage.textContent = `${NUMBER_FORMAT.format(snapshot.capacitorUse)} / ${NUMBER_FORMAT.format(snapshot.capPeak)} per s`;

  updateResourceBar(elements.pgBar, pgPercent);
  updateResourceBar(elements.cpuBar, cpuPercent);
  updateResourceBar(elements.capBar, capPercent);

  elements.statDps.textContent = NUMBER_FORMAT.format(snapshot.dps);
  elements.statVolley.textContent = NUMBER_FORMAT.format(snapshot.volley);
  elements.statEhp.textContent = NUMBER_FORMAT.format(snapshot.ehpTotal);
  elements.statSpeed.textContent = `${NUMBER_FORMAT.format(snapshot.speed)} m/s`;
  elements.statCapDelta.textContent = `${formatSigned(snapshot.capDelta)} GJ/s`;
  elements.statCapPeak.textContent = `${NUMBER_FORMAT.format(snapshot.capPeak)} GJ/s`;

  const rows = [
    ["Shield", snapshot.shieldResists],
    ["Armor", snapshot.armorResists],
    ["Hull", snapshot.hullResists],
  ];

  elements.resistanceTableBody.innerHTML = rows
    .map(([label, profile]) => {
      return `
        <tr>
          <td>${escapeHtml(label)}</td>
          <td>${NUMBER_FORMAT.format(profile.em)}%</td>
          <td>${NUMBER_FORMAT.format(profile.therm)}%</td>
          <td>${NUMBER_FORMAT.format(profile.kin)}%</td>
          <td>${NUMBER_FORMAT.format(profile.exp)}%</td>
        </tr>
      `;
    })
    .join("");

  if (snapshot.warnings.length === 0) {
    elements.fitWarnings.innerHTML = '<li>All core thresholds nominal.</li>';
  } else {
    elements.fitWarnings.innerHTML = snapshot.warnings
      .map((warning) => `<li class="${escapeHtml(warning.tone)}">${escapeHtml(warning.text)}</li>`)
      .join("");
  }

  renderFuelControls(snapshot);
}

function renderSnapshot(snapshot) {
  const ship = snapshot.ship;

  elements.metricHull.textContent = ship.name;
  elements.metricSlots.textContent = slotMatrixText(ship);
  elements.metricCondition.textContent = snapshot.fitCondition;

  elements.snapshotHull.textContent = ship.name;
  elements.snapshotSlots.textContent = slotMatrixText(ship);
  elements.snapshotFill.textContent = `${snapshot.filledSlots} / ${snapshot.slotCapacity} occupied`;
  elements.snapshotLoad.textContent = `PG ${NUMBER_FORMAT.format(snapshot.loadPg)}% / CPU ${NUMBER_FORMAT.format(snapshot.loadCpu)}%`;
  elements.snapshotUpdated.textContent = state.lastChangedAt ? TIME_FORMAT.format(state.lastChangedAt) : "-";

  elements.fitStatusChip.textContent = snapshot.fitCondition;
  elements.fitStatusChip.classList.remove("ok", "warn", "danger");
  elements.fitStatusChip.classList.add(snapshot.fitConditionTone);

  renderFitVisualizer(snapshot);
}

function renderSegmentButtons() {
  const buttons = elements.moduleFilterGroup.querySelectorAll("[data-slot-filter]");
  buttons.forEach((button) => {
    const active = button.getAttribute("data-slot-filter") === state.moduleFilter;
    button.classList.toggle("active", active);
  });
}

function clearWorkspaceLayoutLock() {
  if (!elements.sideColumn) {
    return;
  }

  elements.sideColumn.style.height = "";
  elements.sideColumn.style.maxHeight = "";

  if (elements.moduleLibrary) {
    elements.moduleLibrary.style.height = "";
    elements.moduleLibrary.style.maxHeight = "";
  }
}

function syncWorkspaceLayout() {
  if (!elements.fittingRacks || !elements.sideColumn) {
    return;
  }

  if (window.matchMedia("(max-width: 1180px)").matches) {
    clearWorkspaceLayoutLock();
    return;
  }

  const rackHeight = Math.round(elements.fittingRacks.getBoundingClientRect().height);
  if (!Number.isFinite(rackHeight) || rackHeight <= 0) {
    clearWorkspaceLayoutLock();
    return;
  }

  elements.sideColumn.style.height = `${rackHeight}px`;
  elements.sideColumn.style.maxHeight = `${rackHeight}px`;

  if (!elements.moduleLibrary || !elements.fitStats) {
    return;
  }

  const sideColumnStyle = window.getComputedStyle(elements.sideColumn);
  const rowGap = Math.max(0, toNumber(parseFloat(sideColumnStyle.rowGap), 0));
  const statsHeight = Math.max(0, Math.round(elements.fitStats.getBoundingClientRect().height));
  const availableLibraryHeight = rackHeight - statsHeight - rowGap;
  const maxLibraryHeight = Math.max(120, rackHeight - rowGap);
  const libraryHeight = Math.min(maxLibraryHeight, Math.max(160, Math.round(availableLibraryHeight)));

  elements.moduleLibrary.style.height = `${libraryHeight}px`;
  elements.moduleLibrary.style.maxHeight = `${libraryHeight}px`;
}

function scheduleWorkspaceLayoutSync() {
  if (workspaceLayoutRaf) {
    return;
  }

  workspaceLayoutRaf = window.requestAnimationFrame(() => {
    workspaceLayoutRaf = 0;
    syncWorkspaceLayout();
  });
}

function renderAll() {
  renderMessage();

  const snapshot = calculateFitSnapshot();

  elements.shipSelect.value = state.shipId;
  elements.fitNameInput.value = state.fitName;

  renderRackGrid(snapshot);
  renderModuleList(snapshot);
  renderStats(snapshot);
  renderShipDescription(snapshot);
  renderSnapshot(snapshot);
  renderAuthControls();
  renderSavedFitsSelect();
  renderSegmentButtons();
  scheduleWorkspaceLayoutSync();
}

function withStateUpdate(callback) {
  callback();
  state.lastChangedAt = new Date();
  renderAll();
}

function ensureFitName() {
  const ship = shipById(state.shipId);
  if (state.fitName.trim()) {
    return state.fitName.trim();
  }
  return `${ship.name} Fit`;
}

function resetFitForShip(shipId, keepName = false) {
  const ship = shipById(shipId);
  state.shipId = ship.id;
  state.slots = createEmptySlots(ship);
  state.slotActivation = createEmptySlotActivation(ship);
  if (!keepName) {
    state.fitName = `${ship.name} Fit`;
  }
}

function applyFitPayload(payload, source = "import") {
  if (!payload || typeof payload !== "object") {
    throw new Error("Invalid fit payload.");
  }

  const ship = shipById(payload.shipId);
  const normalizedSlots = normalizeSlotsForShip(payload.slots, ship);
  const normalizedSlotActivation = normalizeSlotActivationForShip(payload.slots, normalizedSlots, ship);

  state.shipId = ship.id;
  state.fitName = typeof payload.name === "string" && payload.name.trim() ? payload.name.trim() : `${ship.name} Fit`;
  state.slots = normalizedSlots;
  state.slotActivation = normalizedSlotActivation;
  state.fuelId = fuelById(normalizeLookupKey(payload?.fuel?.id || payload?.fuelId || state.fuelId))?.id || FUELS[0]?.id || "";
  state.fuelUnits = Math.max(0, Math.round(toNumber(payload?.fuel?.units ?? payload?.fuelUnits, state.fuelUnits)));
  state.selectedSavedFitId = "";

  state.lastChangedAt = new Date();

  if (source === "import") {
    setMessage("Fit imported into active workspace.", "ok");
  }

  renderAll();
}

function currentFitPayload() {
  const ship = shipById(state.shipId);
  return {
    version: 2,
    name: ensureFitName(),
    shipId: state.shipId,
    slots: serializeSlotsWithActivation(ship, state.slots, state.slotActivation),
    fuel: {
      id: state.fuelId,
      units: Math.max(0, Math.round(toNumber(state.fuelUnits, 0))),
    },
    updatedAt: new Date().toISOString(),
  };
}

function encodePayload(payload) {
  const json = JSON.stringify(payload);
  const bytes = encodeURIComponent(json).replace(/%([0-9A-F]{2})/g, (_match, hex) => {
    return String.fromCharCode(parseInt(hex, 16));
  });
  return btoa(bytes).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function decodePayload(token) {
  const padded = token.replace(/-/g, "+").replace(/_/g, "/");
  const remainder = padded.length % 4;
  const normalized = remainder === 0 ? padded : `${padded}${"=".repeat(4 - remainder)}`;
  const binary = atob(normalized);
  const json = decodeURIComponent(
    Array.from(binary)
      .map((char) => `%${char.charCodeAt(0).toString(16).padStart(2, "0")}`)
      .join(""),
  );
  return JSON.parse(json);
}

function fitShareUrl(payload = currentFitPayload()) {
  const token = encodePayload(payload);
  return `${window.location.origin}${window.location.pathname}#fit=${token}`;
}

function shipByImportName(shipName) {
  const normalized = normalizeLookupKey(shipName);
  if (!normalized) {
    return null;
  }

  const exact = SHIPS.find((ship) => normalizeLookupKey(ship.name) === normalized);
  if (exact) {
    return exact;
  }

  return SHIPS.find((ship) => normalizeLookupKey(ship.name).includes(normalized)) || null;
}

const IMPORT_MATCH_IGNORED_TOKENS = new Set([
  "small",
  "medium",
  "large",
  "compact",
  "scoped",
  "base",
  "basic",
  "standard",
  "prototype",
  "mk",
  "i",
  "ii",
  "iii",
  "iv",
  "v",
  "s",
  "m",
  "l",
  "xs",
]);

function importTokens(value) {
  const tokens = String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .filter((token) => !IMPORT_MATCH_IGNORED_TOKENS.has(token));

  return tokens.length > 0
    ? tokens
    : String(value || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
}

function importLineMatchScore(rawName, moduleName) {
  const raw = normalizeLookupKey(rawName);
  const candidate = normalizeLookupKey(moduleName);
  if (!raw || !candidate) {
    return 9999;
  }

  if (raw === candidate) {
    return 0;
  }
  if (candidate.startsWith(raw)) {
    return 1;
  }
  if (candidate.includes(raw)) {
    return 2;
  }
  if (raw.includes(candidate)) {
    return 3;
  }

  const rawTokens = importTokens(rawName);
  const candidateTokens = importTokens(moduleName);
  if (rawTokens.length === 0 || candidateTokens.length === 0) {
    return 9999;
  }

  let overlap = 0;
  rawTokens.forEach((token) => {
    if (candidateTokens.includes(token)) {
      overlap += 1;
    }
  });

  if (overlap === rawTokens.length) {
    return 4;
  }
  if (overlap >= Math.max(1, Math.ceil(rawTokens.length * 0.66))) {
    return 5;
  }
  if (overlap >= Math.max(1, Math.ceil(rawTokens.length * 0.5))) {
    return 6;
  }
  return 9999;
}

function resolveImportedModule(rawName, ship, workingSlots) {
  const scoreFor = (module) => importLineMatchScore(rawName, module.name);
  const candidates = MODULES.filter((module) => scoreFor(module) < 9999);
  if (candidates.length === 0) {
    return null;
  }

  const ranked = candidates
    .map((module) => {
      const score = scoreFor(module);
      const compatible = isModuleCompatibleWithShip(ship, module);
      const openIndex = workingSlots[module.slot]?.findIndex((entry) => !entry) ?? -1;
      const rankDelta = Math.abs(moduleSizeRank(ship.moduleSize) - moduleSizeRank(module.size));
      return {
        module,
        score,
        compatible,
        hasOpenSlot: openIndex >= 0,
        rankDelta,
        lengthDelta: Math.abs(String(module.name).length - String(rawName).length),
      };
    })
    .sort((a, b) => {
      if (a.score !== b.score) {
        return a.score - b.score;
      }
      if (a.compatible !== b.compatible) {
        return a.compatible ? -1 : 1;
      }
      if (a.hasOpenSlot !== b.hasOpenSlot) {
        return a.hasOpenSlot ? -1 : 1;
      }
      if (a.rankDelta !== b.rankDelta) {
        return a.rankDelta - b.rankDelta;
      }
      return a.lengthDelta - b.lengthDelta;
    });

  return ranked[0]?.module || null;
}

function parseGameFitText(text) {
  const lines = String(text || "")
    .replace(/\r/g, "")
    .split("\n")
    .map((line) => line.trim());

  const firstDataLine = lines.find((line) => line.length > 0) || "";
  const headerMatch = firstDataLine.match(/^\[(.+?)(?:,\s*(.+))?\]$/);
  if (!headerMatch) {
    throw new Error("Missing [Ship, Fit Name] header.");
  }

  const shipName = headerMatch[1].trim();
  const fitName = String(headerMatch[2] || "").trim();
  const ship = shipByImportName(shipName);
  if (!ship) {
    throw new Error(`Unknown hull in fit import: ${shipName}`);
  }

  const slots = createEmptySlots(ship);
  let importedModuleCount = 0;
  let detectedFuelId = FUELS[0]?.id || "";
  let detectedFuelUnits = 0;

  lines.slice(lines.indexOf(firstDataLine) + 1).forEach((line) => {
    if (!line) {
      return;
    }
    if (line.startsWith("[") || /^empty/i.test(line)) {
      return;
    }

    const quantityMatch = line.match(/\s+x(\d+)$/i);
    const quantity = quantityMatch ? Math.max(1, Math.round(toNumber(quantityMatch[1], 1))) : 1;
    const baseName = line.replace(/\s+x\d+$/i, "").trim();
    if (!baseName) {
      return;
    }

    const fuelCandidate = FUELS.find((fuel) => importLineMatchScore(baseName, fuel.name) < 9999);
    if (fuelCandidate) {
      detectedFuelId = fuelCandidate.id;
      detectedFuelUnits += quantity;
      return;
    }

    const module = resolveImportedModule(baseName, ship, slots);
    if (!module) {
      return;
    }

    const slotType = module.slot;
    let assigned = 0;
    for (let index = 0; index < quantity; index += 1) {
      const openIndex = slots[slotType].findIndex((entry) => !entry);
      if (openIndex < 0) {
        break;
      }
      slots[slotType][openIndex] = module.id;
      importedModuleCount += 1;
      assigned += 1;
    }
    if (assigned === 0) {
      return;
    }
  });

  if (importedModuleCount === 0 && detectedFuelUnits === 0) {
    throw new Error("No recognizable modules or fuel found in fit text.");
  }

  return {
    version: 2,
    name: fitName || `${ship.name} Fit`,
    shipId: ship.id,
    slots,
    fuel: {
      id: detectedFuelId,
      units: detectedFuelUnits,
    },
    updatedAt: new Date().toISOString(),
  };
}

function payloadToGameFitText(payload = currentFitPayload()) {
  const ship = shipById(payload.shipId);
  const slots = normalizeSlotsForShip(payload.slots, ship);

  const slotLines = (slotType) => {
    return slots[slotType]
      .map((moduleId) => moduleById(moduleId))
      .filter(Boolean)
      .map((module) => module.name);
  };

  const lines = [
    `[${ship.name}, ${payload.name || `${ship.name} Fit`}]`,
    "",
    ...slotLines("mid"),
    ...slotLines("low"),
    "",
    ...slotLines("high"),
    "",
    ...slotLines("engine"),
    "",
  ];

  const fuelId = normalizeLookupKey(payload?.fuel?.id || payload?.fuelId);
  const fuelUnits = Math.max(0, Math.round(toNumber(payload?.fuel?.units ?? payload?.fuelUnits, 0)));
  const fuel = fuelById(fuelId);
  if (fuel && fuelUnits > 0) {
    lines.push(`${fuel.name} x${fuelUnits}`);
  }

  return lines.join("\n");
}

function parseImportText(text) {
  const trimmed = String(text || "").trim();
  if (!trimmed) {
    throw new Error("Input is empty.");
  }

  if (trimmed.startsWith("{")) {
    return JSON.parse(trimmed);
  }

  if (trimmed.includes("#fit=")) {
    const hash = trimmed.split("#")[1] || "";
    const params = new URLSearchParams(hash);
    const token = params.get("fit");
    if (!token) {
      throw new Error("Fit token missing in URL hash.");
    }
    return decodePayload(token);
  }

  if (/^[A-Za-z0-9_-]+$/.test(trimmed)) {
    return decodePayload(trimmed);
  }

  if (trimmed.startsWith("[")) {
    return parseGameFitText(trimmed);
  }

  throw new Error("Unsupported import format.");
}

function renderExportModalOutput() {
  if (!elements.exportOutput) {
    return;
  }

  const payload = currentFitPayload();
  const output = exportMode === "link" ? fitShareUrl(payload) : payloadToGameFitText(payload);
  elements.exportOutput.value = output;

  if (elements.exportHint) {
    elements.exportHint.textContent =
      exportMode === "link"
        ? "Shareable URL token for direct fit loading."
        : "Game-style fitting text suitable for copy/paste.";
  }

  if (elements.exportModeGroup) {
    elements.exportModeGroup.querySelectorAll("[data-export-mode]").forEach((button) => {
      const isActive = button.getAttribute("data-export-mode") === exportMode;
      button.classList.toggle("active", isActive);
    });
  }
}

function openExportModal() {
  if (!elements.exportModal || !elements.exportOutput) {
    return;
  }

  exportMode = "fit";
  renderExportModalOutput();
  elements.exportModal.classList.remove("hidden");
  elements.exportOutput.focus();
  elements.exportOutput.select();
}

function closeExportModal() {
  if (!elements.exportModal) {
    return;
  }
  elements.exportModal.classList.add("hidden");
}

async function copyExportOutput() {
  if (!elements.exportOutput) {
    return;
  }

  const text = elements.exportOutput.value.trim();
  if (!text) {
    return;
  }

  try {
    await navigator.clipboard.writeText(text);
    setMessage(exportMode === "link" ? "Share URL copied to clipboard." : "Fit text copied to clipboard.", "ok");
  } catch {
    setMessage("Clipboard unavailable. Copy from export window manually.", "warn");
    elements.exportOutput.focus();
    elements.exportOutput.select();
  }
}

function exportActiveFit() {
  if (elements.exportModal && elements.exportOutput) {
    openExportModal();
    return;
  }

  const payload = currentFitPayload();
  const url = fitShareUrl(payload);
  navigator.clipboard
    .writeText(url)
    .then(() => setMessage("Share URL copied to clipboard.", "ok"))
    .catch(() => setMessage("Clipboard unavailable.", "warn"));
}

function tryImportFit() {
  if (!elements.importModal || !elements.importInput) {
    const input = window.prompt("Paste fit URL, encoded token, or JSON payload:");
    if (input === null) {
      return;
    }
    try {
      const payload = parseImportText(input);
      applyFitPayload(payload, "import");
    } catch (error) {
      console.error(error);
      const detail = error instanceof Error && error.message ? ` ${error.message}` : "";
      setMessage(`Failed to import fit payload.${detail}`, "danger", 4200);
    }
    return;
  }

  elements.importInput.value = "";
  elements.importModal.classList.remove("hidden");
  elements.importInput.focus();
}

function closeImportModal() {
  if (!elements.importModal || !elements.importInput) {
    return;
  }
  elements.importModal.classList.add("hidden");
  elements.importInput.value = "";
}

function applyImportFromModal() {
  if (!elements.importInput) {
    return;
  }

  const input = elements.importInput.value.trim();
  if (!input) {
    setMessage("Import input is empty.", "warn");
    return;
  }

  try {
    const payload = parseImportText(input);
    applyFitPayload(payload, "import");
    closeImportModal();
  } catch (error) {
    console.error(error);
    const detail = error instanceof Error && error.message ? ` ${error.message}` : "";
    setMessage(`Failed to import fit payload.${detail}`, "danger", 4200);
  }
}

function loadFitFromHashOnStart() {
  const hash = window.location.hash;
  if (!hash || !hash.includes("fit=")) {
    return false;
  }

  try {
    const params = new URLSearchParams(hash.slice(1));
    const token = params.get("fit");
    if (!token) {
      return false;
    }
    const payload = decodePayload(token);
    applyFitPayload(payload, "import");
    setMessage("Loaded fit from URL hash.", "ok");
    return true;
  } catch (error) {
    console.error(error);
    setMessage("Invalid fit data found in URL hash.", "danger");
    return false;
  }
}

async function saveCurrentFit() {
  if (!state.auth.authenticated) {
    setMessage("Sign in with Discord before saving fits.", "warn");
    return;
  }

  const payload = currentFitPayload();

  const fitId = state.selectedSavedFitId || `fit-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  const next = {
    id: fitId,
    name: payload.name,
    shipId: payload.shipId,
    slots: payload.slots,
    fuelId: payload.fuel?.id || state.fuelId,
    fuelUnits: Math.max(0, Math.round(toNumber(payload.fuel?.units, state.fuelUnits))),
    savedAt: new Date().toISOString(),
  };

  try {
    const response = await fetchJsonApi("/api/fits", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(next),
    });

    const serverFits = Array.isArray(response?.fits) ? response.fits : [];
    state.savedFits = serverFits
      .map((entry) => {
        const ship = shipById(entry.shipId);
        const normalizedSlots = normalizeSlotsForShip(entry.slots, ship);
        const normalizedSlotActivation = normalizeSlotActivationForShip(entry.slots, normalizedSlots, ship);
        const normalizedFuelId = normalizeLookupKey(entry?.fuel?.id || entry?.fuelId || state.fuelId);
        const activeFuel = fuelById(normalizedFuelId);
        return {
          id: String(entry.id || fitId),
          name: String(entry.name || `${ship.name} Fit`),
          shipId: ship.id,
          slots: {
            ...normalizedSlots,
            activation: normalizedSlotActivation,
          },
          fuelId: activeFuel?.id || FUELS[0]?.id || "",
          fuelUnits: Math.max(0, Math.round(toNumber(entry?.fuel?.units ?? entry?.fuelUnits, 0))),
          savedAt: typeof entry.savedAt === "string" ? entry.savedAt : new Date().toISOString(),
        };
      })
      .slice(0, MAX_SAVED_FITS);

    state.selectedSavedFitId = fitId;
    setMessage("Fit saved to account.", "ok");
    renderAll();
  } catch (error) {
    console.error(error);
    setMessage(`Failed to save fit.${error instanceof Error ? ` ${error.message}` : ""}`, "danger", 4200);
  }
}

function loadSelectedSavedFit() {
  const fit = state.savedFits.find((entry) => entry.id === state.selectedSavedFitId);
  if (!fit) {
    setMessage("No saved fit selected.", "warn");
    return;
  }

  applyFitPayload(fit, "saved");
  setMessage(`Loaded saved fit: ${fit.name}.`, "ok");
}

async function deleteSelectedSavedFit() {
  if (!state.auth.authenticated) {
    setMessage("Sign in with Discord before deleting fits.", "warn");
    return;
  }

  const fit = state.savedFits.find((entry) => entry.id === state.selectedSavedFitId);
  if (!fit) {
    setMessage("No saved fit selected.", "warn");
    return;
  }

  const confirmed = window.confirm(`Delete saved fit \"${fit.name}\"?`);
  if (!confirmed) {
    return;
  }

  try {
    const response = await fetchJsonApi(`/api/fits/${encodeURIComponent(fit.id)}`, {
      method: "DELETE",
    });
    const serverFits = Array.isArray(response?.fits) ? response.fits : [];
    state.savedFits = serverFits
      .map((entry) => {
        const ship = shipById(entry.shipId);
        const normalizedSlots = normalizeSlotsForShip(entry.slots, ship);
        const normalizedSlotActivation = normalizeSlotActivationForShip(entry.slots, normalizedSlots, ship);
        const normalizedFuelId = normalizeLookupKey(entry?.fuel?.id || entry?.fuelId || state.fuelId);
        const activeFuel = fuelById(normalizedFuelId);
        return {
          id: String(entry.id || ""),
          name: String(entry.name || `${ship.name} Fit`),
          shipId: ship.id,
          slots: {
            ...normalizedSlots,
            activation: normalizedSlotActivation,
          },
          fuelId: activeFuel?.id || FUELS[0]?.id || "",
          fuelUnits: Math.max(0, Math.round(toNumber(entry?.fuel?.units ?? entry?.fuelUnits, 0))),
          savedAt: typeof entry.savedAt === "string" ? entry.savedAt : new Date().toISOString(),
        };
      })
      .filter((entry) => entry.id)
      .slice(0, MAX_SAVED_FITS);

    state.selectedSavedFitId = state.savedFits[0]?.id || "";
    setMessage("Saved fit deleted.", "warn");
    renderAll();
  } catch (error) {
    console.error(error);
    setMessage(`Failed to delete fit.${error instanceof Error ? ` ${error.message}` : ""}`, "danger", 4200);
  }
}

function quickFitModule(moduleId) {
  const module = moduleById(moduleId);
  if (!module) {
    return;
  }

  const ship = shipById(state.shipId);
  if (!isModuleCompatibleWithShip(ship, module)) {
    setMessage("Module size incompatible with selected hull.", "danger");
    return;
  }

  const openIndex = firstOpenSlotIndex(module.slot);
  if (openIndex < 0) {
    setMessage(`No open ${module.slot.toUpperCase()} slot available.`, "warn");
    return;
  }

  withStateUpdate(() => {
    state.slots[module.slot][openIndex] = module.id;
    state.slotActivation[module.slot][openIndex] = defaultActivationForModule(module);
  });
}

function bindEvents() {
  if (elements.fitShipImage && elements.fitShipCore) {
    elements.fitShipImage.addEventListener("load", () => {
      elements.fitShipCore.classList.add("has-image");
    });

    elements.fitShipImage.addEventListener("error", () => {
      const fallbackSrc = elements.fitShipImage.dataset.fallbackSrc || "";
      if (fallbackSrc && elements.fitShipImage.src !== fallbackSrc) {
        elements.fitShipImage.src = fallbackSrc;
        syncShipVisualizerImageState();
        return;
      }
      elements.fitShipCore.classList.remove("has-image");
    });

    syncShipVisualizerImageState();
  }

  elements.shipSelect.addEventListener("change", () => {
    const nextShipId = elements.shipSelect.value;
    if (!nextShipId || nextShipId === state.shipId) {
      return;
    }

    withStateUpdate(() => {
      resetFitForShip(nextShipId);
      state.selectedSavedFitId = "";
    });

    setMessage("Hull changed. Existing rack assignments cleared.", "warn");
  });

  elements.fitNameInput.addEventListener("input", () => {
    state.fitName = elements.fitNameInput.value;
    state.lastChangedAt = new Date();
    renderAll();
  });

  if (elements.fuelSelect) {
    elements.fuelSelect.addEventListener("change", () => {
      const nextFuel = fuelById(elements.fuelSelect.value);
      if (!nextFuel) {
        return;
      }
      state.fuelId = nextFuel.id;
      state.lastChangedAt = new Date();
      renderAll();
    });
  }

  if (elements.fuelUnitsInput) {
    elements.fuelUnitsInput.addEventListener("input", () => {
      const nextValue = Math.max(0, Math.round(toNumber(elements.fuelUnitsInput.value, 0)));
      state.fuelUnits = nextValue;
      state.lastChangedAt = new Date();
      renderAll();
    });
  }

  elements.newFitButton.addEventListener("click", () => {
    const currentShip = shipById(state.shipId);
    withStateUpdate(() => {
      resetFitForShip(currentShip.id);
      state.selectedSavedFitId = "";
    });
    setMessage("Started a new blank fit.", "ok");
  });

  elements.saveFitButton.addEventListener("click", () => {
    saveCurrentFit();
  });

  elements.exportFitButton.addEventListener("click", () => {
    exportActiveFit();
  });

  elements.importFitButton.addEventListener("click", () => {
    tryImportFit();
  });

  if (elements.authLoginButton) {
    elements.authLoginButton.addEventListener("click", () => {
      if (!state.auth.discordConfigured) {
        setMessage("Discord login is not configured on this server.", "warn");
        return;
      }
      window.location.href = "/auth/discord";
    });
  }

  if (elements.authLogoutButton) {
    elements.authLogoutButton.addEventListener("click", async () => {
      try {
        await fetchJsonApi("/auth/logout", {
          method: "POST",
        });
      } catch (error) {
        console.error(error);
      }

      state.auth.loading = false;
      state.auth.authenticated = false;
      state.auth.user = null;
      state.savedFits = [];
      state.selectedSavedFitId = "";
      setMessage("Signed out.", "ok");
      renderAll();
    });
  }

  if (elements.importCloseButton) {
    elements.importCloseButton.addEventListener("click", () => {
      closeImportModal();
    });
  }

  if (elements.importCancelButton) {
    elements.importCancelButton.addEventListener("click", () => {
      closeImportModal();
    });
  }

  if (elements.importApplyButton) {
    elements.importApplyButton.addEventListener("click", () => {
      applyImportFromModal();
    });
  }

  if (elements.importInput) {
    elements.importInput.addEventListener("keydown", (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
        event.preventDefault();
        applyImportFromModal();
      }
    });
  }

  if (elements.importModal) {
    elements.importModal.addEventListener("click", (event) => {
      if (event.target === elements.importModal) {
        closeImportModal();
      }
    });
  }

  if (elements.exportModeGroup) {
    elements.exportModeGroup.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }

      const modeButton = target.closest("[data-export-mode]");
      if (!modeButton) {
        return;
      }

      const nextMode = modeButton.getAttribute("data-export-mode");
      if (nextMode !== "fit" && nextMode !== "link") {
        return;
      }

      exportMode = nextMode;
      renderExportModalOutput();
    });
  }

  if (elements.exportCloseButton) {
    elements.exportCloseButton.addEventListener("click", () => {
      closeExportModal();
    });
  }

  if (elements.exportCancelButton) {
    elements.exportCancelButton.addEventListener("click", () => {
      closeExportModal();
    });
  }

  if (elements.exportCopyButton) {
    elements.exportCopyButton.addEventListener("click", () => {
      copyExportOutput();
    });
  }

  if (elements.exportModal) {
    elements.exportModal.addEventListener("click", (event) => {
      if (event.target === elements.exportModal) {
        closeExportModal();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && elements.importModal && !elements.importModal.classList.contains("hidden")) {
      closeImportModal();
      return;
    }
    if (event.key === "Escape" && elements.exportModal && !elements.exportModal.classList.contains("hidden")) {
      closeExportModal();
    }
  });

  elements.savedFitSelect.addEventListener("change", () => {
    state.selectedSavedFitId = elements.savedFitSelect.value;
    renderAll();
  });

  elements.loadFitButton.addEventListener("click", () => {
    loadSelectedSavedFit();
  });

  elements.deleteFitButton.addEventListener("click", () => {
    deleteSelectedSavedFit();
  });

  elements.clearAllSlotsButton.addEventListener("click", () => {
    const confirmed = window.confirm("Clear every rack slot on the active fit?");
    if (!confirmed) {
      return;
    }

    withStateUpdate(() => {
      const ship = shipById(state.shipId);
      state.slots = createEmptySlots(ship);
      state.slotActivation = createEmptySlotActivation(ship);
    });

    setMessage("All rack slots cleared.", "warn");
  });

  elements.rackGrid.addEventListener("change", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLSelectElement)) {
      return;
    }

    const slotType = target.getAttribute("data-slot-type");
    const slotIndex = toNumber(target.getAttribute("data-slot-index"), -1);

    if (!slotType || !SLOT_ORDER.includes(slotType)) {
      return;
    }

    if (slotIndex < 0 || slotIndex >= state.slots[slotType].length) {
      return;
    }

    const selectedModuleId = target.value || null;
    const selectedModule = selectedModuleId ? moduleById(selectedModuleId) : null;

    withStateUpdate(() => {
      state.slots[slotType][slotIndex] = selectedModuleId;
      state.slotActivation[slotType][slotIndex] = selectedModule ? defaultActivationForModule(selectedModule) : false;
    });
  });

  elements.rackGrid.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) {
      return;
    }

    const toggleButton = target.closest("[data-toggle-slot]");
    if (toggleButton) {
      const slotType = toggleButton.getAttribute("data-toggle-slot");
      const slotIndex = toNumber(toggleButton.getAttribute("data-slot-index"), -1);

      if (!slotType || !SLOT_ORDER.includes(slotType)) {
        return;
      }

      if (slotIndex < 0 || slotIndex >= state.slots[slotType].length) {
        return;
      }

      const module = moduleById(state.slots[slotType][slotIndex]);
      if (!isToggleableModule(module)) {
        return;
      }

      withStateUpdate(() => {
        state.slotActivation[slotType][slotIndex] = !Boolean(state.slotActivation[slotType][slotIndex]);
      });
      return;
    }

    const removeButton = target.closest("[data-remove-slot]");
    if (removeButton) {
      const slotType = removeButton.getAttribute("data-remove-slot");
      const slotIndex = toNumber(removeButton.getAttribute("data-slot-index"), -1);

      if (!slotType || !SLOT_ORDER.includes(slotType)) {
        return;
      }

      if (slotIndex < 0 || slotIndex >= state.slots[slotType].length) {
        return;
      }

      withStateUpdate(() => {
        state.slots[slotType][slotIndex] = null;
        state.slotActivation[slotType][slotIndex] = false;
      });
      return;
    }

    const clearRackButton = target.closest("[data-clear-rack]");
    if (clearRackButton) {
      const slotType = clearRackButton.getAttribute("data-clear-rack");
      if (!slotType || !SLOT_ORDER.includes(slotType)) {
        return;
      }

      withStateUpdate(() => {
        state.slots[slotType] = state.slots[slotType].map(() => null);
        state.slotActivation[slotType] = state.slotActivation[slotType].map(() => false);
      });
    }
  });

  elements.moduleFilterGroup.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) {
      return;
    }

    const filterButton = target.closest("[data-slot-filter]");
    if (!filterButton) {
      return;
    }

    const nextFilter = filterButton.getAttribute("data-slot-filter");
    if (!nextFilter || !SLOT_FILTER_ORDER.includes(nextFilter)) {
      return;
    }

    state.moduleFilter = nextFilter;
    renderAll();
  });

  elements.moduleSearchInput.addEventListener("input", () => {
    state.moduleSearch = elements.moduleSearchInput.value.trim();
    renderAll();
  });

  elements.moduleList.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) {
      return;
    }

    const button = target.closest("[data-fit-module]");
    if (!button) {
      return;
    }

    const moduleId = button.getAttribute("data-fit-module");
    if (!moduleId) {
      return;
    }

    quickFitModule(moduleId);
  });

  window.addEventListener("hashchange", () => {
    loadFitFromHashOnStart();
  });

  window.addEventListener("resize", () => {
    scheduleWorkspaceLayoutSync();
    renderFitVisualizer(calculateFitSnapshot());
  });

  window.addEventListener("load", () => {
    scheduleWorkspaceLayoutSync();
  });
}

function setupRevealObserver() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0 },
  );

  document.querySelectorAll(".reveal").forEach((node) => observer.observe(node));
}

function attachAsciiNoise(node, options = {}) {
  if (!node) {
    return;
  }

  const {
    charset = "01{}[]()<>/\\\\|=+-_*.:;",
    blankChance = 0.45,
    minCols = 40,
    minRows = 4,
    intervalMs = 190,
  } = options;

  const randomGlyph = () => (Math.random() < blankChance ? " " : charset[Math.floor(Math.random() * charset.length)]);

  const numberOr = (value, fallback) => (Number.isFinite(value) ? value : fallback);

  const computeGrid = (rect) => {
    const style = window.getComputedStyle(node);
    const fontSize = numberOr(parseFloat(style.fontSize), 10);
    const lineHeight = numberOr(parseFloat(style.lineHeight), fontSize * 1.15);
    const letterSpacing = numberOr(parseFloat(style.letterSpacing), 0);

    if (!attachAsciiNoise.measureCanvas) {
      attachAsciiNoise.measureCanvas = document.createElement("canvas");
    }

    const ctx = attachAsciiNoise.measureCanvas.getContext("2d");
    if (!ctx) {
      return {
        cols: minCols,
        rows: minRows,
      };
    }

    ctx.font = `${style.fontWeight} ${fontSize}px ${style.fontFamily}`;
    const glyphWidth = Math.max(1, ctx.measureText("0000000000").width / 10 + letterSpacing);

    const padX = numberOr(parseFloat(style.paddingLeft), 0) + numberOr(parseFloat(style.paddingRight), 0);
    const padY = numberOr(parseFloat(style.paddingTop), 0) + numberOr(parseFloat(style.paddingBottom), 0);

    const cols = Math.max(minCols, Math.ceil((rect.width - padX) / glyphWidth) + 3);
    const rows = Math.max(minRows, Math.ceil((rect.height - padY) / lineHeight) + 1);

    return { cols, rows };
  };

  const drawAscii = () => {
    const rect = node.getBoundingClientRect();
    const { cols, rows } = computeGrid(rect);
    let frame = "";

    for (let row = 0; row < rows; row += 1) {
      let line = "";
      for (let col = 0; col < cols; col += 1) {
        line += randomGlyph();
      }
      frame += line + (row < rows - 1 ? "\n" : "");
    }

    node.textContent = frame;
  };

  drawAscii();
  window.setInterval(drawAscii, intervalMs);
  window.addEventListener("resize", drawAscii);
}

function setupAsciiNoise() {
  attachAsciiNoise(document.querySelector(".topbar-ascii"), {
    blankChance: 0.45,
    minCols: 40,
    minRows: 4,
    intervalMs: 190,
  });

  document.querySelectorAll(".metric-ascii-layer").forEach((node) => {
    attachAsciiNoise(node, {
      blankChance: 0.5,
      minCols: 24,
      minRows: 7,
      intervalMs: 260,
    });
  });

  attachAsciiNoise(document.querySelector(".footer-ascii"), {
    blankChance: 0.52,
    minCols: 56,
    minRows: 4,
    intervalMs: 230,
  });

  attachAsciiNoise(document.querySelector(".snapshot-ascii"), {
    blankChance: 0.5,
    minCols: 34,
    minRows: 14,
    intervalMs: 210,
  });
}

async function initState() {
  await refreshAuthState();
  const firstShip = SHIPS[0];
  if (!firstShip) {
    state.shipId = "";
    state.fitName = "";
    state.slots = { high: [], mid: [], low: [], engine: [] };
    state.slotActivation = { high: [], mid: [], low: [], engine: [] };
    state.fuelId = FUELS[0]?.id || "";
    state.fuelUnits = 0;
    state.lastChangedAt = new Date();
    return;
  }

  state.shipId = firstShip.id;
  state.fitName = `${firstShip.name} Fit`;
  state.slots = createEmptySlots(firstShip);
  state.slotActivation = createEmptySlotActivation(firstShip);
  state.fuelId = fuelById(state.fuelId)?.id || FUELS[0]?.id || "";
  state.fuelUnits = Math.max(0, Math.round(toNumber(state.fuelUnits, 0)));
  state.lastChangedAt = new Date();

  renderShipSelect();

  try {
    await refreshSavedFitsFromServer();
  } catch {
    setMessage("Unable to load account-saved fits.", "warn", 5200);
  }

  if (!loadFitFromHashOnStart() && state.savedFits.length > 0) {
    state.selectedSavedFitId = state.savedFits[0].id;
  }
}

function startMessageTicker() {
  window.setInterval(() => {
    if (!state.message.text) {
      return;
    }
    renderMessage();
  }, 400);
}

async function init() {
  const [catalogResult] = await Promise.all([loadCatalogFromApi(), loadVisualCatalogs()]);
  state.catalogSource = catalogResult.source;

  await initState();
  bindEvents();
  setupRevealObserver();
  setupAsciiNoise();
  startMessageTicker();

  if (catalogResult.ok) {
    setMessage(
      `Live catalog synced (${catalogResult.source}): ${catalogResult.ships} hulls, ${catalogResult.modules} modules.`,
      "ok",
      5400,
    );
  } else {
    setMessage(
      `Live catalog unavailable. Using bundled fallback data (${catalogResult.ships} hulls, ${catalogResult.modules} modules).`,
      "warn",
      6000,
    );
  }

  renderAll();
}

init().catch((error) => {
  console.error("Fitting app failed to initialize:", error);
});
