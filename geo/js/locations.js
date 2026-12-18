// Curated global & Greater Toronto Area atlas organized into 69 packs across 5 categories
import { AMERICAS_LOCATIONS } from './data/locations-americas.js';
import { EUROPE_LOCATIONS } from './data/locations-europe.js';
import { WORLD_EAST_LOCATIONS } from './data/locations-world-east.js';
import { GTA_TORONTO_LOCATIONS } from './data/locations-gta-toronto.js';
import { GTA_SUBURBS_LOCATIONS } from './data/locations-gta-suburbs.js';

export const LOCATIONS = [
  ...AMERICAS_LOCATIONS,
  ...EUROPE_LOCATIONS,
  ...WORLD_EAST_LOCATIONS
];

export const GTA_LOCATIONS = [
  ...GTA_TORONTO_LOCATIONS,
  ...GTA_SUBURBS_LOCATIONS
];

export const ALL_LOCATIONS = [
  ...LOCATIONS,
  ...GTA_LOCATIONS
];

export const PACK_CATEGORIES = [
  { id: 'all', label: 'All Packs' },
  { id: 'gta', label: '🍁 Greater Toronto Area' },
  { id: 'global', label: 'Global & Classic' },
  { id: 'regions', label: 'Regions' },
  { id: 'countries', label: 'Countries' },
  { id: 'themes', label: 'Themes & Vibes' }
];

