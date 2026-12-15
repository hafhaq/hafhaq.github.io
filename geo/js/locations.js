// Curated 320-location global atlas organized into 37 packs across 4 categories
import { AMERICAS_LOCATIONS } from './data/locations-americas.js';
import { EUROPE_LOCATIONS } from './data/locations-europe.js';
import { WORLD_EAST_LOCATIONS } from './data/locations-world-east.js';

export const LOCATIONS = [
  ...AMERICAS_LOCATIONS,
  ...EUROPE_LOCATIONS,
  ...WORLD_EAST_LOCATIONS
];

export const PACK_CATEGORIES = [
  { id: 'all', label: 'All Packs' },
  { id: 'global', label: 'Global & Classic' },
  { id: 'regions', label: 'Regions' },
  { id: 'countries', label: 'Countries' },
  { id: 'themes', label: 'Themes & Vibes' }
];

const WESTERN_EUROPE_COUNTRIES = new Set([
  'United Kingdom',
  'Ireland',
  'France',
  'Belgium',
  'Luxembourg',
  'Netherlands',
  'Germany',
  'Switzerland',
  'Austria'
]);

const NORDIC_COUNTRIES = new Set([
  'Norway',
  'Sweden',
  'Denmark',
  'Finland',
  'Iceland'
]);

const EASTERN_EUROPE_COUNTRIES = new Set([
  'Czechia',
  'Poland',
  'Hungary',
  'Croatia',
  'Romania',
  'Slovakia',
  'Slovenia',
  'Estonia',
  'Latvia',
  'Lithuania',
  'Bulgaria',
  'Serbia'
]);

const LATIN_AMERICA_EXTRA = new Set([
  'Mexico',
  'Costa Rica',
  'Panama',
  'Puerto Rico',
  'Dominican Republic',
  'Guatemala'
]);

const EAST_ASIA_COUNTRIES = new Set(['Japan', 'South Korea', 'Taiwan', 'Hong Kong']);
const SE_ASIA_COUNTRIES = new Set([
  'Singapore',
  'Thailand',
  'Malaysia',
  'Indonesia',
  'Vietnam',
  'Philippines',
  'Cambodia'
]);

const LEFT_HAND_DRIVE_COUNTRIES = new Set([
  'United Kingdom',
  'Ireland',
  'Malta',
  'Japan',
  'Hong Kong',
  'Singapore',
  'Malaysia',
  'Thailand',
  'Indonesia',
  'India',
  'Sri Lanka',
  'South Africa',
  'Kenya',
  'Botswana',
  'Uganda',
  'Australia',
  'New Zealand'
]);

const hasTag = (loc, tag) => Array.isArray(loc.tags) && loc.tags.includes(tag);

