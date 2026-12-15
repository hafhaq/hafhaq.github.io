// Curated 116-location global Street View dataset across 58 countries and 6 inhabited continents

export const PACKS = [
  {
    id: 'world',
    name: 'World Explorer',
    subtitle: 'Balanced global tour across all 6 continents',
    icon: '🌍'
  },
  {
    id: 'landmarks',
    name: 'Iconic Landmarks',
    subtitle: 'Famous monuments, skylines, and historic squares',
    icon: '🏛️'
  },
  {
    id: 'streets',
    name: 'Everyday Streets',
    subtitle: 'Authentic avenues, coastal roads, and local neighborhoods',
    icon: '🛣️'
  },
  {
    id: 'americas_europe',
    name: 'Americas & Europe',
    subtitle: 'North & South America plus 24 European nations',
    icon: '🧭'
  },
  {
    id: 'asia_africa_oceania',
    name: 'Asia, Africa & Oceania',
    subtitle: 'East & South Asia, Middle East, Africa, Australia & NZ',
    icon: '🌅'
  }
];

export const LOCATIONS = [
  // ==================== NORTH AMERICA (18) ====================
  {
    id: 'us-nyc-times',
    name: 'Times Square',
    city: 'New York',
    country: 'United States',
    flag: '🇺🇸',
    region: 'North America',
    packs: ['world', 'landmarks', 'americas_europe'],
    lat: 40.7580,
    lng: -73.9855,
    heading: 15,
    clue: 'Yellow cabs, towering LED billboards, and Broadway avenues in Midtown Manhattan.'
  },
  {
    id: 'us-sf-goldengate',
    name: 'Golden Gate Bridge Plaza',
    city: 'San Francisco',
    country: 'United States',
    flag: '🇺🇸',
    region: 'North America',
    packs: ['world', 'landmarks', 'americas_europe'],
    lat: 37.8078,
    lng: -122.4750,
    heading: 345,
    clue: 'International Orange suspension towers spanning the strait into Marin County.'
  },
  {
    id: 'us-nola-royal',
    name: 'French Quarter Royal Street',
    city: 'New Orleans',
    country: 'United States',
    flag: '🇺🇸',
    region: 'North America',
    packs: ['world', 'streets', 'americas_europe'],
    lat: 29.9584,
    lng: -90.0644,
    heading: 45,
    clue: 'Wrought-iron balconies, hanging ferns, and Creole townhouses in Louisiana.'
  },
  {
    id: 'us-santafe-plaza',
    name: 'Santa Fe Historic Plaza',
    city: 'Santa Fe',
    country: 'United States',
    flag: '🇺🇸',
    region: 'North America',
    packs: ['world', 'streets', 'americas_europe'],
    lat: 35.6870,
    lng: -105.9378,
    heading: 90,
    clue: 'Pueblo Revival adobe architecture and high-desert light in New Mexico.'
  },
  {
    id: 'us-monument-valley',
    name: 'US-163 Forrest Gump Point',
    city: 'Oljato-Monument Valley',
    country: 'United States',
    flag: '🇺🇸',
    region: 'North America',
    packs: ['world', 'streets', 'americas_europe'],
    lat: 37.0785,
    lng: -110.0150,
    heading: 215,
    clue: 'Red sandstone buttes rising from the Colorado Plateau on the Utah-Arizona border.'
  },
  {
    id: 'us-chicago-michigan',
    name: 'Michigan Avenue & DuSable Bridge',
    city: 'Chicago',
    country: 'United States',
    flag: '🇺🇸',
    region: 'North America',
    packs: ['world', 'streets', 'americas_europe'],
    lat: 41.8891,
    lng: -87.6244,
    heading: 180,
    clue: 'Bascule steel bridges over the emerald Chicago River flanked by Gothic skyscrapers.'
  },
  {
    id: 'us-savannah-forsyth',
    name: 'Forsyth Park Fountain',
    city: 'Savannah',
    country: 'United States',
    flag: '🇺🇸',
    region: 'North America',
    packs: ['world', 'streets', 'americas_europe'],
    lat: 32.0676,
    lng: -81.0964,
    heading: 180,
    clue: 'Live oaks draped in Spanish moss framing a white cast-iron fountain in Georgia.'
  },
  {
    id: 'ca-toronto-cn',
    name: 'Bremner Boulevard & CN Tower',
    city: 'Toronto',
    country: 'Canada',
    flag: '🇨🇦',
    region: 'North America',
    packs: ['world', 'landmarks', 'americas_europe'],
    lat: 43.6426,
    lng: -79.3871,
    heading: 315,
    clue: 'A 553-meter concrete communications spire rising beside Lake Ontario.'
  },
  {
    id: 'ca-quebec-champlain',
    name: 'Rue du Petit-Champlain',
    city: 'Quebec City',
    country: 'Canada',
    flag: '🇨🇦',
    region: 'North America',
    packs: ['world', 'streets', 'americas_europe'],
    lat: 46.8123,
    lng: -71.2030,
    heading: 20,
    clue: 'French-language signage, steep stone alleys, and copper roofs below Château Frontenac.'
  },
  {
    id: 'ca-banff-ave',
    name: 'Banff Avenue',
    city: 'Banff',
    country: 'Canada',
    flag: '🇨🇦',
    region: 'North America',
    packs: ['world', 'streets', 'americas_europe'],
    lat: 51.1784,
    lng: -115.5708,
    heading: 345,
    clue: 'Alpine lodges leading straight toward Cascade Mountain in the Canadian Rockies.'
  },
  {
    id: 'ca-vancouver-gastown',
    name: 'Water Street Steam Clock',
    city: 'Vancouver',
    country: 'Canada',
    flag: '🇨🇦',
    region: 'North America',
    packs: ['world', 'streets', 'americas_europe'],
    lat: 49.2843,
    lng: -123.1089,
    heading: 110,
    clue: 'Brick-paved historic Gastown street with maple trees and Pacific mountain air.'
  },
  {
    id: 'mx-cdmx-zocalo',
    name: 'Plaza de la Constitución (Zócalo)',
    city: 'Mexico City',
    country: 'Mexico',
    flag: '🇲🇽',
    region: 'North America',
    packs: ['world', 'landmarks', 'americas_europe'],
    lat: 19.4326,
    lng: -99.1332,
    heading: 355,
    clue: 'Monumental Mexican flag at the heart of the ancient Aztec capital Tenochtitlan.'
  },
  {
    id: 'mx-guanajuato-juarez',
    name: 'Avenida Juárez Old Town',
    city: 'Guanajuato',
    country: 'Mexico',
    flag: '🇲🇽',
    region: 'North America',
    packs: ['world', 'streets', 'americas_europe'],
    lat: 21.0168,
    lng: -101.2537,
    heading: 120,
    clue: 'Jewel-toned hillside colonial houses and cobbled plazas in central Mexico.'
  },
  {
    id: 'mx-playa-quinta',
    name: 'Quinta Avenida',
    city: 'Playa del Carmen',
    country: 'Mexico',
    flag: '🇲🇽',
    region: 'North America',
    packs: ['world', 'streets', 'americas_europe'],
    lat: 20.6274,
    lng: -87.0739,
    heading: 40,
    clue: 'Palm-lined Riviera Maya pedestrian boulevard near the Caribbean coast.'
  },
  {
    id: 'pr-oldsanjuan-fortaleza',
    name: 'Calle Fortaleza',
    city: 'San Juan',
    country: 'Puerto Rico',
    flag: '🇵🇷',
    region: 'North America',
    packs: ['world', 'streets', 'americas_europe'],
    lat: 18.4655,
    lng: -66.1180,
    heading: 270,
    clue: 'Pastel Spanish colonial facades above blue-glazed adoquín cobblestones.'
  },
  {
    id: 'cr-fortuna-arenal',
    name: 'La Fortuna Central Road',
    city: 'La Fortuna',
    country: 'Costa Rica',
    flag: '🇨🇷',
    region: 'North America',
    packs: ['world', 'streets', 'americas_europe'],
    lat: 10.4718,
    lng: -84.6435,
    heading: 265,
    clue: 'Lush tropical greenery framing the symmetrical cone of Arenal Volcano.'
  },
  {
    id: 'pa-cascoviejo-plaza',
    name: 'Plaza Mayor, Casco Viejo',
    city: 'Panama City',
    country: 'Panama',
    flag: '🇵🇦',
    region: 'North America',
    packs: ['world', 'streets', 'americas_europe'],
    lat: 8.9522,
    lng: -79.5351,
    heading: 85,
    clue: 'Twin-towered cathedral plaza overlooking Panama Bay and modern skyline beyond.'
  },
  {
    id: 'do-santodomingo-conde',
    name: 'Calle El Conde, Zona Colonial',
    city: 'Santo Domingo',
    country: 'Dominican Republic',
    flag: '🇩🇴',
    region: 'North America',
    packs: ['world', 'streets', 'americas_europe'],
    lat: 18.4728,
    lng: -69.8856,
    heading: 90,
    clue: 'Sixteenth-century Caribbean limestone arches in the oldest European city in the Americas.'
  },

  // ==================== SOUTH AMERICA (15) ====================
  {
    id: 'br-rio-copacabana',
    name: 'Copacabana Beachfront',
    city: 'Rio de Janeiro',
    country: 'Brazil',
    flag: '🇧🇷',
    region: 'South America',
    packs: ['world', 'landmarks', 'americas_europe'],
    lat: -22.9711,
    lng: -43.1822,
    heading: 20,
    clue: 'Iconic black-and-white wave mosaic sidewalks curving beside Sugarloaf Mountain.'
  },
  {
    id: 'br-salvador-pelourinho',
    name: 'Largo do Pelourinho',
    city: 'Salvador',
    country: 'Brazil',
    flag: '🇧🇷',
    region: 'South America',
    packs: ['world', 'streets', 'americas_europe'],
    lat: -12.9718,
    lng: -38.5108,
    heading: 210,
    clue: 'Vibrant turquoise, ochre, and rose colonial facades on a steep Bahian hill.'
  },
  {
    id: 'br-saopaulo-paulista',
    name: 'Avenida Paulista',
    city: 'São Paulo',
    country: 'Brazil',
    flag: '🇧🇷',
    region: 'South America',
    packs: ['world', 'streets', 'americas_europe'],
    lat: -23.5614,
    lng: -46.6559,
    heading: 310,
    clue: 'Red modernist piers of MASP museum along Brazil’s busiest financial boulevard.'
  },
  {
    id: 'ar-buenosaires-caminito',
    name: 'El Caminito, La Boca',
    city: 'Buenos Aires',
    country: 'Argentina',
    flag: '🇦🇷',
    region: 'South America',
    packs: ['world', 'landmarks', 'americas_europe'],
    lat: -34.6394,
    lng: -58.3627,
    heading: 10,
    clue: 'Brightly painted corrugated-zinc conventillo tenements in the birthplace of tango.'
  },
  {
    id: 'ar-buenosaires-obelisco',
    name: 'Avenida 9 de Julio & Obelisco',
    city: 'Buenos Aires',
    country: 'Argentina',
    flag: '🇦🇷',
    region: 'South America',
    packs: ['world', 'landmarks', 'americas_europe'],
    lat: -34.6037,
    lng: -58.3816,
    heading: 180,
    clue: 'Ultra-wide 16-lane South American avenue crowned by a 67-meter white obelisk.'
  },
  {
    id: 'ar-bariloche-centro',
    name: 'Centro Cívico',
    city: 'San Carlos de Bariloche',
    country: 'Argentina',
    flag: '🇦🇷',
    region: 'South America',
    packs: ['world', 'streets', 'americas_europe'],
    lat: -41.1335,
    lng: -71.3103,
    heading: 330,
    clue: 'Alpine stone-and-timber civic square overlooking glacial Lake Nahuel Huapi.'
  },
  {
    id: 'ar-ushuaia-maipu',
    name: 'Avenida Maipú Waterfront',
    city: 'Ushuaia',
    country: 'Argentina',
    flag: '🇦🇷',
    region: 'South America',
    packs: ['world', 'streets', 'americas_europe'],
    lat: -54.8072,
    lng: -68.3044,
    heading: 315,
    clue: 'Snow-dusted Martial Mountains behind the southernmost city port on Earth.'
  },
  {
    id: 'cl-valparaiso-alegre',
    name: 'Cerro Alegre',
    city: 'Valparaíso',
    country: 'Chile',
    flag: '🇨🇱',
    region: 'South America',
    packs: ['world', 'streets', 'americas_europe'],
    lat: -33.0427,
    lng: -71.6277,
    heading: 60,
    clue: 'Steep Pacific port hillsides covered in murals, funiculars, and painted tin houses.'
  },
  {
    id: 'cl-atacama-caracoles',
    name: 'Calle Caracoles',
    city: 'San Pedro de Atacama',
    country: 'Chile',
    flag: '🇨🇱',
    region: 'South America',
    packs: ['world', 'streets', 'americas_europe'],
    lat: -22.9111,
    lng: -68.2007,
    heading: 85,
    clue: 'Sun-baked adobe oasis street facing the Licancabur volcano in the driest desert.'
  },
  {
    id: 'pe-cusco-plaza',
    name: 'Plaza de Armas',
    city: 'Cusco',
    country: 'Peru',
    flag: '🇵🇪',
    region: 'South America',
    packs: ['world', 'landmarks', 'americas_europe'],
    lat: -13.5168,
    lng: -71.9785,
    heading: 55,
    clue: 'Andean stone arcades and baroque cathedrals ringed by terracotta-roofed hills.'
  },
  {
    id: 'pe-lima-miraflores',
    name: 'Malecón de Miraflores',
    city: 'Lima',
    country: 'Peru',
    flag: '🇵🇪',
    region: 'South America',
    packs: ['world', 'streets', 'americas_europe'],
    lat: -12.1259,
    lng: -77.0355,
    heading: 320,
    clue: 'Clifftop coastal boardwalk high above Pacific surf breaks and coastal mist.'
  },
  {
    id: 'co-cartagena-plaza',
    name: 'Centro Histórico Walled City',
    city: 'Cartagena',
    country: 'Colombia',
    flag: '🇨🇴',
    region: 'South America',
    packs: ['world', 'landmarks', 'americas_europe'],
    lat: 10.4236,
    lng: -75.5511,
    heading: 135,
    clue: 'Bougainvillea tumbling from wooden colonial balconies near the Caribbean wall.'
  },
  {
    id: 'co-guatape-zocalos',
    name: 'Calle del Recuerdo',
    city: 'Guatapé',
    country: 'Colombia',
    flag: '🇨🇴',
    region: 'South America',
    packs: ['world', 'streets', 'americas_europe'],
    lat: 6.2335,
    lng: -75.1586,
    heading: 25,
    clue: 'Hand-carved colorful bas-relief zócalos decorating every townhouse doorstep.'
  },
  {
    id: 'ec-quito-plazagrande',
    name: 'Plaza de la Independencia',
    city: 'Quito',
    country: 'Ecuador',
    flag: '🇪🇨',
    region: 'South America',
    packs: ['world', 'streets', 'americas_europe'],
    lat: -0.2202,
    lng: -78.5123,
    heading: 185,
    clue: 'High-altitude Equatorial capital plaza looking up toward El Panecillo hillside.'
  },
  {
    id: 'uy-montevideo-independencia',
    name: 'Plaza Independencia',
    city: 'Montevideo',
    country: 'Uruguay',
    flag: '🇺🇾',
    region: 'South America',
    packs: ['world', 'streets', 'americas_europe'],
    lat: -34.9065,
    lng: -56.2002,
    heading: 90,
    clue: 'Eclectic Art Nouveau dome of Palacio Salvo flanking the gateway to Ciudad Vieja.'
  },

  // ==================== EUROPE (39) ====================
  {
    id: 'fr-paris-eiffel',
    name: 'Champ de Mars & Eiffel Tower',
    city: 'Paris',
    country: 'France',
    flag: '🇫🇷',
    region: 'Europe',
    packs: ['world', 'landmarks', 'americas_europe'],
    lat: 48.8566,
    lng: 2.2978,
    heading: 315,
    clue: 'Wrought-iron lattice spire rising above manicured Parisian gravel walkways.'
  },
  {
    id: 'fr-nice-promenade',
    name: 'Promenade des Anglais',
    city: 'Nice',
    country: 'France',
    flag: '🇫🇷',
    region: 'Europe',
    packs: ['world', 'streets', 'americas_europe'],
    lat: 43.6947,
    lng: 7.2654,
    heading: 250,
    clue: 'Palm-lined French Riviera boulevard sweeping beside turquoise Baie des Anges.'
  },
  {
    id: 'fr-montsaintmichel',
    name: 'Mont-Saint-Michel Causeway',
    city: 'Normandy',
    country: 'France',
    flag: '🇫🇷',
    region: 'Europe',
    packs: ['world', 'landmarks', 'americas_europe'],
    lat: 48.6328,
    lng: -1.5114,
    heading: 355,
    clue: 'Tidal stone abbey island soaring out of shimmering Normandy sand flats.'
  },
  {
    id: 'gb-london-westminster',
    name: 'Westminster Bridge',
    city: 'London',
    country: 'United Kingdom',
    flag: '🇬🇧',
    region: 'Europe',
    packs: ['world', 'landmarks', 'americas_europe'],
    lat: 51.5008,
    lng: -0.1219,
    heading: 270,
    clue: 'Red double-decker buses crossing the Thames toward the Elizabeth Tower (Big Ben).'
  },
  {
    id: 'gb-edinburgh-royalmile',
    name: 'The Royal Mile',
    city: 'Edinburgh',
    country: 'United Kingdom',
    flag: '🇬🇧',
    region: 'Europe',
    packs: ['world', 'streets', 'americas_europe'],
    lat: 55.9495,
    lng: -3.1905,
    heading: 255,
    clue: 'Dark sandstone tenements and Gothic spires climbing toward Castle Rock in Scotland.'
  },
  {
    id: 'gb-skye-portree',
    name: 'Portree Harbour',
    city: 'Isle of Skye',
    country: 'United Kingdom',
    flag: '🇬🇧',
    region: 'Europe',
    packs: ['world', 'streets', 'americas_europe'],
    lat: 57.4125,
    lng: -6.1950,
    heading: 310,
    clue: 'Row of pastel-painted harbourside cottages tucked beneath green Hebridean hills.'
  },
  {
    id: 'it-rome-colosseum',
    name: 'Piazza del Colosseo',
    city: 'Rome',
    country: 'Italy',
    flag: '🇮🇹',
    region: 'Europe',
    packs: ['world', 'landmarks', 'americas_europe'],
    lat: 41.8902,
    lng: 12.4902,
    heading: 85,
    clue: 'Travertine arches of the Flavian Amphitheatre framed by Roman umbrella pines.'
  },
  {
    id: 'it-venice-rialto',
    name: 'Rialto Bridge & Grand Canal',
    city: 'Venice',
    country: 'Italy',
    flag: '🇮🇹',
    region: 'Europe',
    packs: ['world', 'landmarks', 'americas_europe'],
    lat: 45.4380,
    lng: 12.3359,
    heading: 350,
    clue: 'Water taxis and gondolas gliding beneath a white marble single-arch bridge.'
  },
  {
    id: 'it-positano-coast',
    name: 'Viale Pasitea, Amalfi Coast',
    city: 'Positano',
    country: 'Italy',
    flag: '🇮🇹',
    region: 'Europe',
    packs: ['world', 'streets', 'americas_europe'],
    lat: 40.6281,
    lng: 14.4850,
    heading: 155,
    clue: 'Vertical cliffside Mediterranean village tumbling down toward the Tyrrhenian Sea.'
  },
  {
    id: 'es-barcelona-rambla',
    name: 'La Rambla & Plaça Reial',
    city: 'Barcelona',
    country: 'Spain',
    flag: '🇪🇸',
    region: 'Europe',
    packs: ['world', 'landmarks', 'americas_europe'],
    lat: 41.3802,
    lng: 2.1753,
    heading: 145,
    clue: 'Plane-tree-shaded Catalan promenade lined with flower stalls and Gaudí-era lamps.'
  },
  {
    id: 'es-seville-espana',
    name: 'Plaza de España',
    city: 'Seville',
    country: 'Spain',
    flag: '🇪🇸',
    region: 'Europe',
    packs: ['world', 'landmarks', 'americas_europe'],
    lat: 37.3772,
    lng: -5.9869,
    heading: 45,
    clue: 'Semicircular brick renaissance pavilion bordered by painted ceramic tile bridges.'
  },
  {
    id: 'es-ronda-puente',
    name: 'Puente Nuevo Gorge',
    city: 'Ronda',
    country: 'Spain',
    flag: '🇪🇸',
    region: 'Europe',
    packs: ['world', 'streets', 'americas_europe'],
    lat: 36.7406,
    lng: -5.1659,
    heading: 20,
    clue: 'Whitewashed Andalusian houses perched on the rim of a 120-meter canyon.'
  },
  {
    id: 'pt-lisbon-comercio',
    name: 'Praça do Comércio',
    city: 'Lisbon',
    country: 'Portugal',
    flag: '🇵🇹',
    region: 'Europe',
    packs: ['world', 'landmarks', 'americas_europe'],
    lat: 38.7075,
    lng: -9.1364,
    heading: 5,
    clue: 'Mustard-yellow Pombaline arcades and black-and-white calçada tiles beside the Tagus.'
  },
  {
    id: 'pt-porto-ribeira',
    name: 'Dom Luís I Bridge & Ribeira',
    city: 'Porto',
    country: 'Portugal',
    flag: '🇵🇹',
    region: 'Europe',
    packs: ['world', 'streets', 'americas_europe'],
    lat: 41.1401,
    lng: -8.6095,
    heading: 15,
    clue: 'Double-deck iron arch bridge linking colorful riverfront houses over the Douro.'
  },
  {
    id: 'de-berlin-brandenburg',
    name: 'Brandenburg Gate (Pariser Platz)',
    city: 'Berlin',
    country: 'Germany',
    flag: '🇩🇪',
    region: 'Europe',
    packs: ['world', 'landmarks', 'americas_europe'],
    lat: 52.5163,
    lng: 13.3810,
    heading: 270,
    clue: 'Neoclassical sandstone columns topped by a bronze four-horse chariot quadriga.'
  },
  {
    id: 'de-munich-marienplatz',
    name: 'Marienplatz',
    city: 'Munich',
    country: 'Germany',
    flag: '🇩🇪',
    region: 'Europe',
    packs: ['world', 'streets', 'americas_europe'],
    lat: 48.1374,
    lng: 11.5755,
    heading: 20,
    clue: 'Neo-Gothic New Town Hall spire and Bavarian square in southern Germany.'
  },
  {
    id: 'de-rothenburg-plonlein',
    name: 'Plönlein Half-Timbered Corner',
    city: 'Rothenburg ob der Tauber',
    country: 'Germany',
    flag: '🇩🇪',
    region: 'Europe',
    packs: ['world', 'streets', 'americas_europe'],
    lat: 49.3735,
    lng: 10.1788,
    heading: 170,
    clue: 'Storybook yellow half-timbered gable house splitting two medieval stone gate lanes.'
  },
  {
    id: 'nl-amsterdam-herengracht',
    name: 'Herengracht Canal Bridge',
    city: 'Amsterdam',
    country: 'Netherlands',
    flag: '🇳🇱',
    region: 'Europe',
    packs: ['world', 'landmarks', 'americas_europe'],
    lat: 52.3680,
    lng: 4.8898,
    heading: 340,
    clue: 'Narrow gabled brick merchant houses, bicycles, and tree-lined ring canals.'
  },
  {
    id: 'nl-kinderdijk-mills',
    name: 'Kinderdijk Windmill Dyke',
    city: 'Alblasserwaard',
    country: 'Netherlands',
    flag: '🇳🇱',
    region: 'Europe',
    packs: ['world', 'streets', 'americas_europe'],
    lat: 51.8834,
    lng: 4.6409,
    heading: 150,
    clue: 'Historic 18th-century brick and thatch windmills aligned beside Dutch polder reeds.'
  },
  {
    id: 'cz-prague-charlesbridge',
    name: 'Charles Bridge Approach',
    city: 'Prague',
    country: 'Czechia',
    flag: '🇨🇿',
    region: 'Europe',
    packs: ['world', 'landmarks', 'americas_europe'],
    lat: 50.0865,
    lng: 14.4114,
    heading: 260,
    clue: 'Gothic sandstone bridge tower and Baroque statues spanning the Vltava River.'
  },
  {
    id: 'at-vienna-stephansplatz',
    name: 'Stephansplatz',
    city: 'Vienna',
    country: 'Austria',
    flag: '🇦🇹',
    region: 'Europe',
    packs: ['world', 'streets', 'americas_europe'],
    lat: 48.2085,
    lng: 16.3731,
    heading: 130,
    clue: 'Patterned glazed roof tiles on St. Stephen’s Cathedral in central Austria.'
  },
  {
    id: 'at-hallstatt-seestrasse',
    name: 'Hallstatt Seestraße',
    city: 'Hallstatt',
    country: 'Austria',
    flag: '🇦🇹',
    region: 'Europe',
    packs: ['world', 'landmarks', 'americas_europe'],
    lat: 47.5622,
    lng: 13.6493,
    heading: 195,
    clue: 'Steep Dachstein Alps dropping directly into mirror-calm Lake Hallstätter See.'
  },
  {
    id: 'ch-lauterbrunnen',
    name: 'Lauterbrunnen Valley Road',
    city: 'Lauterbrunnen',
    country: 'Switzerland',
    flag: '🇨🇭',
    region: 'Europe',
    packs: ['world', 'streets', 'americas_europe'],
    lat: 46.5935,
    lng: 7.9091,
    heading: 170,
    clue: 'Vertical limestone cliffs with Staubbach Waterfall plunging beside Swiss chalets.'
  },
  {
    id: 'ch-lucerne-chapel',
    name: 'Kapellbrücke Waterfront',
    city: 'Lucerne',
    country: 'Switzerland',
    flag: '🇨🇭',
    region: 'Europe',
    packs: ['world', 'streets', 'americas_europe'],
    lat: 47.0516,
    lng: 8.3075,
    heading: 135,
    clue: 'Covered wooden 14th-century footbridge and octagonal Water Tower on the Reuss.'
  },
  {
    id: 'gr-santorini-oia',
    name: 'Oia Caldera Promenade',
    city: 'Santorini',
    country: 'Greece',
    flag: '🇬🇷',
    region: 'Europe',
    packs: ['world', 'landmarks', 'americas_europe'],
    lat: 36.4618,
    lng: 25.3753,
    heading: 220,
    clue: 'Cycladic whitewashed cave dwellings and cobalt-blue domes above an Aegean crater.'
  },
  {
    id: 'gr-athens-plaka',
    name: 'Monastiraki & Acropolis View',
    city: 'Athens',
    country: 'Greece',
    flag: '🇬🇷',
    region: 'Europe',
    packs: ['world', 'streets', 'americas_europe'],
    lat: 37.9735,
    lng: 23.7267,
    heading: 140,
    clue: 'Marble Parthenon temple crowning a rocky hilltop above bustling Greek alleyways.'
  },
  {
    id: 'is-reykjavik-church',
    name: 'Skólavörðustígur & Hallgrímskirkja',
    city: 'Reykjavik',
    country: 'Iceland',
    flag: '🇮🇸',
    region: 'Europe',
    packs: ['world', 'landmarks', 'americas_europe'],
    lat: 64.1419,
    lng: -21.9277,
    heading: 130,
    clue: 'Basalt-column concrete expressionist church towering over rainbow-painted streets.'
  },
  {
    id: 'is-vik-coast',
    name: 'Víkurbraut Black Sand Approach',
    city: 'Vík í Mýrdal',
    country: 'Iceland',
    flag: '🇮🇸',
    region: 'Europe',
    packs: ['world', 'streets', 'americas_europe'],
    lat: 63.4186,
    lng: -19.0060,
    heading: 215,
    clue: 'Red-roofed Nordic hillside church overlooking volcanic sea stacks in North Atlantic.'
  },
  {
    id: 'no-bergen-bryggen',
    name: 'Bryggen Hanseatic Wharf',
    city: 'Bergen',
    country: 'Norway',
    flag: '🇳🇴',
    region: 'Europe',
    packs: ['world', 'landmarks', 'americas_europe'],
    lat: 60.3971,
    lng: 5.3245,
    heading: 60,
    clue: 'Row of slanted crimson and mustard wooden merchant gables along Vågen harbour.'
  },
  {
    id: 'no-lofoten-reine',
    name: 'E10 Reinefjord Bridge',
    city: 'Reine, Lofoten',
    country: 'Norway',
    flag: '🇳🇴',
    region: 'Europe',
    packs: ['world', 'streets', 'americas_europe'],
    lat: 67.9325,
    lng: 13.0886,
    heading: 270,
    clue: 'Red Arctic fishermen rorbuer cabins tucked beneath jagged granite fjord spires.'
  },
  {
    id: 'se-stockholm-gamlastan',
    name: 'Stortorget, Gamla Stan',
    city: 'Stockholm',
    country: 'Sweden',
    flag: '🇸🇪',
    region: 'Europe',
    packs: ['world', 'streets', 'americas_europe'],
    lat: 59.3251,
    lng: 18.0708,
    heading: 340,
    clue: '17th-century ochre and terracotta merchants’ townhouses around the oldest square.'
  },
  {
    id: 'dk-copenhagen-nyhavn',
    name: 'Nyhavn Canal',
    city: 'Copenhagen',
    country: 'Denmark',
    flag: '🇩🇰',
    region: 'Europe',
    packs: ['world', 'landmarks', 'americas_europe'],
    lat: 55.6805,
    lng: 12.5877,
    heading: 120,
    clue: 'Wooden masted ships moored beside vibrant rainbow-colored 17th-century facades.'
  },
  {
    id: 'ie-dublin-templebar',
    name: 'Temple Bar Street',
    city: 'Dublin',
    country: 'Ireland',
    flag: '🇮🇪',
    region: 'Europe',
    packs: ['world', 'streets', 'americas_europe'],
    lat: 53.3455,
    lng: -6.2643,
    heading: 75,
    clue: 'Bilingual English-Irish street signs and Georgian brick pub fronts over cobblestones.'
  },
  {
    id: 'pl-krakow-rynek',
    name: 'Rynek Główny (Main Square)',
    city: 'Kraków',
    country: 'Poland',
    flag: '🇵🇱',
    region: 'Europe',
    packs: ['world', 'streets', 'americas_europe'],
    lat: 50.0619,
    lng: 19.9369,
    heading: 70,
    clue: 'Renaissance Cloth Hall and twin asymmetric brick spires of St. Mary’s Basilica.'
  },
  {
    id: 'hu-budapest-bastion',
    name: 'Fisherman’s Bastion, Buda Castle',
    city: 'Budapest',
    country: 'Hungary',
    flag: '🇭🇺',
    region: 'Europe',
    packs: ['world', 'landmarks', 'americas_europe'],
    lat: 47.5022,
    lng: 19.0348,
    heading: 80,
    clue: 'White neo-Romanesque lookout turrets gazing across the Danube toward Parliament.'
  },
  {
    id: 'hr-dubrovnik-stradun',
    name: 'Stradun Old Town Promenade',
    city: 'Dubrovnik',
    country: 'Croatia',
    flag: '🇭🇷',
    region: 'Europe',
    packs: ['world', 'landmarks', 'americas_europe'],
    lat: 42.6412,
    lng: 18.1088,
    heading: 105,
    clue: 'Polished white limestone pedestrian avenue flanked by orange-tiled Adriatic roofs.'
  },
  {
    id: 'ro-brasov-sfatului',
    name: 'Piața Sfatului',
    city: 'Brașov',
    country: 'Romania',
    flag: '🇷🇴',
    region: 'Europe',
    packs: ['world', 'streets', 'americas_europe'],
    lat: 45.6427,
    lng: 25.5887,
    heading: 155,
    clue: 'Transylvanian baroque square beneath forested Mount Tâmpa and its Hollywood-style sign.'
  },
  {
    id: 'fi-helsinki-senate',
    name: 'Senate Square',
    city: 'Helsinki',
    country: 'Finland',
    flag: '🇫🇮',
    region: 'Europe',
    packs: ['world', 'streets', 'americas_europe'],
    lat: 60.1695,
    lng: 24.9525,
    heading: 5,
    clue: 'Dazzling white neoclassical Lutheran Cathedral atop granite steps by the Baltic.'
  },
  {
    id: 'be-brussels-grandplace',
    name: 'Grand-Place (Grote Markt)',
    city: 'Brussels',
    country: 'Belgium',
    flag: '🇧🇪',
    region: 'Europe',
    packs: ['world', 'landmarks', 'americas_europe'],
    lat: 50.8467,
    lng: 4.3525,
    heading: 225,
    clue: 'Gilded Baroque guildhalls and lace-like Gothic Town Hall spire in bilingual Belgium.'
  },

  // ==================== ASIA & MIDDLE EAST (26) ====================
  {
    id: 'jp-tokyo-shibuya',
    name: 'Shibuya Scramble Crossing',
    city: 'Tokyo',
    country: 'Japan',
    flag: '🇯🇵',
    region: 'Asia',
    packs: ['world', 'landmarks', 'asia_africa_oceania'],
    lat: 35.6595,
    lng: 139.7004,
    heading: 310,
    clue: 'Diagonal zebra crosswalks, Japanese kanji neon towers, and bustling urban crowds.'
  },
  {
    id: 'jp-kyoto-gion',
    name: 'Hanamikoji Street, Gion',
    city: 'Kyoto',
    country: 'Japan',
    flag: '🇯🇵',
    region: 'Asia',
    packs: ['world', 'streets', 'asia_africa_oceania'],
    lat: 35.0021,
    lng: 135.7751,
    heading: 180,
    clue: 'Wooden machiya lattice teahouses, paper lanterns, and flagstone lanes.'
  },
  {
    id: 'jp-osaka-dotonbori',
    name: 'Ebisubashi Bridge, Dotonbori',
    city: 'Osaka',
    country: 'Japan',
    flag: '🇯🇵',
    region: 'Asia',
    packs: ['world', 'streets', 'asia_africa_oceania'],
    lat: 34.6687,
    lng: 135.5013,
    heading: 250,
    clue: 'Canal-side illuminated billboards and the iconic Running Man neon marquee.'
  },
  {
    id: 'jp-takayama-oldtown',
    name: 'Sanmachi Suji Historic District',
    city: 'Takayama',
    country: 'Japan',
    flag: '🇯🇵',
    region: 'Asia',
    packs: ['world', 'streets', 'asia_africa_oceania'],
    lat: 36.1429,
    lng: 137.2598,
    heading: 10,
    clue: 'Dark cedar Edo-period merchant eaves and cedar-ball sake breweries in the Japanese Alps.'
  },
  {
    id: 'kr-seoul-myeongdong',
    name: 'Myeongdong Central Lane',
    city: 'Seoul',
    country: 'South Korea',
    flag: '🇰🇷',
    region: 'Asia',
    packs: ['world', 'streets', 'asia_africa_oceania'],
    lat: 37.5636,
    lng: 126.9830,
    heading: 180,
    clue: 'Dense vertical Hangul signs above skincare boutiques and street food carts.'
  },
  {
    id: 'kr-seoul-bukchon',
    name: 'Bukchon Hanok Village',
    city: 'Seoul',
    country: 'South Korea',
    flag: '🇰🇷',
    region: 'Asia',
    packs: ['world', 'streets', 'asia_africa_oceania'],
    lat: 37.5826,
    lng: 126.9830,
    heading: 185,
    clue: 'Curved dark-tiled traditional Korean roofs framing a modern tower on Namsan Hill.'
  },
  {
    id: 'tw-jiufen-oldstreet',
    name: 'Jiufen Hillside Overlook',
    city: 'New Taipei',
    country: 'Taiwan',
    flag: '🇹🇼',
    region: 'Asia',
    packs: ['world', 'streets', 'asia_africa_oceania'],
    lat: 25.1095,
    lng: 121.8452,
    heading: 295,
    clue: 'Red paper lanterns climbing steep mountain stairs above the misty Pacific coast.'
  },
  {
    id: 'tw-taipei-101',
    name: 'Xinyi Square & Taipei 101',
    city: 'Taipei',
    country: 'Taiwan',
    flag: '🇹🇼',
    region: 'Asia',
    packs: ['world', 'landmarks', 'asia_africa_oceania'],
    lat: 25.0339,
    lng: 121.5618,
    heading: 95,
    clue: 'Segmented bamboo-inspired turquoise supertall skyscraper and scooter lanes.'
  },
  {
    id: 'sg-marinabay',
    name: 'Marina Bay Waterfront Promenade',
    city: 'Singapore',
    country: 'Singapore',
    flag: '🇸🇬',
    region: 'Asia',
    packs: ['world', 'landmarks', 'asia_africa_oceania'],
    lat: 1.2834,
    lng: 103.8588,
    heading: 85,
    clue: 'Three futuristic hotel towers crowned by a sky-park boat deck over tropical water.'
  },
  {
    id: 'sg-chinatown-pagoda',
    name: 'Pagoda Street',
    city: 'Singapore',
    country: 'Singapore',
    flag: '🇸🇬',
    region: 'Asia',
    packs: ['world', 'streets', 'asia_africa_oceania'],
    lat: 1.2836,
    lng: 103.8442,
    heading: 255,
    clue: 'Restored pastel Peranakan shophouses beneath overhead red street lanterns.'
  },
  {
    id: 'th-bangkok-yaowarat',
    name: 'Yaowarat Road',
    city: 'Bangkok',
    country: 'Thailand',
    flag: '🇹🇭',
    region: 'Asia',
    packs: ['world', 'streets', 'asia_africa_oceania'],
    lat: 13.7412,
    lng: 100.5082,
    heading: 315,
    clue: 'Gold-shop billboards in Thai and Chinese script above bright pink and green taxis.'
  },
  {
    id: 'th-chiangmai-thaphae',
    name: 'Tha Phae Gate',
    city: 'Chiang Mai',
    country: 'Thailand',
    flag: '🇹🇭',
    region: 'Asia',
    packs: ['world', 'streets', 'asia_africa_oceania'],
    lat: 18.7877,
    lng: 98.9935,
    heading: 270,
    clue: 'Restored red-brick northern Lanna city wall and moat lined with tuk-tuks.'
  },
  {
    id: 'my-kl-petronas',
    name: 'KLCC Park & Petronas Towers',
    city: 'Kuala Lumpur',
    country: 'Malaysia',
    flag: '🇲🇾',
    region: 'Asia',
    packs: ['world', 'landmarks', 'asia_africa_oceania'],
    lat: 3.1578,
    lng: 101.7117,
    heading: 330,
    clue: 'Twin stainless-steel Islamic geometric towers linked by a 41st-floor skybridge.'
  },
  {
    id: 'my-penang-armenian',
    name: 'Armenian Street, George Town',
    city: 'Penang',
    country: 'Malaysia',
    flag: '🇲🇾',
    region: 'Asia',
    packs: ['world', 'streets', 'asia_africa_oceania'],
    lat: 5.4149,
    lng: 100.3374,
    heading: 125,
    clue: 'Straits Chinese shophouses, heritage street murals, and five-foot-way arcades.'
  },
  {
    id: 'id-bali-ubud',
    name: 'Jalan Raya Ubud',
    city: 'Ubud, Bali',
    country: 'Indonesia',
    flag: '🇮🇩',
    region: 'Asia',
    packs: ['world', 'streets', 'asia_africa_oceania'],
    lat: -8.5069,
    lng: 115.2625,
    heading: 90,
    clue: 'Carved volcanic-stone temple gates, banyan trees, and scooter traffic.'
  },
  {
    id: 'id-yogya-malioboro',
    name: 'Jalan Malioboro',
    city: 'Yogyakarta',
    country: 'Indonesia',
    flag: '🇮🇩',
    region: 'Asia',
    packs: ['world', 'streets', 'asia_africa_oceania'],
    lat: -7.7926,
    lng: 110.3658,
    heading: 180,
    clue: 'Royal Javanese shopping avenue with batik arcades and horse-drawn andong carts.'
  },
  {
    id: 'vn-hoian-ancient',
    name: 'Trần Phú Street, Ancient Town',
    city: 'Hội An',
    country: 'Vietnam',
    flag: '🇻🇳',
    region: 'Asia',
    packs: ['world', 'streets', 'asia_africa_oceania'],
    lat: 15.8772,
    lng: 108.3275,
    heading: 260,
    clue: 'Mustard-yellow timber-framed trading houses and silk lanterns along the Thu Bồn River.'
  },
  {
    id: 'ph-manila-intramuros',
    name: 'Calle General Luna, Intramuros',
    city: 'Manila',
    country: 'Philippines',
    flag: '🇵🇭',
    region: 'Asia',
    packs: ['world', 'streets', 'asia_africa_oceania'],
    lat: 14.5896,
    lng: 120.9747,
    heading: 150,
    clue: 'Cobblestone colonial street inside historic Spanish-era fortified walls.'
  },
  {
    id: 'in-jaipur-hawamahal',
    name: 'Hawa Mahal Bazaar Road',
    city: 'Jaipur',
    country: 'India',
    flag: '🇮🇳',
    region: 'Asia',
    packs: ['world', 'landmarks', 'asia_africa_oceania'],
    lat: 26.9239,
    lng: 75.8267,
    heading: 270,
    clue: 'Honeycomb pink-sandstone facade with 953 latticed jharokha windows in Rajasthan.'
  },
  {
    id: 'in-delhi-connaught',
    name: 'Connaught Place Outer Circle',
    city: 'New Delhi',
    country: 'India',
    flag: '🇮🇳',
    region: 'Asia',
    packs: ['world', 'streets', 'asia_africa_oceania'],
    lat: 28.6315,
    lng: 77.2167,
    heading: 30,
    clue: 'White Georgian-style colonnades ringing a leafy circular commercial hub.'
  },
  {
    id: 'lk-galle-fort',
    name: 'Utrecht Bastion & Lighthouse Street',
    city: 'Galle',
    country: 'Sri Lanka',
    flag: '🇱🇰',
    region: 'Asia',
    packs: ['world', 'streets', 'asia_africa_oceania'],
    lat: 6.0246,
    lng: 80.2194,
    heading: 145,
    clue: 'White cylindrical lighthouse framed by palm trees on a Dutch-era coastal rampart.'
  },
  {
    id: 'ae-dubai-burj',
    name: 'Sheikh Mohammed bin Rashid Blvd',
    city: 'Dubai',
    country: 'United Arab Emirates',
    flag: '🇦🇪',
    region: 'Asia',
    packs: ['world', 'landmarks', 'asia_africa_oceania'],
    lat: 25.1972,
    lng: 55.2744,
    heading: 310,
    clue: 'World’s tallest needle-like glass tower gleaming above desert palm boulevards.'
  },
  {
    id: 'ae-abudhabi-mosque',
    name: 'Sheikh Zayed Grand Mosque Road',
    city: 'Abu Dhabi',
    country: 'United Arab Emirates',
    flag: '🇦🇪',
    region: 'Asia',
    packs: ['world', 'landmarks', 'asia_africa_oceania'],
    lat: 24.4128,
    lng: 54.4750,
    heading: 30,
    clue: 'Luminous white Macedonian marble domes and soaring minarets beside reflecting pools.'
  },
  {
    id: 'jo-petra-siq',
    name: 'Petra Treasury (Al-Khazneh)',
    city: 'Wadi Musa',
    country: 'Jordan',
    flag: '🇯🇴',
    region: 'Asia',
    packs: ['world', 'landmarks', 'asia_africa_oceania'],
    lat: 30.3222,
    lng: 35.4517,
    heading: 290,
    clue: 'Rose-red Nabataean temple facade carved directly into a narrow desert canyon wall.'
  },
  {
    id: 'tr-istanbul-sultanahmet',
    name: 'Sultanahmet Square',
    city: 'Istanbul',
    country: 'Turkey',
    flag: '🇹🇷',
    region: 'Asia',
    packs: ['world', 'landmarks', 'asia_africa_oceania'],
    lat: 41.0054,
    lng: 28.9768,
    heading: 35,
    clue: 'Cascading Ottoman domes and six minarets standing opposite Hagia Sophia.'
  },
  {
    id: 'tr-cappadocia-goreme',
    name: 'Göreme Valley Road',
    city: 'Cappadocia',
    country: 'Turkey',
    flag: '🇹🇷',
    region: 'Asia',
    packs: ['world', 'streets', 'asia_africa_oceania'],
    lat: 38.6431,
    lng: 34.8289,
    heading: 85,
    clue: 'Honeycombed volcanic tuff fairy chimneys rising around a central Anatolian village.'
  },

  // ==================== AFRICA (10) ====================
  {
    id: 'za-capetown-bokaap',
    name: 'Bo-Kaap Chiappini Street',
    city: 'Cape Town',
    country: 'South Africa',
    flag: '🇿🇦',
    region: 'Africa',
    packs: ['world', 'landmarks', 'asia_africa_oceania'],
    lat: -33.9212,
    lng: 18.4148,
    heading: 185,
    clue: 'Lime, magenta, and cobalt Cape Malay terraced houses facing Table Mountain.'
  },
  {
    id: 'za-chapmans-peak',
    name: 'Chapman’s Peak Coastal Drive',
    city: 'Hout Bay',
    country: 'South Africa',
    flag: '🇿🇦',
    region: 'Africa',
    packs: ['world', 'streets', 'asia_africa_oceania'],
    lat: -34.0868,
    lng: 18.3613,
    heading: 345,
    clue: 'Cliff-hugging Atlantic mountain highway carved into dramatic granite headlands.'
  },
  {
    id: 'za-soweto-vilakazi',
    name: 'Vilakazi Street, Soweto',
    city: 'Johannesburg',
    country: 'South Africa',
    flag: '🇿🇦',
    region: 'Africa',
    packs: ['world', 'streets', 'asia_africa_oceania'],
    lat: -26.2389,
    lng: 27.9087,
    heading: 285,
    clue: 'Tree-lined historic red-brick avenue once home to two Nobel Peace Prize laureates.'
  },
  {
    id: 'ke-nairobi-kenyatta',
    name: 'Kenyatta Avenue',
    city: 'Nairobi',
    country: 'Kenya',
    flag: '🇰🇪',
    region: 'Africa',
    packs: ['world', 'streets', 'asia_africa_oceania'],
    lat: -1.2841,
    lng: 36.8219,
    heading: 120,
    clue: 'Wide boulevard flanked by jacaranda blooms and East African high-rises.'
  },
  {
    id: 'ke-mombasa-tusks',
    name: 'Moi Avenue Giant Tusks',
    city: 'Mombasa',
    country: 'Kenya',
    flag: '🇰🇪',
    region: 'Africa',
    packs: ['world', 'landmarks', 'asia_africa_oceania'],
    lat: -4.0630,
    lng: 39.6682,
    heading: 320,
    clue: 'Crisscrossing white elephant-tusk arches spanning a palm-shaded Swahili Coast road.'
  },
  {
    id: 'sn-dakar-independence',
    name: 'Place de l’Indépendance',
    city: 'Dakar',
    country: 'Senegal',
    flag: '🇸🇳',
    region: 'Africa',
    packs: ['world', 'streets', 'asia_africa_oceania'],
    lat: 14.6697,
    lng: -17.4316,
    heading: 90,
    clue: 'Yellow-and-black taxis circling a sunny West African capital square with French signs.'
  },
  {
    id: 'gh-accra-blackstar',
    name: 'Black Star Square',
    city: 'Accra',
    country: 'Ghana',
    flag: '🇬🇭',
    region: 'Africa',
    packs: ['world', 'landmarks', 'asia_africa_oceania'],
    lat: 5.5477,
    lng: -0.1927,
    heading: 170,
    clue: 'Monumental Independence Arch topped with a black star near the Gulf of Guinea.'
  },
  {
    id: 'tn-sidibousaid-street',
    name: 'Rue Habib Thameur',
    city: 'Sidi Bou Said',
    country: 'Tunisia',
    flag: '🇹🇳',
    region: 'Africa',
    packs: ['world', 'streets', 'asia_africa_oceania'],
    lat: 36.8711,
    lng: 10.3474,
    heading: 40,
    clue: 'Brilliant Mediterranean blue studded doors set into chalk-white North African walls.'
  },
  {
    id: 'bw-maun-road',
    name: 'Thamalakane River Bridge Road',
    city: 'Maun',
    country: 'Botswana',
    flag: '🇧🇼',
    region: 'Africa',
    packs: ['world', 'streets', 'asia_africa_oceania'],
    lat: -19.9833,
    lng: 23.4167,
    heading: 60,
    clue: 'Left-hand-drive safari gateway town on the sandy fringe of the Okavango Delta.'
  },
  {
    id: 'ng-lagos-victoria',
    name: 'Adeola Odeku Street, Victoria Island',
    city: 'Lagos',
    country: 'Nigeria',
    flag: '🇳🇬',
    region: 'Africa',
    packs: ['world', 'streets', 'asia_africa_oceania'],
    lat: 6.4281,
    lng: 3.4219,
    heading: 265,
    clue: 'Bustling coastal commercial district in West Africa’s largest metropolis.'
  },

  // ==================== OCEANIA (8) ====================
  {
    id: 'au-sydney-opera',
    name: 'Circular Quay & Opera House Walk',
    city: 'Sydney',
    country: 'Australia',
    flag: '🇦🇺',
    region: 'Oceania',
    packs: ['world', 'landmarks', 'asia_africa_oceania'],
    lat: -33.8587,
    lng: 151.2140,
    heading: 15,
    clue: 'Interlocking white sail shells gleaming above ferries on Port Jackson harbour.'
  },
  {
    id: 'au-melbourne-flinders',
    name: 'Flinders Street & Hosier Lane',
    city: 'Melbourne',
    country: 'Australia',
    flag: '🇦🇺',
    region: 'Oceania',
    packs: ['world', 'streets', 'asia_africa_oceania'],
    lat: -37.8165,
    lng: 144.9691,
    heading: 245,
    clue: 'Green-and-yellow trams rumbling past Edwardian sandstone domes and street art.'
  },
  {
    id: 'au-goldcoast-esplanade',
    name: 'Surfers Paradise Esplanade',
    city: 'Gold Coast',
    country: 'Australia',
    flag: '🇦🇺',
    region: 'Oceania',
    packs: ['world', 'streets', 'asia_africa_oceania'],
    lat: -28.0023,
    lng: 153.4312,
    heading: 170,
    clue: 'Glass high-rises bordering golden Pacific surf beaches in Queensland.'
  },
  {
    id: 'au-greatocean-apollo',
    name: 'Great Ocean Road',
    city: 'Apollo Bay',
    country: 'Australia',
    flag: '🇦🇺',
    region: 'Oceania',
    packs: ['world', 'streets', 'asia_africa_oceania'],
    lat: -38.7568,
    lng: 143.6716,
    heading: 205,
    clue: 'Eucalyptus headlands and sweeping southern ocean bays along Victoria’s coast.'
  },
  {
    id: 'nz-queenstown-lake',
    name: 'Marine Parade Lakefront',
    city: 'Queenstown',
    country: 'New Zealand',
    flag: '🇳🇿',
    region: 'Oceania',
    packs: ['world', 'landmarks', 'asia_africa_oceania'],
    lat: -45.0312,
    lng: 168.6626,
    heading: 135,
    clue: 'The Remarkables mountain range reflected in crystal-blue Lake Wakatipu.'
  },
  {
    id: 'nz-matamata-road',
    name: 'Buckland Road Countryside',
    city: 'Matamata',
    country: 'New Zealand',
    flag: '🇳🇿',
    region: 'Oceania',
    packs: ['world', 'streets', 'asia_africa_oceania'],
    lat: -37.8722,
    lng: 175.6830,
    heading: 250,
    clue: 'Emerald rolling Waikato sheep pastures straight out of Middle-earth.'
  },
  {
    id: 'nz-auckland-viaduct',
    name: 'Quay Street & Viaduct Harbour',
    city: 'Auckland',
    country: 'New Zealand',
    flag: '🇳🇿',
    region: 'Oceania',
    packs: ['world', 'streets', 'asia_africa_oceania'],
    lat: -36.8432,
    lng: 174.7634,
    heading: 220,
    clue: 'Sailing yacht masts beneath the needle spire of the Southern Hemisphere’s Sky Tower.'
  },
  {
    id: 'nz-christchurch-square',
    name: 'Cathedral Square',
    city: 'Christchurch',
    country: 'New Zealand',
    flag: '🇳🇿',
    region: 'Oceania',
    packs: ['world', 'streets', 'asia_africa_oceania'],
    lat: -43.5309,
    lng: 172.6365,
    heading: 270,
    clue: 'Vintage heritage tram tracks curving beside South Island stone architecture.'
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
  return `https://maps.google.com/maps?layer=c&cbll=${loc.lat},${loc.lng}&cbp=12,${heading},0,0,0&output=svembed`;
}

export function getPackLocations(packId = 'world') {
  if (!packId || packId === 'world') return [...LOCATIONS];
  const filtered = LOCATIONS.filter((loc) => Array.isArray(loc.packs) && loc.packs.includes(packId));
  return filtered.length > 0 ? filtered : [...LOCATIONS];
}

export function pickRoundLocations(packId = 'world', count = 8, usedIds = new Set()) {
  const pool = getPackLocations(packId);
  const unused = pool.filter((loc) => !usedIds.has(loc.id));
  const candidates = unused.length >= count ? unused : [...unused, ...shuffle(pool.filter((loc) => usedIds.has(loc.id)))];

  // Stratify across geographic regions so games tour the globe evenly
  const byRegion = new Map();
  for (const loc of candidates) {
    if (!byRegion.has(loc.region)) byRegion.set(loc.region, []);
    byRegion.get(loc.region).push(loc);
  }

  const regionBuckets = shuffle(
    Array.from(byRegion.values()).map((items) => shuffle(items))
  );

  const picked = [];
  const pickedIds = new Set();
  let pass = 0;

  while (picked.length < count && pass < 50) {
    let addedInPass = false;
    for (const bucket of regionBuckets) {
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