export const GTA_SUBCATEGORIES = [
  { id: 'all', label: 'All GTA' },
  { id: 'gta_regions', label: 'Regions' },
  { id: 'gta_toronto', label: 'Toronto' },
  { id: 'gta_cities', label: '905 Cities' },
  { id: 'gta_themes', label: 'Local Vibes' }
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
  },

  // ==================== GREATER TORONTO AREA: REGIONS (6) ====================
  {
    id: 'gta_all',
    category: 'gta',
    pool: 'gta',
    gtaGroup: 'gta_regions',
    name: 'All Greater Toronto Area',
    subtitle: 'Full 416 + 905 tour across Toronto, Peel, York, Halton & Durham',
    icon: '🍁',
    scoreScaleKm: 18,
    perfectKm: 0.05,
    mapView: { center: [43.715, -79.41], zoom: 9, resetLabel: '🍁 GTA' },
    filter: () => true
  },
  {
    id: 'gta_toronto_city',
    category: 'gta',
    pool: 'gta',
    gtaGroup: 'gta_regions',
    name: 'City of Toronto (416)',
    subtitle: 'Downtown skylines, streetcar villages, Scarborough Bluffs & Etobicoke',
    icon: '🏙️',
    scoreScaleKm: 9,
    perfectKm: 0.04,
    mapView: { center: [43.70, -79.38], zoom: 11, resetLabel: '🏙️ Toronto' },
    filter: (loc) => loc.gtaRegion === 'Toronto'
  },
  {
    id: 'gta_peel',
    category: 'gta',
    pool: 'gta',
    gtaGroup: 'gta_regions',
    name: 'Peel Region',
    subtitle: 'Mississauga, Brampton & Caledon Escarpment hills',
    icon: '✈️',
    scoreScaleKm: 14,
    perfectKm: 0.05,
    mapView: { center: [43.69, -79.77], zoom: 10, resetLabel: '✈️ Peel' },
    filter: (loc) => loc.gtaRegion === 'Peel'
  },
  {
    id: 'gta_york',
    category: 'gta',
    pool: 'gta',
    gtaGroup: 'gta_regions',
    name: 'York Region',
    subtitle: 'Markham, Vaughan, Richmond Hill, Aurora & Newmarket',
    icon: '🏞️',
    scoreScaleKm: 14,
    perfectKm: 0.05,
    mapView: { center: [43.91, -79.43], zoom: 10, resetLabel: '🏞️ York' },
    filter: (loc) => loc.gtaRegion === 'York'
  },
  {
    id: 'gta_halton',
    category: 'gta',
    pool: 'gta',
    gtaGroup: 'gta_regions',
    name: 'Halton Region',
    subtitle: 'Oakville harbours, Burlington Skyway, Milton & Halton Hills',
    icon: '⛵',
    scoreScaleKm: 14,
    perfectKm: 0.05,
    mapView: { center: [43.47, -79.82], zoom: 10, resetLabel: '⛵ Halton' },
    filter: (loc) => loc.gtaRegion === 'Halton'
  },
  {
    id: 'gta_durham',
    category: 'gta',
    pool: 'gta',
    gtaGroup: 'gta_regions',
    name: 'Durham Region',
    subtitle: 'Pickering, Ajax, Whitby, Oshawa & Bowmanville shores',
    icon: '🌅',
    scoreScaleKm: 14,
    perfectKm: 0.05,
    mapView: { center: [43.88, -78.89], zoom: 10, resetLabel: '🌅 Durham' },
    filter: (loc) => loc.gtaRegion === 'Durham'
  },

  // ==================== GREATER TORONTO AREA: TORONTO (10) ====================
  {
    id: 'gta_downtown_core',
    category: 'gta',
    pool: 'gta',
    gtaGroup: 'gta_toronto',
    name: 'Downtown Toronto & Financial Core',
    subtitle: 'Nathan Phillips Square, Bay & King canyons, Union & St. Lawrence',
    icon: '🏢',
    scoreScaleKm: 3,
    perfectKm: 0.03,
    mapView: { center: [43.650, -79.383], zoom: 14, resetLabel: '🏢 Downtown' },
    filter: (loc) => hasTag(loc, 'downtown_core')
  },
  {
    id: 'gta_waterfront_harbour',
    category: 'gta',
    pool: 'gta',
    gtaGroup: 'gta_toronto',
    name: 'Toronto Waterfront & Harbours',
    subtitle: 'Queens Quay streetcars, Sugar Beach, Polson Pier & Scarborough Bluffs',
    icon: '⚓',
    scoreScaleKm: 8,
    perfectKm: 0.04,
    mapView: { center: [43.660, -79.380], zoom: 12, resetLabel: '⚓ Waterfront' },
    filter: (loc) => hasTag(loc, 'to_waterfront')
  },
  {
    id: 'gta_west_end',
    category: 'gta',
    pool: 'gta',
    gtaGroup: 'gta_toronto',
    name: 'West End & High Park',
    subtitle: 'High Park oaks, Kensington Market, Roncesvalles, Ossington & Liberty Village',
    icon: '🍂',
    scoreScaleKm: 4.5,
    perfectKm: 0.03,
    mapView: { center: [43.649, -79.435], zoom: 13, resetLabel: '🍂 West End' },
    filter: (loc) => hasTag(loc, 'west_end')
  },
  {
    id: 'gta_east_end',
    category: 'gta',
    pool: 'gta',
    gtaGroup: 'gta_toronto',
    name: 'East End, Distillery & The Beaches',
    subtitle: 'Distillery brickwork, Greektown Danforth, Leslieville & Kew Gardens',
    icon: '🚋',
    scoreScaleKm: 4.5,
    perfectKm: 0.03,
    mapView: { center: [43.666, -79.335], zoom: 13, resetLabel: '🚋 East End' },
    filter: (loc) => hasTag(loc, 'east_end')
  },
  {
    id: 'gta_midtown_uptown',
    category: 'gta',
    pool: 'gta',
    gtaGroup: 'gta_toronto',
    name: 'Midtown, Yorkville & Casa Loma',
    subtitle: 'U of T, ROM Crystal, Casa Loma turrets, Yonge & Eglinton & Rosedale',
    icon: '🏰',
    scoreScaleKm: 4.5,
    perfectKm: 0.03,
    mapView: { center: [43.688, -79.397], zoom: 13, resetLabel: '🏰 Midtown' },
    filter: (loc) => hasTag(loc, 'midtown_uptown')
  },
  {
    id: 'gta_scarborough',
    category: 'gta',
    pool: 'gta',
    gtaGroup: 'gta_toronto',
    name: 'Scarborough & Rouge Park',
    subtitle: 'Dramatic lakeside Bluffs, Guild Park sculptures, UTSC & Toronto Zoo',
    icon: '⛰️',
    scoreScaleKm: 6.5,
    perfectKm: 0.04,
    mapView: { center: [43.760, -79.225], zoom: 12, resetLabel: '⛰️ Scarborough' },
    filter: (loc) => hasTag(loc, 'scarborough')
  },
  {
    id: 'gta_north_york',
    category: 'gta',
    pool: 'gta',
    gtaGroup: 'gta_toronto',
    name: 'North York & Yonge Corridor',
    subtitle: 'Mel Lastman Square, Aga Khan Museum, Edwards Gardens & York University',
    icon: '🕌',
    scoreScaleKm: 6.5,
    perfectKm: 0.04,
    mapView: { center: [43.755, -79.415], zoom: 12, resetLabel: '🕌 North York' },
    filter: (loc) => hasTag(loc, 'north_york')
  },
  {
    id: 'gta_etobicoke',
    category: 'gta',
    pool: 'gta',
    gtaGroup: 'gta_toronto',
    name: 'Etobicoke & Humber Lakeshore',
    subtitle: 'Humber Bay Towers, Old Mill stone bridges, Mimico & Islington Murals',
    icon: '🌉',
    scoreScaleKm: 6.5,
    perfectKm: 0.04,
    mapView: { center: [43.655, -79.535], zoom: 12, resetLabel: '🌉 Etobicoke' },
    filter: (loc) => hasTag(loc, 'etobicoke')
  },
  {
    id: 'gta_york_eastyork',
    category: 'gta',
    pool: 'gta',
    gtaGroup: 'gta_toronto',
    name: 'York & East York Neighborhoods',
    subtitle: 'Corso Italia, Little Jamaica, Weston Village, Leaside & Todmorden Mills',
    icon: '🌳',
    scoreScaleKm: 6.5,
    perfectKm: 0.04,
    mapView: { center: [43.692, -79.395], zoom: 12, resetLabel: '🌳 York & EY' },
    filter: (loc) => hasTag(loc, 'york_eastyork')
  },
  {
    id: 'gta_cultural_villages',
    category: 'gta',
    pool: 'gta',
    gtaGroup: 'gta_toronto',
    name: 'Toronto Cultural Enclaves',
    subtitle: 'Chinatown, Little Italy, Koreatown, Little India, Greektown & more',
    icon: '🏮',
    scoreScaleKm: 7,
    perfectKm: 0.04,
    mapView: { center: [43.675, -79.395], zoom: 12, resetLabel: '🏮 Villages' },
    filter: (loc) => hasTag(loc, 'cultural_villages')
  },

  // ==================== GREATER TORONTO AREA: 905 CITIES (9) ====================
  {
    id: 'gta_mississauga',
    category: 'gta',
    pool: 'gta',
    gtaGroup: 'gta_cities',
    name: 'Mississauga & Port Credit',
    subtitle: 'Celebration Square, Absolute Towers, Streetsville, UTM & Credit River shores',
    icon: '🗼',
    scoreScaleKm: 6.5,
    perfectKm: 0.04,
    mapView: { center: [43.585, -79.640], zoom: 12, resetLabel: '🗼 Mississauga' },
    filter: (loc) => loc.municipality === 'Mississauga'
  },
  {
    id: 'gta_brampton',
    category: 'gta',
    pool: 'gta',
    gtaGroup: 'gta_cities',
    name: 'Brampton & Flower City',
    subtitle: 'Gage Park, Four Corners clock, Chinguacousy, PAMA & Mount Pleasant GO',
    icon: '🌷',
    scoreScaleKm: 6.5,
    perfectKm: 0.04,
    mapView: { center: [43.705, -79.755], zoom: 12, resetLabel: '🌷 Brampton' },
    filter: (loc) => loc.municipality === 'Brampton'
  },
  {
    id: 'gta_markham',
    category: 'gta',
    pool: 'gta',
    gtaGroup: 'gta_cities',
    name: 'Markham & Unionville',
    subtitle: 'Unionville boardwalks, Toogood Pond, Pacific Mall, Downtown & Cathedraltown',
    icon: '🧧',
    scoreScaleKm: 6,
    perfectKm: 0.04,
    mapView: { center: [43.865, -79.305], zoom: 12, resetLabel: '🧧 Markham' },
    filter: (loc) => loc.municipality === 'Markham'
  },
  {
    id: 'gta_vaughan',
    category: 'gta',
    pool: 'gta',
    gtaGroup: 'gta_cities',
    name: 'Vaughan, Woodbridge & Kleinburg',
    subtitle: 'McMichael Gallery, Kleinburg Main St, Wonderland, VMC & Old Woodbridge',
    icon: '🎢',
    scoreScaleKm: 6.5,
    perfectKm: 0.04,
    mapView: { center: [43.825, -79.555], zoom: 12, resetLabel: '🎢 Vaughan' },
    filter: (loc) => loc.municipality === 'Vaughan'
  },
  {
    id: 'gta_richmond_hill_north',
    category: 'gta',
    pool: 'gta',
    gtaGroup: 'gta_cities',
    name: 'Richmond Hill, Aurora & Newmarket',
    subtitle: 'Lake Wilcox, Dunlap Observatory, Main St Newmarket, Stouffville & King',
    icon: '🔭',
    scoreScaleKm: 11,
    perfectKm: 0.04,
    mapView: { center: [43.960, -79.450], zoom: 11, resetLabel: '🔭 North York Reg' },
    filter: (loc) =>
      ['Richmond Hill', 'Aurora', 'Newmarket', 'Whitchurch-Stouffville', 'King'].includes(
        loc.municipality
      )
  },
  {
    id: 'gta_oakville',
    category: 'gta',
    pool: 'gta',
    gtaGroup: 'gta_cities',
    name: 'Oakville & Bronte Harbour',
    subtitle: 'Old Oakville Lakeshore, Pier Lighthouse, Bronte Waterfront & Glen Abbey',
    icon: '🛥️',
    scoreScaleKm: 5.5,
    perfectKm: 0.04,
    mapView: { center: [43.445, -79.690], zoom: 12, resetLabel: '🛥️ Oakville' },
    filter: (loc) => loc.municipality === 'Oakville'
  },
  {
    id: 'gta_burlington_milton',
    category: 'gta',
    pool: 'gta',
    gtaGroup: 'gta_cities',
    name: 'Burlington, Milton & Halton Hills',
    subtitle: 'Brant St Pier, Skyway Lift Bridge, RBG, Kelso Cliffs & Georgetown',
    icon: '🪜',
    scoreScaleKm: 11,
    perfectKm: 0.04,
    mapView: { center: [43.465, -79.885], zoom: 11, resetLabel: '🪜 West Halton' },
    filter: (loc) => ['Burlington', 'Milton', 'Halton Hills'].includes(loc.municipality)
  },
  {
    id: 'gta_pickering_ajax',
    category: 'gta',
    pool: 'gta',
    gtaGroup: 'gta_cities',
    name: 'Pickering & Ajax Waterfront',
    subtitle: 'Frenchman’s Bay Nautical Village, Whitevale, Pickering Village & Rotary Park',
    icon: '🌊',
    scoreScaleKm: 6,
    perfectKm: 0.04,
    mapView: { center: [43.845, -79.060], zoom: 12, resetLabel: '🌊 Pick & Ajax' },
    filter: (loc) => ['Pickering', 'Ajax'].includes(loc.municipality)
  },
  {
    id: 'gta_oshawa_whitby',
    category: 'gta',
    pool: 'gta',
    gtaGroup: 'gta_cities',
    name: 'Oshawa, Whitby & Clarington',
    subtitle: 'Parkwood Estate, Port Whitby Marina, Jubilee Pavilion & Historic Bowmanville',
    icon: '🏛️',
    scoreScaleKm: 9,
    perfectKm: 0.04,
    mapView: { center: [43.890, -78.840], zoom: 11, resetLabel: '🏛️ East Durham' },
    filter: (loc) => ['Oshawa', 'Whitby', 'Clarington'].includes(loc.municipality)
  },

  // ==================== GREATER TORONTO AREA: LOCAL VIBES (7) ====================
  {
    id: 'gta_lake_ontario',
    category: 'gta',
    pool: 'gta',
    gtaGroup: 'gta_themes',
    name: 'Lake Ontario Shoreline Tour',
    subtitle: 'Lighthouses, piers, beaches & bluffs from Burlington to Bowmanville',
    icon: '🏖️',
    scoreScaleKm: 20,
    perfectKm: 0.05,
    mapView: { center: [43.62, -79.36], zoom: 10, resetLabel: '🏖️ Lakeshore' },
    filter: (loc) => hasTag(loc, 'gta_lake')
  },
  {
    id: 'gta_parks_trails',
    category: 'gta',
    pool: 'gta',
    gtaGroup: 'gta_themes',
    name: 'Parks, Ravines & Greenbelt',
    subtitle: 'High Park, Rouge National Park, Edwards Gardens, RBG & Escarpment woods',
    icon: '🌲',
    scoreScaleKm: 18,
    perfectKm: 0.05,
    mapView: { center: [43.71, -79.42], zoom: 10, resetLabel: '🌲 GTA Parks' },
    filter: (loc) => hasTag(loc, 'gta_parks')
  },
  {
    id: 'gta_heritage_mainstreets',
    category: 'gta',
    pool: 'gta',
    gtaGroup: 'gta_themes',
    name: 'Historic Main Streets & Villages',
    subtitle: 'Unionville, Kleinburg, Streetsville, Newmarket, Oakville & Distillery cobbles',
    icon: '🕰️',
    scoreScaleKm: 18,
    perfectKm: 0.05,
    mapView: { center: [43.71, -79.42], zoom: 10, resetLabel: '🕰️ Main Sts' },
    filter: (loc) => hasTag(loc, 'gta_heritage')
  },
  {
    id: 'gta_transit_highways',
    category: 'gta',
    pool: 'gta',
    gtaGroup: 'gta_themes',
    name: 'TTC, GO Transit & Viva Corridors',
    subtitle: 'Subway hubs, streetcar diamonds, GO skybridges & Pearson Airport views',
    icon: '🚆',
    scoreScaleKm: 18,
    perfectKm: 0.05,
    mapView: { center: [43.70, -79.41], zoom: 10, resetLabel: '🚆 Transit' },
    filter: (loc) => hasTag(loc, 'gta_transit')
  },
  {
    id: 'gta_campuses_stadiums',
    category: 'gta',
    pool: 'gta',
    gtaGroup: 'gta_themes',
    name: 'Campuses, Arenas & Museums',
    subtitle: 'U of T, York U, UTM, Ontario Tech, Rogers Centre, Scotiabank & McMichael',
    icon: '🎓',
    scoreScaleKm: 18,
    perfectKm: 0.05,
    mapView: { center: [43.70, -79.42], zoom: 10, resetLabel: '🎓 Campuses' },
    filter: (loc) => hasTag(loc, 'gta_campuses')
  },
  {
    id: 'gta_caledon_escarpment',
    category: 'gta',
    pool: 'gta',
    gtaGroup: 'gta_themes',
    name: 'Caledon & Niagara Escarpment',
    subtitle: 'Forks of the Credit, Cheltenham Badlands, Kelso cliffs, Belfountain & King',
    icon: '🪨',
    scoreScaleKm: 15,
    perfectKm: 0.05,
    mapView: { center: [43.70, -79.90], zoom: 10, resetLabel: '🪨 Escarpment' },
    filter: (loc) => hasTag(loc, 'gta_escarpment')
  },
  {
    id: 'gta_family_famous',
    category: 'gta',
    pool: 'gta',
    gtaGroup: 'gta_themes',
    name: 'GTA Greatest Hits (Easy)',
    subtitle: 'Most recognizable Toronto & 905 icons for fun family game nights',
    icon: '⭐',
    scoreScaleKm: 18,
    perfectKm: 0.05,
    mapView: { center: [43.70, -79.41], zoom: 10, resetLabel: '⭐ GTA Icons' },
    filter: (loc) => hasTag(loc, 'gta_famous')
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

export function getPackMeta(packId = 'world') {
  return PACKS.find((p) => p.id === packId) || PACKS[0];
}

export function getPackLocations(packId = 'world') {
  const pack = PACKS.find((p) => p.id === packId);
  const sourcePool = pack?.pool === 'gta' ? GTA_LOCATIONS : LOCATIONS;
  if (!pack || typeof pack.filter !== 'function') return [...sourcePool];
  const filtered = sourcePool.filter(pack.filter);
  return filtered.length > 0 ? filtered : [...sourcePool];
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

  // Stratify across regions, countries, cities, or districts so single-metro rounds vary widely
  const uniqueRegions = new Set(candidates.map((c) => c.region)).size;
  const uniqueCountries = new Set(candidates.map((c) => c.country)).size;
  const byBucket = new Map();
  for (const loc of candidates) {
    let key;
    if (uniqueRegions > 2) {
      key = loc.region;
    } else if (uniqueCountries > 1) {
      key = loc.country;
    } else {
      key = loc.district ? `${loc.municipality || loc.city}:${loc.district}` : loc.city;
    }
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