export const PACKS = [
  // ==================== GLOBAL & CLASSIC (6) ====================
  {
    id: 'world',
    category: 'global',
    name: 'World Explorer',
    subtitle: 'Balanced global tour across all 6 continents',
    icon: '🌍',
    filter: () => true
  },
  {
    id: 'landmarks',
    category: 'global',
    name: 'Iconic Landmarks',
    subtitle: 'Famous monuments, skylines & squares',
    icon: '🏛️',
    filter: (loc) => hasTag(loc, 'landmarks')
  },
  {
    id: 'streets',
    category: 'global',
    name: 'Everyday Streets',
    subtitle: 'Authentic avenues, towns & scenic roads',
    icon: '🛣️',
    filter: (loc) => hasTag(loc, 'streets')
  },
  {
    id: 'capitals',
    category: 'global',
    name: 'World Capitals',
    subtitle: 'Seats of government & capital boulevards',
    icon: '👑',
    filter: (loc) => hasTag(loc, 'capitals')
  },
  {
    id: 'unesco',
    category: 'global',
    name: 'Historic Old Towns & UNESCO',
    subtitle: 'Heritage quarters, citadels & ancient sites',
    icon: '🏺',
    filter: (loc) => hasTag(loc, 'unesco')
  },
  {
    id: 'megacities',
    category: 'global',
    name: 'Neon & Megacities',
    subtitle: 'Bustling urban canyons & skyline crossroads',
    icon: '🌆',
    filter: (loc) => hasTag(loc, 'megacities')
  },

  // ==================== REGIONS (10) ====================
  {
    id: 'north_america',
    category: 'regions',
    name: 'North America',
    subtitle: 'USA, Canada, Mexico, Central & Caribbean',
    icon: '🗽',
    filter: (loc) => loc.region === 'North America'
  },
  {
    id: 'south_america',
    category: 'regions',
    name: 'South America',
    subtitle: 'Andes, Patagonia, Rio & coastal capitals',
    icon: '🦙',
    filter: (loc) => loc.region === 'South America'
  },
  {
    id: 'americas_europe',
    category: 'regions',
    name: 'Americas & Europe',
    subtitle: 'North & South America plus 29 European nations',
    icon: '🧭',
    filter: (loc) => ['North America', 'South America', 'Europe'].includes(loc.region)
  },
  {
    id: 'europe_all',
    category: 'regions',
    name: 'All of Europe',
    subtitle: 'Atlantic cliffs to Baltic cobbles & Aegean islands',
    icon: '🏰',
    filter: (loc) => loc.region === 'Europe'
  },
  {
    id: 'western_europe',
    category: 'regions',
    name: 'Western & Alpine Europe',
    subtitle: 'UK, France, Benelux, Germany, Switzerland & Austria',
    icon: '🥨',
    filter: (loc) => WESTERN_EUROPE_COUNTRIES.has(loc.country)
  },
  {
    id: 'mediterranean',
    category: 'regions',
    name: 'Mediterranean Coast',
    subtitle: 'Sun-washed harbors from Lisbon to Istanbul & Tunis',
    icon: '🫒',
    filter: (loc) => hasTag(loc, 'mediterranean')
  },
  {
    id: 'nordics',
    category: 'regions',
    name: 'Nordics & Arctic',
    subtitle: 'Iceland, Norway, Sweden, Denmark & Finland',
    icon: '❄️',
    filter: (loc) => NORDIC_COUNTRIES.has(loc.country)
  },
  {
    id: 'eastern_europe',
    category: 'regions',
    name: 'Central & Eastern Europe',
    subtitle: 'Prague, Kraków, Budapest, Baltics & Balkans',
    icon: '⛪',
    filter: (loc) => EASTERN_EUROPE_COUNTRIES.has(loc.country)
  },
  {
    id: 'asia_all',
    category: 'regions',
    name: 'All of Asia',
    subtitle: 'Tokyo to Istanbul, Singapore, India & Jordan',
    icon: '🏮',
    filter: (loc) => loc.region === 'Asia'
  },
  {
    id: 'asia_africa_oceania',
    category: 'regions',
    name: 'Asia, Africa & Oceania',
    subtitle: 'Eastern Hemisphere cities, deserts & coasts',
    icon: '🌅',
    filter: (loc) => ['Asia', 'Africa', 'Oceania'].includes(loc.region)
  },

  // ==================== COUNTRIES (13) ====================
  {
    id: 'usa',
    category: 'countries',
    name: 'United States',
    subtitle: 'Coast-to-coast skylines, canyons & small towns',
    icon: '🇺🇸',
    filter: (loc) => loc.country === 'United States'
  },
  {
    id: 'canada',
    category: 'countries',
    name: 'Canada',
    subtitle: 'Atlantic lighthouses, Quebec cobbles & Rockies',
    icon: '🇨🇦',
    filter: (loc) => loc.country === 'Canada'
  },
  {
    id: 'latin_america',
    category: 'countries',
    name: 'Latin America',
    subtitle: 'Mexico, Central America, Caribbean & Andes',
    icon: '🌮',
    filter: (loc) => loc.region === 'South America' || LATIN_AMERICA_EXTRA.has(loc.country)
  },
  {
    id: 'uk_ireland',
    category: 'countries',
    name: 'UK & Ireland',
    subtitle: 'London, Edinburgh, Skye, Oxford & Wild Atlantic',
    icon: '🇬🇧',
    filter: (loc) => loc.country === 'United Kingdom' || loc.country === 'Ireland'
  },
  {
    id: 'france',
    category: 'countries',
    name: 'France',
    subtitle: 'Paris boulevards, Riviera coasts & Alpine peaks',
    icon: '🇫🇷',
    filter: (loc) => loc.country === 'France'
  },
  {
    id: 'italy',
    category: 'countries',
    name: 'Italy',
    subtitle: 'Rome ruins, Venetian canals, Dolomites & Sicily',
    icon: '🇮🇹',
    filter: (loc) => loc.country === 'Italy'
  },
  {
    id: 'spain_portugal',
    category: 'countries',
    name: 'Spain & Portugal',
    subtitle: 'Iberian plazas, Moorish alleys & Azores islands',
    icon: '🇪🇸',
    filter: (loc) => loc.country === 'Spain' || loc.country === 'Portugal'
  },
  {
    id: 'japan',
    category: 'countries',
    name: 'Japan',
    subtitle: 'Tokyo neon, Kyoto alleys, Alps & Mount Fuji',
    icon: '🇯🇵',
    filter: (loc) => loc.country === 'Japan'
  },
  {
    id: 'east_asia',
    category: 'countries',
    name: 'East Asia',
    subtitle: 'Japan, South Korea, Taiwan & Hong Kong',
    icon: '🗾',
    filter: (loc) => EAST_ASIA_COUNTRIES.has(loc.country)
  },
  {
    id: 'southeast_asia',
    category: 'countries',
    name: 'Southeast Asia',
    subtitle: 'Singapore, Thailand, Malaysia, Bali & Vietnam',
    icon: '🌴',
    filter: (loc) => SE_ASIA_COUNTRIES.has(loc.country)
  },
  {
    id: 'middle_east_islamic',
    category: 'countries',
    name: 'Middle East & Islamic Heritage',
    subtitle: 'Dubai, Doha, Petra, Istanbul, Granada & more',
    icon: '🕌',
    filter: (loc) => hasTag(loc, 'middle_east_islamic')
  },
  {
    id: 'africa',
    category: 'countries',
    name: 'Africa',
    subtitle: 'Cape Town, Nairobi, Dakar, Accra, Tunis & Kigali',
    icon: '🌍',
    filter: (loc) => loc.region === 'Africa'
  },
  {
    id: 'australia_nz',
    category: 'countries',
    name: 'Australia & New Zealand',
    subtitle: 'Harbour icons, Great Ocean Road & Southern Alps',
    icon: '🦘',
    filter: (loc) => loc.region === 'Oceania'
  },

  // ==================== THEMES & VIBES (8) ====================
  {
    id: 'beaches_islands',
    category: 'themes',
    name: 'Beaches & Islands',
    subtitle: 'Tropical coves, surf towns & island harbors',
    icon: '🏖️',
    filter: (loc) => hasTag(loc, 'beaches_islands')
  },
  {
    id: 'mountains_alpine',
    category: 'themes',
    name: 'Mountains & Alpine',
    subtitle: 'Glacial valleys, volcanoes & sky-high passes',
    icon: '🏔️',
    filter: (loc) => hasTag(loc, 'mountains_alpine')
  },
  {
    id: 'bridges_waterfronts',
    category: 'themes',
    name: 'Bridges & Waterfronts',
    subtitle: 'Iconic spans, river quays & historic canals',
    icon: '🌉',
    filter: (loc) => hasTag(loc, 'bridges_waterfronts')
  },
  {
    id: 'colorful_streets',
    category: 'themes',
    name: 'Colorful Streets',
    subtitle: 'Painted facades, murals & rainbow alleys',
    icon: '🎨',
    filter: (loc) => hasTag(loc, 'colorful_streets')
  },
  {
    id: 'deserts_canyons',
    category: 'themes',
    name: 'Deserts & Canyons',
    subtitle: 'Red-rock monoliths, salt flats & sandstone gorges',
    icon: '🏜️',
    filter: (loc) => hasTag(loc, 'deserts_canyons')
  },
  {
    id: 'stadiums_universities',
    category: 'themes',
    name: 'Stadiums & Campuses',
    subtitle: 'Historic universities & legendary sports venues',
    icon: '🏟️',
    filter: (loc) => hasTag(loc, 'stadiums_universities')
  },
  {
    id: 'left_hand_drive',
    category: 'themes',
    name: 'Left-Hand Traffic',
    subtitle: 'All roads driving on the left across 5 continents',
    icon: '🚗',
    filter: (loc) => LEFT_HAND_DRIVE_COUNTRIES.has(loc.country)
  },
  {
    id: 'family_easy',
    category: 'themes',
    name: 'Family Friendly (Easy)',
    subtitle: 'World-famous recognizable sights great for all ages',
    icon: '👨‍👩‍👧‍👦',
    filter: (loc) => hasTag(loc, 'family_easy')
  }
];

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildStreetViewUrl(loc) {
  const heading = Number.isFinite(Number(loc.heading)) ? Number(loc.heading) : 0;
  const panoParam = loc.panoId ? `&panoid=${encodeURIComponent(loc.panoId)}` : '';
  return `https://maps.google.com/maps?layer=c&cbll=${loc.lat},${loc.lng}${panoParam}&cbp=12,${heading},0,0,0&output=svembed`;
}

export function getPackLocations(packId = 'world') {
  const pack = PACKS.find((p) => p.id === packId);
  if (!pack || typeof pack.filter !== 'function') return [...LOCATIONS];
  const filtered = LOCATIONS.filter(pack.filter);
  return filtered.length > 0 ? filtered : [...LOCATIONS];
}

export function getPackCount(packId = 'world') {
  return getPackLocations(packId).length;
}

export function pickRoundLocations(packId = 'world', count = 8, usedIds = new Set()) {
  const pool = getPackLocations(packId);
  const unused = pool.filter((loc) => !usedIds.has(loc.id));
  const candidates =
    unused.length >= count
      ? unused
      : [...unused, ...shuffle(pool.filter((loc) => usedIds.has(loc.id)))];

  // Stratify across geographic regions (or countries when single-region) so rounds vary nicely
  const useCountryBuckets = new Set(candidates.map((c) => c.region)).size <= 2;
  const byBucket = new Map();
  for (const loc of candidates) {
    const key = useCountryBuckets ? loc.country : loc.region;
    if (!byBucket.has(key)) byBucket.set(key, []);
    byBucket.get(key).push(loc);
  }

  const buckets = shuffle(
    Array.from(byBucket.values()).map((items) => shuffle(items))
  );

  const picked = [];
  const pickedIds = new Set();
  let pass = 0;

  while (picked.length < count && pass < 50) {
    let addedInPass = false;
    for (const bucket of buckets) {
      if (picked.length >= count) break;
      if (bucket.length > 0) {
        const next = bucket.shift();
        if (!pickedIds.has(next.id)) {
          picked.push(next);
          pickedIds.add(next.id);
          addedInPass = true;
        }
      }
    }
    if (!addedInPass) break;
    pass++;
  }

  if (picked.length < count) {
    for (const loc of shuffle(pool)) {
      if (picked.length >= count) break;
      if (!pickedIds.has(loc.id)) {
        picked.push(loc);
        pickedIds.add(loc.id);
      }
    }
  }

  return shuffle(picked);
}
