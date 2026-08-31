import type { CategoryDefinition, CategoryId, GameDefinition, GameItem, GameMode, VisualMode } from '../game/types';
import { generatedActorFilmographyAuditAdditions } from './actorFilmographies.generated';
import { geographyCountries } from './geography.generated';
import { generatedAuthorBookLists, generatedCountryCityLists, generatedCountryLeaderLists } from './listGames.generated';

export const categories: CategoryDefinition[] = [
  {
    id: 'geography',
    name: 'Geography',
    blurb: 'Countries, capitals, landforms, rivers, states, and places worth pinning on a map.',
  },
  {
    id: 'history',
    name: 'History',
    blurb: 'Leaders, timelines, eras, and the people who moved the plot forward.',
  },
  {
    id: 'science',
    name: 'Science',
    blurb: 'Discoveries, symbols, planets, anatomy, inventions, and the names behind them.',
  },
  {
    id: 'sports',
    name: 'Sports',
    blurb: 'Winners, scorers, venues, championships, and dynasties.',
  },
  {
    id: 'culture',
    name: 'Culture',
    blurb: 'Books, movies, music, art, mythology, language, food, and landmarks of human taste.',
  },
];

type Region = 'World' | 'Africa' | 'Asia' | 'Europe' | 'North America' | 'South America' | 'Oceania';

type Place = {
  country: string;
  capital: string;
  continent: Region;
  aliases?: string[];
  countryAliases?: string[];
  x: number;
  y: number;
};

const places: Place[] = [
  { country: 'United States', capital: 'Washington, D.C.', continent: 'North America', aliases: ['Washington DC', 'DC'], countryAliases: ['USA', 'US', 'America'], x: 25, y: 38 },
  { country: 'Canada', capital: 'Ottawa', continent: 'North America', x: 24, y: 26 },
  { country: 'Mexico', capital: 'Mexico City', continent: 'North America', x: 21, y: 49 },
  { country: 'Cuba', capital: 'Havana', continent: 'North America', x: 29, y: 51 },
  { country: 'Guatemala', capital: 'Guatemala City', continent: 'North America', x: 24, y: 56 },
  { country: 'Brazil', capital: 'Brasilia', continent: 'South America', x: 38, y: 72 },
  { country: 'Argentina', capital: 'Buenos Aires', continent: 'South America', x: 34, y: 85 },
  { country: 'Chile', capital: 'Santiago', continent: 'South America', x: 29, y: 83 },
  { country: 'Peru', capital: 'Lima', continent: 'South America', x: 29, y: 68 },
  { country: 'Colombia', capital: 'Bogota', continent: 'South America', x: 31, y: 60 },
  { country: 'United Kingdom', capital: 'London', continent: 'Europe', aliases: ['London, England'], countryAliases: ['UK', 'Britain', 'Great Britain'], x: 47, y: 32 },
  { country: 'France', capital: 'Paris', continent: 'Europe', x: 49, y: 37 },
  { country: 'Germany', capital: 'Berlin', continent: 'Europe', x: 52, y: 35 },
  { country: 'Italy', capital: 'Rome', continent: 'Europe', x: 52, y: 43 },
  { country: 'Spain', capital: 'Madrid', continent: 'Europe', x: 46, y: 43 },
  { country: 'Russia', capital: 'Moscow', continent: 'Europe', x: 61, y: 31 },
  { country: 'Poland', capital: 'Warsaw', continent: 'Europe', x: 55, y: 35 },
  { country: 'Greece', capital: 'Athens', continent: 'Europe', x: 56, y: 48 },
  { country: 'Egypt', capital: 'Cairo', continent: 'Africa', x: 56, y: 52 },
  { country: 'Nigeria', capital: 'Abuja', continent: 'Africa', x: 50, y: 61 },
  { country: 'South Africa', capital: 'Pretoria', continent: 'Africa', x: 55, y: 82 },
  { country: 'Kenya', capital: 'Nairobi', continent: 'Africa', x: 59, y: 67 },
  { country: 'Morocco', capital: 'Rabat', continent: 'Africa', x: 46, y: 50 },
  { country: 'Ethiopia', capital: 'Addis Ababa', continent: 'Africa', x: 60, y: 61 },
  { country: 'China', capital: 'Beijing', continent: 'Asia', x: 76, y: 43 },
  { country: 'Japan', capital: 'Tokyo', continent: 'Asia', x: 88, y: 46 },
  { country: 'India', capital: 'New Delhi', continent: 'Asia', aliases: ['Delhi'], x: 70, y: 54 },
  { country: 'South Korea', capital: 'Seoul', continent: 'Asia', aliases: ['Seoul Special City'], x: 83, y: 44 },
  { country: 'Indonesia', capital: 'Jakarta', continent: 'Asia', x: 77, y: 72 },
  { country: 'Turkey', capital: 'Ankara', continent: 'Asia', x: 59, y: 47 },
  { country: 'Saudi Arabia', capital: 'Riyadh', continent: 'Asia', x: 61, y: 56 },
  { country: 'Australia', capital: 'Canberra', continent: 'Oceania', x: 83, y: 83 },
  { country: 'New Zealand', capital: 'Wellington', continent: 'Oceania', x: 93, y: 88 },
  { country: 'Fiji', capital: 'Suva', continent: 'Oceania', x: 96, y: 73 },
  { country: 'Papua New Guinea', capital: 'Port Moresby', continent: 'Oceania', aliases: ['Port Moresby'], countryAliases: ['PNG'], x: 86, y: 69 },
];

const usStates = [
  ['Alabama', 'AL', 'Montgomery', '01', 32.3777, -86.3006],
  ['Alaska', 'AK', 'Juneau', '02', 58.3019, -134.4197],
  ['Arizona', 'AZ', 'Phoenix', '04', 33.4481, -112.0971],
  ['Arkansas', 'AR', 'Little Rock', '05', 34.7465, -92.2896],
  ['California', 'CA', 'Sacramento', '06', 38.5767, -121.4934],
  ['Colorado', 'CO', 'Denver', '08', 39.7392, -104.9849],
  ['Connecticut', 'CT', 'Hartford', '09', 41.764, -72.6822],
  ['Delaware', 'DE', 'Dover', '10', 39.1573, -75.5197],
  ['Florida', 'FL', 'Tallahassee', '12', 30.4383, -84.2807],
  ['Georgia', 'GA', 'Atlanta', '13', 33.749, -84.388],
  ['Hawaii', 'HI', 'Honolulu', '15', 21.307, -157.8584],
  ['Idaho', 'ID', 'Boise', '16', 43.615, -116.2023],
  ['Illinois', 'IL', 'Springfield', '17', 39.7984, -89.654],
  ['Indiana', 'IN', 'Indianapolis', '18', 39.7684, -86.1581],
  ['Iowa', 'IA', 'Des Moines', '19', 41.5868, -93.625],
  ['Kansas', 'KS', 'Topeka', '20', 39.0473, -95.6752],
  ['Kentucky', 'KY', 'Frankfort', '21', 38.2009, -84.8733],
  ['Louisiana', 'LA', 'Baton Rouge', '22', 30.4515, -91.1871],
  ['Maine', 'ME', 'Augusta', '23', 44.3106, -69.7795],
  ['Maryland', 'MD', 'Annapolis', '24', 38.9784, -76.4922],
  ['Massachusetts', 'MA', 'Boston', '25', 42.3601, -71.0589],
  ['Michigan', 'MI', 'Lansing', '26', 42.7325, -84.5555],
  ['Minnesota', 'MN', 'Saint Paul', '27', 44.9537, -93.09],
  ['Mississippi', 'MS', 'Jackson', '28', 32.2988, -90.1848],
  ['Missouri', 'MO', 'Jefferson City', '29', 38.5767, -92.1735],
  ['Montana', 'MT', 'Helena', '30', 46.5891, -112.0391],
  ['Nebraska', 'NE', 'Lincoln', '31', 40.8136, -96.7026],
  ['Nevada', 'NV', 'Carson City', '32', 39.1638, -119.7674],
  ['New Hampshire', 'NH', 'Concord', '33', 43.2081, -71.5376],
  ['New Jersey', 'NJ', 'Trenton', '34', 40.2171, -74.7429],
  ['New Mexico', 'NM', 'Santa Fe', '35', 35.687, -105.9378],
  ['New York', 'NY', 'Albany', '36', 42.6526, -73.7562],
  ['North Carolina', 'NC', 'Raleigh', '37', 35.7796, -78.6382],
  ['North Dakota', 'ND', 'Bismarck', '38', 46.8083, -100.7837],
  ['Ohio', 'OH', 'Columbus', '39', 39.9612, -82.9988],
  ['Oklahoma', 'OK', 'Oklahoma City', '40', 35.4676, -97.5164],
  ['Oregon', 'OR', 'Salem', '41', 44.9429, -123.0351],
  ['Pennsylvania', 'PA', 'Harrisburg', '42', 40.2732, -76.8867],
  ['Rhode Island', 'RI', 'Providence', '44', 41.824, -71.4128],
  ['South Carolina', 'SC', 'Columbia', '45', 34.0007, -81.0348],
  ['South Dakota', 'SD', 'Pierre', '46', 44.3683, -100.351],
  ['Tennessee', 'TN', 'Nashville', '47', 36.1627, -86.7816],
  ['Texas', 'TX', 'Austin', '48', 30.2672, -97.7431],
  ['Utah', 'UT', 'Salt Lake City', '49', 40.7608, -111.891],
  ['Vermont', 'VT', 'Montpelier', '50', 44.2601, -72.5754],
  ['Virginia', 'VA', 'Richmond', '51', 37.5407, -77.436],
  ['Washington', 'WA', 'Olympia', '53', 47.0379, -122.9007],
  ['West Virginia', 'WV', 'Charleston', '54', 38.3498, -81.6326],
  ['Wisconsin', 'WI', 'Madison', '55', 43.0731, -89.4012],
  ['Wyoming', 'WY', 'Cheyenne', '56', 41.14, -104.8202],
].map(([state, abbr, capital, fips, capitalLat, capitalLon]) => ({
  id: `state-${(abbr as string).toLowerCase()}`,
  state: state as string,
  abbr: abbr as string,
  capital: capital as string,
  fips: fips as string,
  capitalLat: capitalLat as number,
  capitalLon: capitalLon as number,
}));

const mountainItems: GameItem[] = [
  item('everest', 'Highest mountain on Earth', 'Mount Everest', ['Everest'], 'Himalayas', 27.9881, 86.925),
  item('k2', 'Second-highest mountain on Earth', 'K2', ['Mount Godwin-Austen'], 'Karakoram', 35.8808, 76.5158),
  item('kangchenjunga', 'Third-highest mountain on Earth', 'Kangchenjunga', ['Kanchenjunga'], 'Himalayas', 27.7025, 88.1475),
  item('lhotse', 'Himalayan peak connected to Everest by the South Col', 'Lhotse', [], 'Himalayas', 27.9617, 86.933),
  item('makalu', 'Pyramid-shaped eight-thousander southeast of Everest', 'Makalu', [], 'Himalayas', 27.8897, 87.0889),
  item('cho-oyu', 'Eight-thousander near the Nepal-China border', 'Cho Oyu', [], 'Himalayas', 28.0942, 86.6608),
  item('aconcagua', 'Highest peak in South America', 'Aconcagua', [], 'Andes', -32.6532, -70.0109),
  item('denali', 'Highest peak in North America', 'Denali', ['Mount McKinley'], 'Alaska Range', 63.0695, -151.0074),
  item('kilimanjaro', 'Free-standing peak in Tanzania', 'Mount Kilimanjaro', ['Kilimanjaro'], 'Eastern Rift', -3.0674, 37.3556),
  item('mont-blanc', 'Highest peak in the Alps', 'Mont Blanc', [], 'Alps', 45.8326, 6.8652),
  item('matterhorn', 'Pyramid peak on the Switzerland-Italy border', 'Matterhorn', [], 'Alps', 45.9763, 7.6586),
  item('fuji', 'Iconic volcano near Tokyo', 'Mount Fuji', ['Fuji'], 'Honshu', 35.3606, 138.7274),
  item('elbrus', 'Highest peak in the Caucasus', 'Mount Elbrus', ['Elbrus'], 'Caucasus', 43.3499, 42.4453),
  item('kosciuszko', 'Highest mountain on mainland Australia', 'Mount Kosciuszko', ['Kosciuszko'], 'Great Dividing Range', -36.4559, 148.2636),
  item('vinson', 'Highest mountain in Antarctica', 'Vinson Massif', ['Mount Vinson'], 'Sentinel Range', -78.5254, -85.6171),
  item('puncak-jaya', 'Highest island peak in the world', 'Puncak Jaya', ['Carstensz Pyramid'], 'Sudirman Range', -4.0789, 137.1583),
  item('mauna-kea', 'Hawaiian volcano measured tallest from base to summit', 'Mauna Kea', [], 'Hawaii', 19.8207, -155.4681),
  item('rainier', 'Glaciated volcano overlooking Seattle', 'Mount Rainier', ['Rainier'], 'Cascade Range', 46.8523, -121.7603),
  item('olympus', 'Mythic highest mountain in Greece', 'Mount Olympus', ['Olympus'], 'Olympus Range', 40.0856, 22.3586),
  item('ararat', 'Prominent volcanic mountain in eastern Turkey', 'Mount Ararat', ['Ararat'], 'Armenian Highlands', 39.7022, 44.2983),
  item('etna', 'Active volcano in Sicily', 'Mount Etna', ['Etna'], 'Sicily', 37.751, 14.9934),
  item('vesuvius', 'Volcano that destroyed Pompeii', 'Mount Vesuvius', ['Vesuvius'], 'Campania', 40.8214, 14.4265),
  item('table-mountain', 'Flat-topped landmark above Cape Town', 'Table Mountain', [], 'South Africa', -33.9628, 18.4098),
  item('chimborazo', 'Ecuadorian peak farthest from Earth center', 'Chimborazo', [], 'Andes', -1.4692, -78.8175),
  item('cotopaxi', 'High active volcano in Ecuador', 'Cotopaxi', [], 'Andes', -0.6806, -78.4378),
  item('annapurna', 'Himalayan massif with a famous trekking circuit', 'Annapurna', [], 'Himalayas', 28.5961, 83.8203),
  item('nanga-parbat', 'Western Himalayan eight-thousander nicknamed Killer Mountain', 'Nanga Parbat', [], 'Himalayas', 35.2375, 74.5892),
  item('whitney', 'Highest peak in the contiguous United States', 'Mount Whitney', ['Whitney'], 'Sierra Nevada', 36.5786, -118.2923),
  item('ben-nevis', 'Highest mountain in Scotland and the UK', 'Ben Nevis', [], 'Grampian Mountains', 56.7969, -5.0037),
  item('cook', 'Highest mountain in New Zealand', 'Aoraki / Mount Cook', ['Mount Cook', 'Aoraki'], 'Southern Alps', -43.595, 170.1417),
];

const riverItems: GameItem[] = [
  item('nile', 'River flowing through Egypt and Sudan', 'Nile', ['Nile River'], 'Africa', 30.0444, 31.2357),
  item('amazon', 'Largest river system by discharge', 'Amazon', ['Amazon River'], 'South America', -3.4653, -62.2159),
  item('mississippi', 'Major river from Minnesota to the Gulf of Mexico', 'Mississippi', ['Mississippi River'], 'North America', 35.1495, -90.049),
  item('yangtze', 'Long river through central China', 'Yangtze', ['Yangtze River', 'Chang Jiang'], 'Asia', 30.5928, 114.3055),
  item('danube', 'River through Vienna, Budapest, and Belgrade', 'Danube', ['Danube River'], 'Europe', 47.4979, 19.0402),
  item('ganges', 'Sacred river of northern India and Bangladesh', 'Ganges', ['Ganga', 'Ganges River'], 'Asia', 25.3176, 82.9739),
  item('congo', 'Great river crossing central Africa', 'Congo', ['Congo River'], 'Africa', -4.3217, 15.3126),
  item('volga', 'Longest river in Europe', 'Volga', ['Volga River'], 'Europe', 55.7961, 49.1064),
  item('mekong', 'Southeast Asian river through Laos, Cambodia, and Vietnam', 'Mekong', ['Mekong River'], 'Asia', 15.870, 105.013),
  item('yellow', 'Northern Chinese river also called Huang He', 'Yellow River', ['Huang He'], 'Asia', 34.85, 113.65),
  item('indus', 'Major river of Pakistan and northwest India', 'Indus', ['Indus River'], 'Asia', 24.1, 67.5),
  item('euphrates', 'Mesopotamian river paired with the Tigris', 'Euphrates', ['Euphrates River'], 'Asia', 31.0, 47.4),
  item('tigris', 'Mesopotamian river flowing through Baghdad', 'Tigris', ['Tigris River'], 'Asia', 33.3152, 44.3661),
  item('rhine', 'River through Switzerland, Germany, and the Netherlands', 'Rhine', ['Rhine River'], 'Europe', 50.1109, 8.6821),
  item('seine', 'River through Paris', 'Seine', ['Seine River'], 'Europe', 48.8566, 2.3522),
  item('thames', 'River through London', 'Thames', ['River Thames'], 'Europe', 51.5072, -0.1276),
  item('po', 'Longest river in Italy', 'Po', ['Po River'], 'Europe', 45.0703, 7.6869),
  item('orinoco', 'Major river of Venezuela and Colombia', 'Orinoco', ['Orinoco River'], 'South America', 8.0, -62.0),
  item('parana', 'South American river through Brazil, Paraguay, and Argentina', 'Parana', ['Paraná', 'Parana River'], 'South America', -27.45, -58.98),
  item('colorado', 'River that carved the Grand Canyon', 'Colorado', ['Colorado River'], 'North America', 36.1069, -112.1129),
  item('rio-grande', 'River along much of the US-Mexico border', 'Rio Grande', ['Río Grande'], 'North America', 29.32, -100.93),
  item('st-lawrence', 'River draining the Great Lakes to the Atlantic', 'Saint Lawrence', ['St Lawrence', 'St. Lawrence River'], 'North America', 45.5019, -73.5674),
  item('mackenzie', 'Major river system of northwestern Canada', 'Mackenzie', ['Mackenzie River'], 'North America', 67.45, -133.75),
  item('yukon', 'Great river of Alaska and Yukon', 'Yukon', ['Yukon River'], 'North America', 64.84, -147.72),
  item('niger', 'West African river bending through Mali and Nigeria', 'Niger', ['Niger River'], 'Africa', 12.65, -8.0),
  item('zambezi', 'River of Victoria Falls', 'Zambezi', ['Zambezi River'], 'Africa', -17.9243, 25.8572),
  item('orange', 'River of southern Africa', 'Orange', ['Orange River'], 'Africa', -28.6, 17.4),
  item('murray', 'Major river of southeastern Australia', 'Murray', ['Murray River'], 'Oceania', -34.72, 143.25),
  item('darling', 'Major tributary system of the Murray in Australia', 'Darling', ['Darling River'], 'Oceania', -32.25, 142.15),
  item('waikato', 'Longest river in New Zealand', 'Waikato', ['Waikato River'], 'Oceania', -37.78, 175.28),
];

const landmarkItems: GameItem[] = [
  item('statue-liberty', 'New York Harbor copper landmark', 'Statue of Liberty', ['Liberty Enlightening the World'], 'United States', 40.6892, -74.0445),
  item('temple-mount', 'Jerusalem holy hill', 'Temple Mount', ['Haram al-Sharif'], 'Israel', 31.778, 35.2354),
  item('machu-picchu', 'Incan citadel above the Urubamba Valley', 'Machu Picchu', [], 'Peru', -13.1631, -72.545),
  item('taj-mahal', 'White marble mausoleum in Agra', 'Taj Mahal', [], 'India', 27.1751, 78.0421),
  item('great-wall', 'Ancient fortifications across northern China', 'Great Wall of China', ['Great Wall'], 'China', 40.4319, 116.5704),
  item('petra', 'Rose-colored rock-cut city in Jordan', 'Petra', [], 'Jordan', 30.3285, 35.4444),
  item('angkor-wat', 'Temple complex near Siem Reap', 'Angkor Wat', [], 'Cambodia', 13.4125, 103.867),
  item('sydney-opera', 'Harbor performing arts landmark', 'Sydney Opera House', [], 'Australia', -33.8568, 151.2153),
  item('eiffel-tower', 'Iron lattice tower in Paris', 'Eiffel Tower', [], 'France', 48.8584, 2.2945),
  item('colosseum', 'Ancient amphitheater in Rome', 'Colosseum', ['Roman Colosseum'], 'Italy', 41.8902, 12.4922),
  item('christ-redeemer', 'Art deco statue above Rio de Janeiro', 'Christ the Redeemer', ['Cristo Redentor'], 'Brazil', -22.9519, -43.2105),
  item('pyramids-giza', 'Ancient pyramid complex near Cairo', 'Pyramids of Giza', ['Great Pyramid of Giza'], 'Egypt', 29.9792, 31.1342),
  item('stonehenge', 'Prehistoric stone circle in Wiltshire', 'Stonehenge', [], 'United Kingdom', 51.1789, -1.8262),
  item('acropolis', 'Ancient citadel above Athens', 'Acropolis of Athens', ['Acropolis'], 'Greece', 37.9715, 23.7257),
  item('burj-khalifa', 'World tallest building in Dubai', 'Burj Khalifa', [], 'United Arab Emirates', 25.1972, 55.2744),
  item('sagrada-familia', 'Gaudi basilica in Barcelona', 'Sagrada Familia', ['La Sagrada Familia'], 'Spain', 41.4036, 2.1744),
  item('mount-rushmore', 'Presidential sculpture in South Dakota', 'Mount Rushmore', [], 'United States', 43.8791, -103.4591),
  item('golden-gate', 'Suspension bridge in San Francisco', 'Golden Gate Bridge', [], 'United States', 37.8199, -122.4783),
  item('neuschwanstein', 'Fairy-tale castle in Bavaria', 'Neuschwanstein Castle', ['Neuschwanstein'], 'Germany', 47.5576, 10.7498),
  item('alhambra', 'Palace and fortress in Granada', 'Alhambra', [], 'Spain', 37.1761, -3.5881),
  item('tower-bridge', 'Bascule bridge across the Thames', 'Tower Bridge', [], 'United Kingdom', 51.5055, -0.0754),
  item('forbidden-city', 'Imperial palace complex in Beijing', 'Forbidden City', [], 'China', 39.9163, 116.3972),
  item('mount-fuji-landmark', 'Sacred volcanic landmark visible from Tokyo region', 'Mount Fuji', ['Fuji'], 'Japan', 35.3606, 138.7274),
  item('uluru', 'Massive sandstone monolith in central Australia', 'Uluru', ['Ayers Rock'], 'Australia', -25.3444, 131.0369),
  item('chichen-itza', 'Maya step pyramid complex in Yucatan', 'Chichen Itza', ['Chichén Itzá'], 'Mexico', 20.6843, -88.5678),
  item('burj-al-arab', 'Sail-shaped hotel in Dubai', 'Burj Al Arab', [], 'United Arab Emirates', 25.1412, 55.1853),
  item('louvre', 'Paris museum with the glass pyramid', 'Louvre', ['Louvre Museum'], 'France', 48.8606, 2.3376),
  item('vatican', 'Catholic city-state landmark in Rome', 'Vatican City', ['The Vatican'], 'Vatican City', 41.9029, 12.4534),
  item('hagia-sophia', 'Byzantine landmark in Istanbul', 'Hagia Sophia', ['Aya Sofya'], 'Türkiye', 41.0086, 28.9802),
  item('blue-mosque', 'Historic mosque facing Hagia Sophia', 'Blue Mosque', ['Sultan Ahmed Mosque'], 'Türkiye', 41.0054, 28.9768),
];

const dinosaurTypes: Array<[string, string, string[]?]> = [
  ['Acrocanthosaurus', 'Early Cretaceous allosauroid theropod from North America'],
  ['Alamosaurus', 'Late Cretaceous titanosaur sauropod from North America'],
  ['Albertosaurus', 'Late Cretaceous tyrannosaur from western North America'],
  ['Allosaurus', 'Large Jurassic theropod predator'],
  ['Amargasaurus', 'Early Cretaceous sauropod with tall neck spines'],
  ['Ankylosaurus', 'Armored Late Cretaceous dinosaur with a tail club'],
  ['Apatosaurus', 'Large Jurassic sauropod', ['Brontosaurus excelsus group']],
  ['Argentinosaurus', 'Giant Cretaceous titanosaur sauropod'],
  ['Baryonyx', 'Fish-eating spinosaurid theropod'],
  ['Brachiosaurus', 'High-shouldered Jurassic sauropod'],
  ['Brontosaurus', 'Massive Jurassic sauropod'],
  ['Camarasaurus', 'Common Jurassic sauropod with a boxy skull'],
  ['Carcharodontosaurus', 'Giant African theropod named for shark-like teeth'],
  ['Carnotaurus', 'Horned South American abelisaurid theropod'],
  ['Centrosaurus', 'Ceratopsian dinosaur with a large nasal horn'],
  ['Ceratosaurus', 'Jurassic theropod with a horned snout'],
  ['Citipati', 'Crested oviraptorid theropod'],
  ['Coelophysis', 'Slender early theropod from the Late Triassic'],
  ['Compsognathus', 'Small Jurassic theropod'],
  ['Corythosaurus', 'Duck-billed dinosaur with a helmet-like crest'],
  ['Daspletosaurus', 'Tyrannosaur closely related to Tyrannosaurus'],
  ['Deinonychus', 'Sickle-clawed dromaeosaurid theropod'],
  ['Dilophosaurus', 'Early Jurassic theropod with paired head crests'],
  ['Diplodocus', 'Long-tailed Jurassic sauropod'],
  ['Dreadnoughtus', 'Giant Cretaceous titanosaur sauropod'],
  ['Dryosaurus', 'Fast-running Jurassic ornithopod'],
  ['Edmontosaurus', 'Large hadrosaur from the Late Cretaceous'],
  ['Eoraptor', 'Early dinosaur from the Late Triassic'],
  ['Euoplocephalus', 'Armored ankylosaurid dinosaur'],
  ['Gallimimus', 'Ostrich-like ornithomimid theropod'],
  ['Giganotosaurus', 'Giant South American theropod'],
  ['Hadrosaurus', 'Namesake duck-billed dinosaur'],
  ['Herrerasaurus', 'Early carnivorous dinosaur from Argentina'],
  ['Hesperosaurus', 'Jurassic stegosaur from North America'],
  ['Heterodontosaurus', 'Small ornithischian with varied tooth shapes'],
  ['Hypsilophodon', 'Small agile ornithopod'],
  ['Iguanodon', 'Thumb-spiked ornithopod from the Early Cretaceous'],
  ['Kentrosaurus', 'African stegosaur with shoulder spikes'],
  ['Lambeosaurus', 'Crested hadrosaur from North America'],
  ['Leaellynasaura', 'Small Australian ornithopod'],
  ['Lesothosaurus', 'Small early ornithischian'],
  ['Maiasaura', 'Hadrosaur famous for nesting evidence'],
  ['Mamenchisaurus', 'Chinese sauropod with an extremely long neck'],
  ['Megalosaurus', 'Historically first named non-avian dinosaur genus'],
  ['Microraptor', 'Small four-winged dromaeosaurid'],
  ['Minmi', 'Small armored dinosaur from Australia'],
  ['Mononykus', 'Small alvarezsaurid with one large claw'],
  ['Muttaburrasaurus', 'Large Australian ornithopod'],
  ['Nigersaurus', 'Wide-mouthed sauropod from Africa'],
  ['Nodosaurus', 'Armored nodosaurid dinosaur'],
  ['Ornithomimus', 'Ostrich-like theropod'],
  ['Ouranosaurus', 'Sail-backed iguanodontian ornithopod'],
  ['Oviraptor', 'Beaked oviraptorosaur theropod'],
  ['Pachycephalosaurus', 'Dome-headed Late Cretaceous dinosaur'],
  ['Parasaurolophus', 'Hadrosaur with a long backward crest'],
  ['Patagotitan', 'Giant Patagonian titanosaur sauropod'],
  ['Plateosaurus', 'Large Late Triassic sauropodomorph'],
  ['Protoceratops', 'Small hornless ceratopsian from Mongolia'],
  ['Psittacosaurus', 'Parrot-beaked early ceratopsian'],
  ['Saltasaurus', 'Armored titanosaur sauropod'],
  ['Saurolophus', 'Duck-billed dinosaur with a spike-like crest'],
  ['Sauropelta', 'Armored nodosaurid from the Early Cretaceous'],
  ['Scutellosaurus', 'Small armored early ornithischian'],
  ['Shantungosaurus', 'Very large hadrosaur from China'],
  ['Sinosauropteryx', 'Small feathered theropod'],
  ['Spinosaurus', 'Sail-backed spinosaurid theropod'],
  ['Stegosaurus', 'Plated Jurassic dinosaur with tail spikes'],
  ['Struthiomimus', 'Ostrich-mimic theropod from North America'],
  ['Styracosaurus', 'Ceratopsian with long frill spikes'],
  ['Suchomimus', 'Crocodile-snouted spinosaurid theropod'],
  ['Tarbosaurus', 'Asian tyrannosaur from the Late Cretaceous'],
  ['Tenontosaurus', 'Large ornithopod associated with Deinonychus fossils'],
  ['Therizinosaurus', 'Long-clawed therizinosaurid theropod'],
  ['Torosaurus', 'Large ceratopsian with a long frill'],
  ['Triceratops', 'Three-horned ceratopsian dinosaur'],
  ['Tsintaosaurus', 'Crested hadrosaur from China'],
  ['Tyrannosaurus', 'Famous Late Cretaceous apex predator', ['T. rex', 'T rex', 'Tyrannosaurus rex']],
  ['Utahraptor', 'Large sickle-clawed dromaeosaurid'],
  ['Velociraptor', 'Small sickle-clawed dromaeosaurid theropod'],
  ['Yutyrannus', 'Large feathered tyrannosauroid'],
];

const dinosaurImageUrls: Record<string, string> = {
  Tyrannosaurus: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Tyrannosaurus_Rex_Holotype.jpg/330px-Tyrannosaurus_Rex_Holotype.jpg',
  Triceratops: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/LA-Triceratops_mount-2.jpg/330px-LA-Triceratops_mount-2.jpg',
  Velociraptor: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Velociraptor_skeleton_white_background.jpg/330px-Velociraptor_skeleton_white_background.jpg',
  Stegosaurus: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Journal.pone.0138352.g001A.jpg/330px-Journal.pone.0138352.g001A.jpg',
  Brachiosaurus: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Brachiosaurus_mount.jpg/330px-Brachiosaurus_mount.jpg',
  Brontosaurus: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Brontosaurus_excelsus_remount_in_the_Peabody_Museum.jpg/330px-Brontosaurus_excelsus_remount_in_the_Peabody_Museum.jpg',
  Apatosaurus: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Apatosaurus_louisae_-_CM.jpg/330px-Apatosaurus_louisae_-_CM.jpg',
  Diplodocus: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/CM_Diplodocus.jpg/330px-CM_Diplodocus.jpg',
  Allosaurus: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/WLA_hmns_Allosaurus_White_Background.jpg/330px-WLA_hmns_Allosaurus_White_Background.jpg',
  Ankylosaurus: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/Ankylosaur_head_-_cast_-_Custer_County_Montana_-_Museum_of_the_Rockies_-_2013-07-08.jpg/330px-Ankylosaur_head_-_cast_-_Custer_County_Montana_-_Museum_of_the_Rockies_-_2013-07-08.jpg',
  Spinosaurus: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/FSAC-KK-11888.jpg/330px-FSAC-KK-11888.jpg',
  Iguanodon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Iguanodon_de_Bernissart_IRSNB_01.JPG/330px-Iguanodon_de_Bernissart_IRSNB_01.JPG',
  Parasaurolophus: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/FMNH_Parasaurolophus_fossil.jpg/330px-FMNH_Parasaurolophus_fossil.jpg',
  Pachycephalosaurus: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Pachycephalosaurus_wyomingensis_ROM.jpg/330px-Pachycephalosaurus_wyomingensis_ROM.jpg',
  Carnotaurus: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Carnotaurus%2C_Chlup%C3%A1%C4%8D_Museum%2C_Prague-2.jpg/330px-Carnotaurus%2C_Chlup%C3%A1%C4%8D_Museum%2C_Prague-2.jpg',
  Giganotosaurus: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Giganotosaurus_at_Fernbank.jpg/330px-Giganotosaurus_at_Fernbank.jpg',
  Carcharodontosaurus: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Ultimate_Dinosaurs_Carcharodontosaurus.jpg/330px-Ultimate_Dinosaurs_Carcharodontosaurus.jpg',
  Utahraptor: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/BYU_Utahraptor_skeletal_mount.jpg/330px-BYU_Utahraptor_skeletal_mount.jpg',
  Compsognathus: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Compy.jpg/330px-Compy.jpg',
  Corythosaurus: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Carnegie_Corythosaurus.jpg/330px-Carnegie_Corythosaurus.jpg',
  Saurolophus: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Saurolophus_mount.jpg/330px-Saurolophus_mount.jpg',
  Protoceratops: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Andrewsi.jpg/330px-Andrewsi.jpg',
  Torosaurus: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Tiny_the_Torosaurus.jpg/330px-Tiny_the_Torosaurus.jpg',
  Psittacosaurus: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/The_Childrens_Museum_of_Indianapolis_-_Psittacosaurus_skeleton_cast.jpg/330px-The_Childrens_Museum_of_Indianapolis_-_Psittacosaurus_skeleton_cast.jpg',
  Gallimimus: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Gallimimus_bullatus.001_-_Natural_History_Museum_of_London.JPG/330px-Gallimimus_bullatus.001_-_Natural_History_Museum_of_London.JPG',
  Therizinosaurus: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Therizinosaurus_arms.jpg/330px-Therizinosaurus_arms.jpg',
  Camarasaurus: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/Camarasaurus_lentus_Carnegie.jpg/330px-Camarasaurus_lentus_Carnegie.jpg',
  Argentinosaurus: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Argentinosaurus_skeleton%2C_PLoS_ONE.png/330px-Argentinosaurus_skeleton%2C_PLoS_ONE.png',
  Euoplocephalus: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Euoplocephalus_TMP_1991.127.1.tif/lossy-page1-330px-Euoplocephalus_TMP_1991.127.1.tif.jpg',
};

const scientists = [
  ['Isaac Newton', 'laws of motion and universal gravitation', 'Newton'],
  ['Marie Curie', 'research on radioactivity', 'Curie'],
  ['Charles Darwin', 'evolution by natural selection', 'Darwin'],
  ['Albert Einstein', 'theory of relativity', 'Einstein'],
  ['Rosalind Franklin', 'DNA X-ray diffraction work', 'Franklin'],
  ['Nikola Tesla', 'AC electrical systems', 'Tesla'],
  ['Ada Lovelace', 'early computer algorithm', 'Lovelace'],
  ['Louis Pasteur', 'pasteurization and germ theory work', 'Pasteur'],
  ['Katherine Johnson', 'NASA orbital calculations', 'Johnson'],
  ['Tim Berners-Lee', 'World Wide Web', 'Berners Lee'],
  ['Galileo Galilei', 'telescopic astronomy and heliocentrism advocacy', 'Galileo'],
  ['Johannes Kepler', 'laws of planetary motion', 'Kepler'],
  ['Michael Faraday', 'electromagnetic induction', 'Faraday'],
  ['James Clerk Maxwell', 'classical electromagnetic theory', 'Maxwell'],
  ['Dmitri Mendeleev', 'periodic table organization', 'Mendeleev'],
  ['Gregor Mendel', 'foundational laws of inheritance', 'Mendel'],
  ['Antoine Lavoisier', 'law of conservation of mass and modern chemistry', 'Lavoisier'],
  ['Max Planck', 'quantum theory', 'Planck'],
  ['Niels Bohr', 'atomic structure model', 'Bohr'],
  ['Enrico Fermi', 'first nuclear reactor work', 'Fermi'],
  ['Alan Turing', 'theoretical computer science and codebreaking', 'Turing'],
  ['Grace Hopper', 'compiler work and COBOL influence', 'Hopper'],
  ['Jane Goodall', 'chimpanzee behavior research', 'Goodall'],
  ['Rachel Carson', 'environmental science and Silent Spring', 'Carson'],
  ['Barbara McClintock', 'transposable genetic elements', 'McClintock'],
  ['Chien-Shiung Wu', 'parity violation experiment', 'Wu'],
  ['Lise Meitner', 'nuclear fission explanation', 'Meitner'],
  ['Vera Rubin', 'galaxy rotation evidence for dark matter', 'Rubin'],
  ['Sally Ride', 'first American woman in space', 'Ride'],
  ['Stephen Hawking', 'black hole radiation theory', 'Hawking'],
];

const elements = [
  ['H', 'Hydrogen'], ['He', 'Helium'], ['Li', 'Lithium'], ['Be', 'Beryllium'], ['B', 'Boron'], ['C', 'Carbon'],
  ['N', 'Nitrogen'], ['O', 'Oxygen'], ['F', 'Fluorine'], ['Ne', 'Neon'], ['Na', 'Sodium'], ['Mg', 'Magnesium'],
  ['Al', 'Aluminum'], ['Si', 'Silicon'], ['P', 'Phosphorus'], ['S', 'Sulfur'], ['Cl', 'Chlorine'], ['Ar', 'Argon'],
  ['K', 'Potassium'], ['Ca', 'Calcium'], ['Sc', 'Scandium'], ['Ti', 'Titanium'], ['V', 'Vanadium'], ['Cr', 'Chromium'],
  ['Mn', 'Manganese'], ['Fe', 'Iron'], ['Co', 'Cobalt'], ['Ni', 'Nickel'], ['Cu', 'Copper'], ['Zn', 'Zinc'],
  ['Ga', 'Gallium'], ['Ge', 'Germanium'], ['As', 'Arsenic'], ['Se', 'Selenium'], ['Br', 'Bromine'], ['Kr', 'Krypton'],
  ['Rb', 'Rubidium'], ['Sr', 'Strontium'], ['Y', 'Yttrium'], ['Zr', 'Zirconium'], ['Nb', 'Niobium'], ['Mo', 'Molybdenum'],
  ['Tc', 'Technetium'], ['Ru', 'Ruthenium'], ['Rh', 'Rhodium'], ['Pd', 'Palladium'], ['Ag', 'Silver'], ['Cd', 'Cadmium'],
  ['In', 'Indium'], ['Sn', 'Tin'], ['Sb', 'Antimony'], ['Te', 'Tellurium'], ['I', 'Iodine'], ['Xe', 'Xenon'],
  ['Cs', 'Cesium'], ['Ba', 'Barium'], ['La', 'Lanthanum'], ['Ce', 'Cerium'], ['Pr', 'Praseodymium'], ['Nd', 'Neodymium'],
  ['Pm', 'Promethium'], ['Sm', 'Samarium'], ['Eu', 'Europium'], ['Gd', 'Gadolinium'], ['Tb', 'Terbium'], ['Dy', 'Dysprosium'],
  ['Ho', 'Holmium'], ['Er', 'Erbium'], ['Tm', 'Thulium'], ['Yb', 'Ytterbium'], ['Lu', 'Lutetium'], ['Hf', 'Hafnium'],
  ['Ta', 'Tantalum'], ['W', 'Tungsten'], ['Re', 'Rhenium'], ['Os', 'Osmium'], ['Ir', 'Iridium'], ['Pt', 'Platinum'],
  ['Au', 'Gold'], ['Hg', 'Mercury'], ['Tl', 'Thallium'], ['Pb', 'Lead'], ['Bi', 'Bismuth'], ['Po', 'Polonium'],
  ['At', 'Astatine'], ['Rn', 'Radon'], ['Fr', 'Francium'], ['Ra', 'Radium'], ['Ac', 'Actinium'], ['Th', 'Thorium'],
  ['Pa', 'Protactinium'], ['U', 'Uranium'], ['Np', 'Neptunium'], ['Pu', 'Plutonium'], ['Am', 'Americium'], ['Cm', 'Curium'],
  ['Bk', 'Berkelium'], ['Cf', 'Californium'], ['Es', 'Einsteinium'], ['Fm', 'Fermium'], ['Md', 'Mendelevium'], ['No', 'Nobelium'],
  ['Lr', 'Lawrencium'], ['Rf', 'Rutherfordium'], ['Db', 'Dubnium'], ['Sg', 'Seaborgium'], ['Bh', 'Bohrium'], ['Hs', 'Hassium'],
  ['Mt', 'Meitnerium'], ['Ds', 'Darmstadtium'], ['Rg', 'Roentgenium'], ['Cn', 'Copernicium'], ['Nh', 'Nihonium'], ['Fl', 'Flerovium'],
  ['Mc', 'Moscovium'], ['Lv', 'Livermorium'], ['Ts', 'Tennessine'], ['Og', 'Oganesson'],
];

const planets = [
  ['Mercury', 'closest planet to the Sun'],
  ['Venus', 'hottest planet'],
  ['Earth', 'the only known planet with life'],
  ['Mars', 'the red planet'],
  ['Jupiter', 'largest planet'],
  ['Saturn', 'planet famous for bright rings'],
  ['Uranus', 'ice giant with extreme axial tilt'],
  ['Neptune', 'outermost major planet'],
];

const planetDiagram = {
  Mercury: { x: 160, y: 138, radius: 7, color: '#b9aaa0' },
  Venus: { x: 230, y: 126, radius: 11, color: '#e1b76b' },
  Earth: { x: 315, y: 142, radius: 12, color: '#5ba5d6' },
  Mars: { x: 402, y: 130, radius: 9, color: '#c86848' },
  Jupiter: { x: 560, y: 138, radius: 29, color: '#d9ad7c' },
  Saturn: { x: 700, y: 126, radius: 25, color: '#d9c27a' },
  Uranus: { x: 825, y: 142, radius: 18, color: '#8dd0d6' },
  Neptune: { x: 928, y: 130, radius: 18, color: '#547bd8' },
} satisfies Record<string, { x: number; y: number; radius: number; color: string }>;

type AnatomyRow = {
  name: string;
  region: string;
  x: number;
  y: number;
  radius?: number;
  aliases?: string[];
};

const majorMuscles: AnatomyRow[] = [
  { name: 'Frontalis', region: 'forehead, front', x: 250, y: 64, aliases: ['Forehead muscle'] },
  { name: 'Temporalis', region: 'temple, front', x: 220, y: 82 },
  { name: 'Orbicularis oculi', region: 'eye, front', x: 250, y: 86, aliases: ['Eye muscle'] },
  { name: 'Masseter', region: 'jaw, front', x: 226, y: 112, aliases: ['Jaw muscle'] },
  { name: 'Orbicularis oris', region: 'mouth, front', x: 250, y: 116, aliases: ['Mouth muscle'] },
  { name: 'Sternocleidomastoid', region: 'neck, front', x: 224, y: 152, aliases: ['SCM'] },
  { name: 'Trapezius', region: 'upper back and neck, back', x: 650, y: 155, aliases: ['Traps'] },
  { name: 'Deltoid', region: 'shoulder, front', x: 178, y: 206, aliases: ['Delts'] },
  { name: 'Pectoralis major', region: 'chest, front', x: 250, y: 218, aliases: ['Pecs', 'Pectorals'] },
  { name: 'Serratus anterior', region: 'side ribs, front', x: 296, y: 266, aliases: ['Serratus'] },
  { name: 'Rectus abdominis', region: 'abdomen, front', x: 250, y: 308, aliases: ['Abs', 'Abdominals'] },
  { name: 'External oblique', region: 'side abdomen, front', x: 296, y: 324, aliases: ['Obliques'] },
  { name: 'Latissimus dorsi', region: 'mid back, back', x: 650, y: 270, aliases: ['Lats'] },
  { name: 'Rhomboids', region: 'upper back, back', x: 650, y: 216, aliases: ['Rhomboid'] },
  { name: 'Infraspinatus', region: 'shoulder blade, back', x: 607, y: 220 },
  { name: 'Teres major', region: 'rear shoulder, back', x: 607, y: 250 },
  { name: 'Erector spinae', region: 'spine, back', x: 650, y: 326, aliases: ['Spinal erectors'] },
  { name: 'Biceps brachii', region: 'upper arm, front', x: 142, y: 292, aliases: ['Biceps'] },
  { name: 'Brachialis', region: 'upper arm, front', x: 170, y: 318 },
  { name: 'Brachioradialis', region: 'forearm, front', x: 132, y: 374 },
  { name: 'Forearm flexors', region: 'forearm, front', x: 364, y: 390, aliases: ['Wrist flexors'] },
  { name: 'Forearm extensors', region: 'forearm, back', x: 543, y: 374, aliases: ['Wrist extensors'] },
  { name: 'Triceps brachii', region: 'upper arm, back', x: 555, y: 306, aliases: ['Triceps'] },
  { name: 'Gluteus maximus', region: 'buttock, back', x: 650, y: 390, aliases: ['Glutes'] },
  { name: 'Gluteus medius', region: 'hip, back', x: 608, y: 366 },
  { name: 'Iliopsoas', region: 'hip, front', x: 220, y: 386, aliases: ['Hip flexors'] },
  { name: 'Tensor fasciae latae', region: 'outer hip, front', x: 205, y: 418, aliases: ['TFL'] },
  { name: 'Sartorius', region: 'thigh, front', x: 222, y: 462 },
  { name: 'Adductor longus', region: 'inner thigh, front', x: 278, y: 452, aliases: ['Adductors'] },
  { name: 'Gracilis', region: 'inner thigh, front', x: 272, y: 498 },
  { name: 'Rectus femoris', region: 'thigh, front', x: 250, y: 468 },
  { name: 'Vastus lateralis', region: 'outer thigh, front', x: 215, y: 488 },
  { name: 'Vastus medialis', region: 'inner thigh, front', x: 280, y: 502 },
  { name: 'Quadriceps femoris', region: 'thigh, front', x: 250, y: 508, aliases: ['Quadriceps', 'Quads'] },
  { name: 'Hamstrings', region: 'thigh, back', x: 650, y: 478, aliases: ['Hamstring'] },
  { name: 'Biceps femoris', region: 'outer thigh, back', x: 612, y: 486 },
  { name: 'Semitendinosus', region: 'inner thigh, back', x: 666, y: 496 },
  { name: 'Semimembranosus', region: 'inner thigh, back', x: 688, y: 476 },
  { name: 'Gastrocnemius', region: 'calf, back', x: 624, y: 560, aliases: ['Calf muscle', 'Calves'] },
  { name: 'Soleus', region: 'lower calf, back', x: 676, y: 570 },
  { name: 'Tibialis anterior', region: 'shin, front', x: 226, y: 570, aliases: ['Shin muscle'] },
  { name: 'Fibularis longus', region: 'outer lower leg, front', x: 285, y: 558, aliases: ['Peroneus longus'] },
];

const majorBones: AnatomyRow[] = [
  { name: 'Skull', region: 'head, front', x: 250, y: 78, aliases: ['Cranium'] },
  { name: 'Frontal bone', region: 'forehead, front', x: 250, y: 55 },
  { name: 'Temporal bone', region: 'temple, front', x: 220, y: 82 },
  { name: 'Zygomatic bone', region: 'cheek, front', x: 225, y: 100, aliases: ['Cheekbone'] },
  { name: 'Maxilla', region: 'upper jaw, front', x: 250, y: 108, aliases: ['Upper jaw'] },
  { name: 'Mandible', region: 'lower jaw, front', x: 250, y: 126, aliases: ['Jawbone', 'Lower jaw'] },
  { name: 'Cervical vertebrae', region: 'neck, front', x: 250, y: 154, aliases: ['Neck vertebrae'] },
  { name: 'Clavicle', region: 'collarbone, front', x: 206, y: 178, aliases: ['Collarbone'] },
  { name: 'Scapula', region: 'shoulder blade, front', x: 302, y: 206, aliases: ['Shoulder blade'] },
  { name: 'Sternum', region: 'chest, front', x: 250, y: 224, aliases: ['Breastbone'] },
  { name: 'Ribs', region: 'chest, front', x: 250, y: 252, aliases: ['Rib cage'] },
  { name: 'Thoracic vertebrae', region: 'mid spine, front', x: 250, y: 252 },
  { name: 'Lumbar vertebrae', region: 'lower spine, front', x: 250, y: 330 },
  { name: 'Vertebral column', region: 'spine, front', x: 250, y: 286, aliases: ['Spine', 'Backbone'] },
  { name: 'Sacrum', region: 'pelvis, front', x: 250, y: 388 },
  { name: 'Coccyx', region: 'tailbone, front', x: 250, y: 414, aliases: ['Tailbone'] },
  { name: 'Pelvis', region: 'pelvis, front', x: 250, y: 388 },
  { name: 'Ilium', region: 'hip, front', x: 218, y: 374 },
  { name: 'Ischium', region: 'lower pelvis, front', x: 222, y: 412 },
  { name: 'Pubis', region: 'pubic pelvis, front', x: 250, y: 410 },
  { name: 'Humerus', region: 'upper arm, front', x: 154, y: 270, aliases: ['Upper arm bone'] },
  { name: 'Radius', region: 'forearm, front', x: 128, y: 360, aliases: ['Thumb-side forearm bone'] },
  { name: 'Ulna', region: 'forearm, front', x: 154, y: 364, aliases: ['Pinky-side forearm bone'] },
  { name: 'Carpals', region: 'wrist, front', x: 120, y: 428, aliases: ['Wrist bones'] },
  { name: 'Metacarpals', region: 'hand, front', x: 108, y: 458, aliases: ['Hand bones'] },
  { name: 'Hand phalanges', region: 'fingers, front', x: 96, y: 490, aliases: ['Finger bones', 'Fingers'] },
  { name: 'Femur', region: 'thigh, front', x: 224, y: 490, aliases: ['Thigh bone'] },
  { name: 'Patella', region: 'knee, front', x: 224, y: 552, aliases: ['Kneecap'] },
  { name: 'Tibia', region: 'shin, front', x: 224, y: 620, aliases: ['Shinbone', 'Shin bone'] },
  { name: 'Fibula', region: 'outer lower leg, front', x: 272, y: 616, aliases: ['Calf bone'] },
  { name: 'Tarsals', region: 'ankle, front', x: 224, y: 704, aliases: ['Ankle bones'] },
  { name: 'Talus', region: 'ankle, front', x: 238, y: 690 },
  { name: 'Calcaneus', region: 'heel, front', x: 220, y: 718, aliases: ['Heel bone'] },
  { name: 'Metatarsals', region: 'foot, front', x: 246, y: 730, aliases: ['Foot bones'] },
  { name: 'Foot phalanges', region: 'toes, front', x: 286, y: 740, aliases: ['Toe bones', 'Toes'] },
  { name: 'Occipital bone', region: 'back of head, back', x: 650, y: 82 },
  { name: 'Parietal bone', region: 'top of head, back', x: 650, y: 54 },
  { name: 'Nasal bone', region: 'nose, skull detail', x: 650, y: 99 },
  { name: 'Sphenoid bone', region: 'side skull, skull detail', x: 620, y: 100 },
  { name: 'Hyoid bone', region: 'throat, skull detail', x: 650, y: 146 },
  { name: 'Xiphoid process', region: 'lower sternum, detail', x: 650, y: 272 },
  { name: 'Acromion', region: 'shoulder, detail', x: 604, y: 182 },
  { name: 'Olecranon', region: 'elbow, detail', x: 574, y: 330, aliases: ['Elbow'] },
  { name: 'Scaphoid', region: 'wrist, detail', x: 540, y: 426 },
  { name: 'Lunate', region: 'wrist, detail', x: 558, y: 428 },
  { name: 'Capitate', region: 'wrist, detail', x: 552, y: 448 },
  { name: 'Hamate', region: 'wrist, detail', x: 570, y: 448 },
];

const anatomyCommonAliases: Record<string, string[]> = {
  Deltoid: ['Delt', 'Delts', 'Shoulder muscle'],
  'Pectoralis major': ['Pec', 'Pecs', 'Pectoral', 'Pectorals', 'Chest muscle'],
  'Rectus abdominis': ['Ab', 'Abs', 'Abdominals', 'Six pack'],
  'External oblique': ['Oblique', 'Obliques'],
  'Latissimus dorsi': ['Lat', 'Lats'],
  Rhomboids: ['Rhomboid'],
  'Erector spinae': ['Erectors', 'Spinal erectors', 'Back extensors'],
  'Biceps brachii': ['Bicep', 'Biceps'],
  Brachialis: ['Upper arm flexor'],
  Brachioradialis: ['Forearm muscle'],
  'Forearm flexors': ['Flexors', 'Wrist flexors'],
  'Forearm extensors': ['Extensors', 'Wrist extensors'],
  'Triceps brachii': ['Tricep', 'Triceps'],
  'Gluteus maximus': ['Glute', 'Glutes', 'Butt muscle'],
  'Gluteus medius': ['Side glute', 'Glute medius'],
  Iliopsoas: ['Hip flexor', 'Hip flexors'],
  'Tensor fasciae latae': ['Tensor fascia lata', 'TFL'],
  'Adductor longus': ['Adductor', 'Adductors', 'Groin muscle'],
  'Rectus femoris': ['Quad muscle'],
  'Vastus lateralis': ['Outer quad'],
  'Vastus medialis': ['Inner quad'],
  'Quadriceps femoris': ['Quad', 'Quads', 'Quadriceps'],
  Hamstrings: ['Hamstring', 'Hams'],
  'Gastrocnemius': ['Calf', 'Calf muscle', 'Calves'],
  'Tibialis anterior': ['Tibialis', 'Shin muscle'],
  'Fibularis longus': ['Peroneus longus', 'Fibularis'],
  Clavicle: ['Collar bone', 'Collarbone'],
  'Zygomatic bone': ['Cheek bone', 'Cheekbone'],
  Mandible: ['Jaw bone', 'Jawbone', 'Lower jaw'],
  Sternum: ['Breast bone', 'Breastbone'],
  Ribs: ['Rib cage'],
  'Vertebral column': ['Spine', 'Back bone', 'Backbone'],
  Coccyx: ['Tail bone', 'Tailbone'],
  Patella: ['Knee cap', 'Kneecap'],
  Tibia: ['Shin bone', 'Shinbone'],
  Calcaneus: ['Heel bone'],
};

const periodicPositions = new Map(
  [
    ['H', 1, 1], ['He', 18, 1],
    ['Li', 1, 2], ['Be', 2, 2], ['B', 13, 2], ['C', 14, 2], ['N', 15, 2], ['O', 16, 2], ['F', 17, 2], ['Ne', 18, 2],
    ['Na', 1, 3], ['Mg', 2, 3], ['Al', 13, 3], ['Si', 14, 3], ['P', 15, 3], ['S', 16, 3], ['Cl', 17, 3], ['Ar', 18, 3],
    ['K', 1, 4], ['Ca', 2, 4], ['Sc', 3, 4], ['Ti', 4, 4], ['V', 5, 4], ['Cr', 6, 4], ['Mn', 7, 4], ['Fe', 8, 4], ['Co', 9, 4], ['Ni', 10, 4], ['Cu', 11, 4], ['Zn', 12, 4], ['Ga', 13, 4], ['Ge', 14, 4], ['As', 15, 4], ['Se', 16, 4], ['Br', 17, 4], ['Kr', 18, 4],
    ['Rb', 1, 5], ['Sr', 2, 5], ['Y', 3, 5], ['Zr', 4, 5], ['Nb', 5, 5], ['Mo', 6, 5], ['Tc', 7, 5], ['Ru', 8, 5], ['Rh', 9, 5], ['Pd', 10, 5], ['Ag', 11, 5], ['Cd', 12, 5], ['In', 13, 5], ['Sn', 14, 5], ['Sb', 15, 5], ['Te', 16, 5], ['I', 17, 5], ['Xe', 18, 5],
    ['Cs', 1, 6], ['Ba', 2, 6], ['Hf', 4, 6], ['Ta', 5, 6], ['W', 6, 6], ['Re', 7, 6], ['Os', 8, 6], ['Ir', 9, 6], ['Pt', 10, 6], ['Au', 11, 6], ['Hg', 12, 6], ['Tl', 13, 6], ['Pb', 14, 6], ['Bi', 15, 6], ['Po', 16, 6], ['At', 17, 6], ['Rn', 18, 6],
    ['Fr', 1, 7], ['Ra', 2, 7], ['Rf', 4, 7], ['Db', 5, 7], ['Sg', 6, 7], ['Bh', 7, 7], ['Hs', 8, 7], ['Mt', 9, 7], ['Ds', 10, 7], ['Rg', 11, 7], ['Cn', 12, 7], ['Nh', 13, 7], ['Fl', 14, 7], ['Mc', 15, 7], ['Lv', 16, 7], ['Ts', 17, 7], ['Og', 18, 7],
    ['La', 3, 8], ['Ce', 4, 8], ['Pr', 5, 8], ['Nd', 6, 8], ['Pm', 7, 8], ['Sm', 8, 8], ['Eu', 9, 8], ['Gd', 10, 8], ['Tb', 11, 8], ['Dy', 12, 8], ['Ho', 13, 8], ['Er', 14, 8], ['Tm', 15, 8], ['Yb', 16, 8], ['Lu', 17, 8],
    ['Ac', 3, 9], ['Th', 4, 9], ['Pa', 5, 9], ['U', 6, 9], ['Np', 7, 9], ['Pu', 8, 9], ['Am', 9, 9], ['Cm', 10, 9], ['Bk', 11, 9], ['Cf', 12, 9], ['Es', 13, 9], ['Fm', 14, 9], ['Md', 15, 9], ['No', 16, 9], ['Lr', 17, 9],
  ].map(([symbol, group, period]) => [symbol as string, { group: group as number, period: period as number }]),
);

const elementCategorySets = {
  'alkali-metal': ['Li', 'Na', 'K', 'Rb', 'Cs', 'Fr'],
  'alkaline-earth-metal': ['Be', 'Mg', 'Ca', 'Sr', 'Ba', 'Ra'],
  lanthanide: ['La', 'Ce', 'Pr', 'Nd', 'Pm', 'Sm', 'Eu', 'Gd', 'Tb', 'Dy', 'Ho', 'Er', 'Tm', 'Yb', 'Lu'],
  actinide: ['Ac', 'Th', 'Pa', 'U', 'Np', 'Pu', 'Am', 'Cm', 'Bk', 'Cf', 'Es', 'Fm', 'Md', 'No', 'Lr'],
  'transition-metal': [
    'Sc', 'Ti', 'V', 'Cr', 'Mn', 'Fe', 'Co', 'Ni', 'Cu', 'Zn',
    'Y', 'Zr', 'Nb', 'Mo', 'Tc', 'Ru', 'Rh', 'Pd', 'Ag', 'Cd',
    'Hf', 'Ta', 'W', 'Re', 'Os', 'Ir', 'Pt', 'Au', 'Hg',
    'Rf', 'Db', 'Sg', 'Bh', 'Hs', 'Mt', 'Ds', 'Rg', 'Cn',
  ],
  'post-transition-metal': ['Al', 'Ga', 'In', 'Tl', 'Sn', 'Pb', 'Bi', 'Nh', 'Fl', 'Mc', 'Lv'],
  metalloid: ['B', 'Si', 'Ge', 'As', 'Sb', 'Te', 'Po'],
  'reactive-nonmetal': ['H', 'C', 'N', 'O', 'P', 'S', 'Se'],
  halogen: ['F', 'Cl', 'Br', 'I', 'At', 'Ts'],
  'noble-gas': ['He', 'Ne', 'Ar', 'Kr', 'Xe', 'Rn', 'Og'],
} satisfies Record<string, string[]>;

function elementCategory(symbol: string) {
  return Object.entries(elementCategorySets).find(([, symbols]) => symbols.includes(symbol))?.[0] ?? 'unknown';
}

const worldCupWinners = [
  ['1930', 'Uruguay'], ['1934', 'Italy'], ['1938', 'Italy'], ['1950', 'Uruguay'], ['1954', 'West Germany'],
  ['1958', 'Brazil'], ['1962', 'Brazil'], ['1966', 'England'], ['1970', 'Brazil'], ['1974', 'West Germany'],
  ['1978', 'Argentina'], ['1982', 'Italy'], ['1986', 'Argentina'], ['1990', 'West Germany'], ['1994', 'Brazil'],
  ['1998', 'France'], ['2002', 'Brazil'], ['2006', 'Italy'], ['2010', 'Spain'], ['2014', 'Germany'], ['2018', 'France'],
  ['2022', 'Argentina'],
];

const worldCupScorers = [
  ['All-time top scorer in FIFA World Cup history', 'Miroslav Klose', 'Klose'],
  ['Brazilian striker with 15 World Cup goals', 'Ronaldo', 'Ronaldo Nazario'],
  ['German forward nicknamed Der Bomber', 'Gerd Muller', 'Muller'],
  ['French forward who scored 13 goals at the 1958 World Cup', 'Just Fontaine', 'Fontaine'],
  ['French star who scored a hat trick in the 2022 final', 'Kylian Mbappe', 'Mbappe'],
  ['Argentine icon with goals in four different World Cups', 'Lionel Messi', 'Messi'],
  ['Brazilian legend with three World Cup winner medals', 'Pele', 'Edson Arantes do Nascimento'],
  ['Hungarian striker and 1954 Golden Boot winner', 'Sandor Kocsis', 'Kocsis'],
  ['German striker who won the 1990 World Cup', 'Jurgen Klinsmann', 'Klinsmann'],
  ['West German forward who scored in the 1954 final', 'Helmut Rahn', 'Rahn'],
  ['English striker and 1986 Golden Boot winner', 'Gary Lineker', 'Lineker'],
  ['Argentine striker who scored 10 World Cup goals', 'Gabriel Batistuta', 'Batistuta'],
  ['Peruvian forward who starred in 1970 and 1978', 'Teofilo Cubillas', 'Cubillas'],
  ['Polish winger and 1974 Golden Boot winner', 'Grzegorz Lato', 'Lato'],
  ['German forward with five goals at both 2010 and 2014', 'Thomas Muller', 'Thomas Müller'],
  ['Portuguese star with goals in five different World Cups', 'Cristiano Ronaldo', 'CR7'],
  ['Brazilian forward who scored in the 1994 final shootout team era', 'Romario', 'Romario de Souza Faria'],
  ['Brazilian winger famous for the 1962 World Cup', 'Garrincha', 'Manuel Garrincha'],
  ['Spanish striker nicknamed El Guaje', 'David Villa', 'Villa'],
  ['Uruguayan forward from the 2010 semifinal run', 'Diego Forlan', 'Forlan'],
  ['Dutch forward who scored a flying header in 2014', 'Robin van Persie', 'Van Persie'],
  ['Dutch midfielder with goals in three World Cups', 'Wesley Sneijder', 'Sneijder'],
  ['French playmaker who scored twice in the 1998 final', 'Zinedine Zidane', 'Zidane'],
  ['Italian striker from the 1990 home World Cup', 'Salvatore Schillaci', 'Schillaci'],
  ['Czech forward and 1962 Golden Boot winner', 'Josef Masopust', 'Masopust'],
  ['German striker from the 1970s Bayern core', 'Uwe Seeler', 'Seeler'],
  ['Hungarian forward and Mighty Magyars legend', 'Ferenc Puskas', 'Puskas'],
  ['Cameroonian striker who scored at age 42', 'Roger Milla', 'Milla'],
  ['Colombian midfielder with a famous 2014 Golden Boot run', 'James Rodriguez', 'James'],
  ['Croatian striker and 1998 Golden Boot winner', 'Davor Suker', 'Suker'],
];

const sportsChampions = [
  ['NBA franchise with the most championships', 'Boston Celtics', 'Celtics'],
  ['NFL team with six Super Bowl wins from New England', 'New England Patriots', 'Patriots'],
  ['MLB team with the most World Series titles', 'New York Yankees', 'Yankees'],
  ['NHL franchise with the most Stanley Cups', 'Montreal Canadiens', 'Canadiens'],
  ['Tennis player with 14 French Open singles titles', 'Rafael Nadal', 'Nadal'],
  ['Olympian with the most medals ever', 'Michael Phelps', 'Phelps'],
  ['NBA franchise led by Michael Jordan to two three-peats', 'Chicago Bulls', 'Bulls'],
  ['NBA franchise associated with Magic Johnson and Kobe Bryant', 'Los Angeles Lakers', 'Lakers'],
  ['NFL franchise nicknamed America\'s Team', 'Dallas Cowboys', 'Cowboys'],
  ['NFL franchise with the Steel Curtain dynasty', 'Pittsburgh Steelers', 'Steelers'],
  ['MLB franchise that broke the 86-year Curse of the Bambino', 'Boston Red Sox', 'Red Sox'],
  ['MLB franchise famous for Dodger Stadium and Sandy Koufax', 'Los Angeles Dodgers', 'Dodgers'],
  ['NHL franchise from Toronto with a long Original Six history', 'Toronto Maple Leafs', 'Maple Leafs'],
  ['NHL franchise from Detroit nicknamed Hockeytown', 'Detroit Red Wings', 'Red Wings'],
  ['Women\'s tennis star with 23 major singles titles', 'Serena Williams', 'Serena'],
  ['Swiss tennis star with 20 major singles titles', 'Roger Federer', 'Federer'],
  ['Serbian tennis star with the men\'s major singles record', 'Novak Djokovic', 'Djokovic'],
  ['Jamaican sprinter with 100m and 200m Olympic golds', 'Usain Bolt', 'Bolt'],
  ['Gymnast with the most world championship medals', 'Simone Biles', 'Biles'],
  ['Boxer nicknamed The Greatest', 'Muhammad Ali', 'Ali'],
  ['Golfer with 15 major championships', 'Tiger Woods', 'Woods'],
  ['Brazilian soccer icon who won three World Cups', 'Pele', 'Edson Arantes do Nascimento'],
  ['Argentine soccer icon who won the 2022 World Cup', 'Lionel Messi', 'Messi'],
  ['Portuguese soccer star with five Ballon d\'Or awards', 'Cristiano Ronaldo', 'CR7'],
  ['Argentine soccer legend of the Hand of God goal', 'Diego Maradona', 'Maradona'],
  ['WNBA franchise with four titles in the 2010s', 'Minnesota Lynx', 'Lynx'],
  ['WNBA franchise that won back-to-back titles in 2022 and 2023', 'Las Vegas Aces', 'Aces'],
  ['College football coach with seven national titles', 'Nick Saban', 'Saban'],
  ['NCAA men\'s basketball program with John Wooden\'s dynasty', 'UCLA Bruins', 'UCLA'],
  ['Formula One driver with seven world championships from Britain', 'Lewis Hamilton', 'Hamilton'],
];

type TimedPiece = [number, string];

const actorFilmographies: Array<{ actor: string; movies: TimedPiece[] }> = [
  {
    actor: 'Tom Hanks',
    movies: [
      [1984, 'Splash'], [1988, 'Big'], [1989, 'Turner & Hooch'], [1992, 'A League of Their Own'], [1993, 'Sleepless in Seattle'], [1993, 'Philadelphia'], [1994, 'Forrest Gump'],
      [1995, 'Apollo 13'], [1995, 'Toy Story'], [1998, 'Saving Private Ryan'], [1998, 'You\'ve Got Mail'], [1999, 'The Green Mile'], [2000, 'Cast Away'],
      [2002, 'Road to Perdition'], [2002, 'Catch Me If You Can'], [2004, 'The Terminal'], [2004, 'The Polar Express'], [2006, 'The Da Vinci Code'], [2012, 'Cloud Atlas'],
      [2013, 'Captain Phillips'], [2013, 'Saving Mr. Banks'], [2015, 'Bridge of Spies'], [2016, 'Sully'], [2019, 'A Beautiful Day in the Neighborhood'], [2022, 'Elvis'],
    ],
  },
  {
    actor: 'Meryl Streep',
    movies: [
      [1978, 'The Deer Hunter'], [1979, 'Kramer vs. Kramer'], [1982, 'Sophie\'s Choice'], [1985, 'Out of Africa'], [1992, 'Death Becomes Her'],
      [1995, 'The Bridges of Madison County'], [2002, 'Adaptation'], [2006, 'The Devil Wears Prada'], [2008, 'Mamma Mia!'], [2008, 'Doubt'],
      [1998, 'One True Thing'], [1999, 'Music of the Heart'], [2002, 'The Hours'], [2002, 'Adaptation'], [2004, 'The Manchurian Candidate'], [2006, 'The Devil Wears Prada'],
      [2008, 'Mamma Mia!'], [2008, 'Doubt'], [2009, 'Julie & Julia'], [2011, 'The Iron Lady'], [2014, 'Into the Woods'], [2015, 'Ricki and the Flash'],
      [2016, 'Florence Foster Jenkins'], [2017, 'The Post'], [2019, 'Little Women'], [2021, 'Don\'t Look Up'],
    ],
  },
  {
    actor: 'Denzel Washington',
    movies: [
      [1989, 'Glory'], [1992, 'Malcolm X'], [1993, 'Philadelphia'], [1995, 'Crimson Tide'], [1999, 'The Hurricane'],
      [2000, 'Remember the Titans'], [2001, 'Training Day'], [2004, 'Man on Fire'], [2006, 'Inside Man'], [2007, 'American Gangster'],
      [1998, 'He Got Game'], [1999, 'The Hurricane'], [2000, 'Remember the Titans'], [2001, 'Training Day'], [2002, 'John Q'], [2004, 'Man on Fire'],
      [2006, 'Inside Man'], [2007, 'American Gangster'], [2010, 'The Book of Eli'], [2010, 'Unstoppable'], [2012, 'Flight'], [2014, 'The Equalizer'],
      [2016, 'Fences'], [2016, 'The Magnificent Seven'], [2021, 'The Tragedy of Macbeth'],
    ],
  },
  {
    actor: 'Leonardo DiCaprio',
    movies: [
      [1993, 'What\'s Eating Gilbert Grape'], [1996, 'Romeo + Juliet'], [1997, 'Titanic'], [2002, 'Catch Me If You Can'], [2002, 'Gangs of New York'],
      [2004, 'The Aviator'], [2006, 'The Departed'], [2006, 'Blood Diamond'], [2010, 'Shutter Island'], [2010, 'Inception'],
      [1993, 'This Boy\'s Life'], [1993, 'What\'s Eating Gilbert Grape'], [1996, 'Romeo + Juliet'], [1997, 'Titanic'], [1998, 'The Man in the Iron Mask'], [2000, 'The Beach'],
      [2002, 'Catch Me If You Can'], [2002, 'Gangs of New York'], [2004, 'The Aviator'], [2006, 'The Departed'], [2006, 'Blood Diamond'], [2008, 'Revolutionary Road'],
      [2010, 'Shutter Island'], [2010, 'Inception'], [2011, 'J. Edgar'], [2012, 'Django Unchained'], [2013, 'The Great Gatsby'], [2013, 'The Wolf of Wall Street'],
      [2015, 'The Revenant'], [2019, 'Once Upon a Time in Hollywood'], [2021, 'Don\'t Look Up'], [2023, 'Killers of the Flower Moon'],
    ],
  },
  {
    actor: 'Scarlett Johansson',
    movies: [
      [2003, 'Lost in Translation'], [2003, 'Girl with a Pearl Earring'], [2005, 'Match Point'], [2006, 'The Prestige'], [2008, 'Vicky Cristina Barcelona'],
      [2010, 'Iron Man 2'], [2012, 'The Avengers'], [2013, 'Her'], [2013, 'Under the Skin'], [2014, 'Lucy'],
      [2003, 'Lost in Translation'], [2003, 'Girl with a Pearl Earring'], [2005, 'Match Point'], [2005, 'The Island'], [2006, 'The Prestige'], [2008, 'Vicky Cristina Barcelona'],
      [2010, 'Iron Man 2'], [2012, 'The Avengers'], [2013, 'Her'], [2013, 'Under the Skin'], [2014, 'Captain America: The Winter Soldier'], [2014, 'Lucy'],
      [2016, 'Captain America: Civil War'], [2017, 'Ghost in the Shell'], [2018, 'Avengers: Infinity War'], [2019, 'Avengers: Endgame'], [2019, 'Marriage Story'], [2019, 'Jojo Rabbit'],
      [2021, 'Black Widow'], [2023, 'Asteroid City'],
    ],
  },
  {
    actor: 'Kate Winslet',
    movies: [
      [1994, 'Heavenly Creatures'], [1995, 'Sense and Sensibility'], [1997, 'Titanic'], [2001, 'Iris'], [2004, 'Eternal Sunshine of the Spotless Mind'],
      [2006, 'Little Children'], [2006, 'The Holiday'], [2008, 'The Reader'], [2008, 'Revolutionary Road'], [2011, 'Contagion'],
      [2014, 'Divergent'], [2015, 'Steve Jobs'], [2015, 'The Dressmaker'], [2017, 'Wonder Wheel'], [2020, 'Ammonite'], [2022, 'Avatar: The Way of Water'],
    ],
  },
  {
    actor: 'Morgan Freeman',
    movies: [
      [1987, 'Street Smart'], [1989, 'Lean on Me'], [1989, 'Driving Miss Daisy'], [1989, 'Glory'], [1992, 'Unforgiven'],
      [1994, 'The Shawshank Redemption'], [1995, 'Se7en'], [1997, 'Kiss the Girls'], [2003, 'Bruce Almighty'], [2004, 'Million Dollar Baby'],
      [2001, 'Along Came a Spider'], [2003, 'Bruce Almighty'], [2004, 'Million Dollar Baby'], [2005, 'Batman Begins'], [2007, 'The Bucket List'], [2008, 'Wanted'],
      [2008, 'The Dark Knight'], [2009, 'Invictus'], [2010, 'Red'], [2012, 'The Dark Knight Rises'], [2013, 'Now You See Me'], [2013, 'Olympus Has Fallen'], [2014, 'Lucy'],
    ],
  },
  {
    actor: 'Julia Roberts',
    movies: [
      [1988, 'Mystic Pizza'], [1989, 'Steel Magnolias'], [1990, 'Pretty Woman'], [1997, 'My Best Friend\'s Wedding'], [1999, 'Notting Hill'],
      [1999, 'Runaway Bride'], [2000, 'Erin Brockovich'], [2001, 'Ocean\'s Eleven'], [2004, 'Closer'], [2010, 'Eat Pray Love'],
      [2001, 'America\'s Sweethearts'], [2001, 'Ocean\'s Eleven'], [2003, 'Mona Lisa Smile'], [2004, 'Closer'], [2010, 'Eat Pray Love'], [2013, 'August: Osage County'],
      [2017, 'Wonder'], [2022, 'Ticket to Paradise'],
    ],
  },
  {
    actor: 'Tom Cruise',
    movies: [
      [1983, 'Risky Business'], [1986, 'Top Gun'], [1988, 'Rain Man'], [1989, 'Born on the Fourth of July'], [1992, 'A Few Good Men'],
      [1994, 'Interview with the Vampire'], [1996, 'Mission: Impossible'], [1996, 'Jerry Maguire'], [1999, 'Magnolia'], [2002, 'Minority Report'],
      [2001, 'Vanilla Sky'], [2002, 'Minority Report'], [2003, 'The Last Samurai'], [2004, 'Collateral'], [2005, 'War of the Worlds'], [2006, 'Mission: Impossible III'],
      [2008, 'Tropic Thunder'], [2011, 'Mission: Impossible - Ghost Protocol'], [2012, 'Jack Reacher'], [2014, 'Edge of Tomorrow'], [2015, 'Mission: Impossible - Rogue Nation'],
      [2018, 'Mission: Impossible - Fallout'], [2022, 'Top Gun: Maverick'],
    ],
  },
  {
    actor: 'Natalie Portman',
    movies: [
      [1994, 'Leon: The Professional'], [1999, 'Star Wars: Episode I - The Phantom Menace'], [2004, 'Garden State'], [2004, 'Closer'], [2005, 'V for Vendetta'],
      [2008, 'The Other Boleyn Girl'], [2010, 'Black Swan'], [2011, 'Thor'], [2016, 'Jackie'], [2018, 'Annihilation'],
      [2011, 'No Strings Attached'], [2011, 'Thor'], [2013, 'Thor: The Dark World'], [2016, 'Jackie'], [2018, 'Annihilation'], [2019, 'Avengers: Endgame'],
      [2022, 'Thor: Love and Thunder'], [2023, 'May December'],
    ],
  },
  {
    actor: 'Harrison Ford',
    movies: [
      [1973, 'American Graffiti'], [1977, 'Star Wars'], [1979, 'Apocalypse Now'], [1980, 'The Empire Strikes Back'], [1981, 'Raiders of the Lost Ark'],
      [1982, 'Blade Runner'], [1983, 'Return of the Jedi'], [1984, 'Indiana Jones and the Temple of Doom'], [1985, 'Witness'], [1988, 'Working Girl'],
      [1989, 'Indiana Jones and the Last Crusade'], [1993, 'The Fugitive'], [1994, 'Clear and Present Danger'], [1997, 'Air Force One'], [2008, 'Indiana Jones and the Kingdom of the Crystal Skull'],
      [2015, 'Star Wars: The Force Awakens'], [2017, 'Blade Runner 2049'], [2023, 'Indiana Jones and the Dial of Destiny'],
    ],
  },
  {
    actor: 'Robert De Niro',
    movies: [
      [1973, 'Mean Streets'], [1974, 'The Godfather Part II'], [1976, 'Taxi Driver'], [1978, 'The Deer Hunter'], [1980, 'Raging Bull'],
      [1984, 'Once Upon a Time in America'], [1987, 'The Untouchables'], [1990, 'Goodfellas'], [1991, 'Cape Fear'], [1995, 'Casino'],
      [1995, 'Heat'], [2000, 'Meet the Parents'], [2012, 'Silver Linings Playbook'], [2019, 'The Irishman'], [2019, 'Joker'], [2023, 'Killers of the Flower Moon'],
    ],
  },
  {
    actor: 'Al Pacino',
    movies: [
      [1972, 'The Godfather'], [1973, 'Serpico'], [1974, 'The Godfather Part II'], [1975, 'Dog Day Afternoon'], [1983, 'Scarface'],
      [1990, 'The Godfather Part III'], [1992, 'Scent of a Woman'], [1993, 'Carlito\'s Way'], [1995, 'Heat'], [1997, 'Donnie Brasco'],
      [1999, 'Any Given Sunday'], [1999, 'The Insider'], [2002, 'Insomnia'], [2019, 'The Irishman'], [2021, 'House of Gucci'],
    ],
  },
  {
    actor: 'Brad Pitt',
    movies: [
      [1991, 'Thelma & Louise'], [1994, 'Interview with the Vampire'], [1994, 'Legends of the Fall'], [1995, 'Se7en'], [1995, 'Twelve Monkeys'],
      [1999, 'Fight Club'], [2000, 'Snatch'], [2001, 'Ocean\'s Eleven'], [2004, 'Troy'], [2005, 'Mr. & Mrs. Smith'],
      [2008, 'The Curious Case of Benjamin Button'], [2009, 'Inglourious Basterds'], [2011, 'Moneyball'], [2013, 'World War Z'], [2019, 'Once Upon a Time in Hollywood'], [2022, 'Bullet Train'],
    ],
  },
  {
    actor: 'Angelina Jolie',
    movies: [
      [1999, 'Girl, Interrupted'], [2001, 'Lara Croft: Tomb Raider'], [2004, 'Alexander'], [2005, 'Mr. & Mrs. Smith'], [2007, 'A Mighty Heart'],
      [2008, 'Wanted'], [2008, 'Changeling'], [2010, 'Salt'], [2010, 'The Tourist'], [2014, 'Maleficent'], [2019, 'Maleficent: Mistress of Evil'], [2021, 'Eternals'],
    ],
  },
  {
    actor: 'Samuel L. Jackson',
    movies: [
      [1991, 'Jungle Fever'], [1993, 'Jurassic Park'], [1994, 'Pulp Fiction'], [1995, 'Die Hard with a Vengeance'], [1996, 'A Time to Kill'],
      [1997, 'Jackie Brown'], [1999, 'Star Wars: Episode I - The Phantom Menace'], [2000, 'Shaft'], [2005, 'Star Wars: Episode III - Revenge of the Sith'], [2006, 'Snakes on a Plane'],
      [2008, 'Iron Man'], [2012, 'The Avengers'], [2012, 'Django Unchained'], [2015, 'The Hateful Eight'], [2019, 'Captain Marvel'], [2019, 'Spider-Man: Far From Home'],
    ],
  },
  {
    actor: 'Sandra Bullock',
    movies: [
      [1994, 'Speed'], [1995, 'While You Were Sleeping'], [1996, 'A Time to Kill'], [2000, 'Miss Congeniality'], [2002, 'Two Weeks Notice'],
      [2004, 'Crash'], [2006, 'The Lake House'], [2009, 'The Proposal'], [2009, 'The Blind Side'], [2013, 'The Heat'],
      [2013, 'Gravity'], [2018, 'Bird Box'], [2022, 'The Lost City'],
    ],
  },
  {
    actor: 'Will Smith',
    movies: [
      [1995, 'Bad Boys'], [1996, 'Independence Day'], [1997, 'Men in Black'], [1998, 'Enemy of the State'], [2001, 'Ali'],
      [2004, 'I, Robot'], [2005, 'Hitch'], [2006, 'The Pursuit of Happyness'], [2007, 'I Am Legend'], [2008, 'Hancock'],
      [2012, 'Men in Black 3'], [2015, 'Concussion'], [2016, 'Suicide Squad'], [2019, 'Aladdin'], [2021, 'King Richard'],
    ],
  },
  {
    actor: 'Cate Blanchett',
    movies: [
      [1998, 'Elizabeth'], [1999, 'The Talented Mr. Ripley'], [2001, 'The Lord of the Rings: The Fellowship of the Ring'], [2004, 'The Aviator'], [2006, 'Babel'],
      [2007, 'I\'m Not There'], [2008, 'The Curious Case of Benjamin Button'], [2013, 'Blue Jasmine'], [2015, 'Carol'], [2015, 'Cinderella'],
      [2017, 'Thor: Ragnarok'], [2018, 'Ocean\'s 8'], [2022, 'Tar'],
    ],
  },
  {
    actor: 'Emma Stone',
    movies: [
      [2007, 'Superbad'], [2009, 'Zombieland'], [2010, 'Easy A'], [2011, 'Crazy, Stupid, Love'], [2011, 'The Help'],
      [2012, 'The Amazing Spider-Man'], [2014, 'Birdman'], [2016, 'La La Land'], [2018, 'The Favourite'], [2021, 'Cruella'], [2023, 'Poor Things'],
    ],
  },
  {
    actor: 'Keanu Reeves',
    movies: [
      [1989, 'Bill & Ted\'s Excellent Adventure'], [1991, 'Point Break'], [1994, 'Speed'], [1997, 'The Devil\'s Advocate'], [1999, 'The Matrix'],
      [2003, 'The Matrix Reloaded'], [2003, 'The Matrix Revolutions'], [2005, 'Constantine'], [2006, 'The Lake House'], [2014, 'John Wick'],
      [2019, 'John Wick: Chapter 3 - Parabellum'], [2021, 'The Matrix Resurrections'], [2023, 'John Wick: Chapter 4'],
    ],
  },
];

const artistHitSongs: Array<{ artist: string; songs: TimedPiece[] }> = [
  {
    artist: 'Taylor Swift',
    songs: [
      [2006, 'Teardrops on My Guitar'], [2008, 'Love Story'], [2008, 'You Belong with Me'], [2010, 'Mine'], [2012, 'We Are Never Ever Getting Back Together'],
      [2012, 'I Knew You Were Trouble'], [2014, 'Shake It Off'], [2014, 'Blank Space'], [2014, 'Style'], [2015, 'Bad Blood'],
      [2017, 'Look What You Made Me Do'], [2019, 'Lover'], [2020, 'Cardigan'], [2022, 'Anti-Hero'], [2023, 'Cruel Summer'],
    ],
  },
  {
    artist: 'Michael Jackson',
    songs: [
      [1979, 'Don\'t Stop \'Til You Get Enough'], [1979, 'Rock with You'], [1982, 'Billie Jean'], [1982, 'Beat It'], [1983, 'Thriller'],
      [1987, 'Bad'], [1987, 'The Way You Make Me Feel'], [1988, 'Man in the Mirror'], [1988, 'Smooth Criminal'], [1991, 'Black or White'],
      [1992, 'Remember the Time'], [1995, 'Scream'], [1995, 'You Are Not Alone'],
    ],
  },
  {
    artist: 'Beyonce',
    songs: [
      [2003, 'Crazy in Love'], [2003, 'Baby Boy'], [2006, 'Irreplaceable'], [2008, 'If I Were a Boy'], [2008, 'Single Ladies'],
      [2008, 'Halo'], [2011, 'Run the World'], [2011, 'Love on Top'], [2013, 'Drunk in Love'], [2014, '7/11'],
      [2016, 'Formation'], [2016, 'Sorry'], [2022, 'Break My Soul'], [2022, 'Cuff It'], [2024, 'Texas Hold Em'],
    ],
  },
  {
    artist: 'The Beatles',
    songs: [
      [1963, 'Please Please Me'], [1963, 'She Loves You'], [1963, 'I Want to Hold Your Hand'], [1964, 'A Hard Day\'s Night'], [1965, 'Help!'],
      [1965, 'Yesterday'], [1966, 'Eleanor Rigby'], [1967, 'Penny Lane'], [1967, 'All You Need Is Love'], [1968, 'Hey Jude'],
      [1969, 'Come Together'], [1969, 'Something'], [1969, 'Here Comes the Sun'], [1970, 'Let It Be'], [1970, 'The Long and Winding Road'],
    ],
  },
  {
    artist: 'Prince',
    songs: [
      [1979, 'I Wanna Be Your Lover'], [1982, '1999'], [1983, 'Little Red Corvette'], [1984, 'When Doves Cry'], [1984, 'Let\'s Go Crazy'],
      [1984, 'Purple Rain'], [1984, 'I Would Die 4 U'], [1985, 'Raspberry Beret'], [1986, 'Kiss'], [1987, 'Sign o\' the Times'],
      [1987, 'U Got the Look'], [1991, 'Cream'], [1994, 'The Most Beautiful Girl in the World'],
    ],
  },
  {
    artist: 'Madonna',
    songs: [
      [1983, 'Holiday'], [1984, 'Like a Virgin'], [1984, 'Material Girl'], [1985, 'Into the Groove'], [1986, 'Papa Dont Preach'],
      [1986, 'Open Your Heart'], [1987, 'La Isla Bonita'], [1989, 'Like a Prayer'], [1990, 'Vogue'], [1990, 'Justify My Love'],
      [1998, 'Frozen'], [1998, 'Ray of Light'], [2000, 'Music'], [2005, 'Hung Up'], [2008, '4 Minutes'],
    ],
  },
  {
    artist: 'Stevie Wonder',
    songs: [
      [1965, 'Uptight'], [1968, 'For Once in My Life'], [1970, 'Signed, Sealed, Delivered I\'m Yours'], [1972, 'Superstition'], [1973, 'You Are the Sunshine of My Life'],
      [1973, 'Higher Ground'], [1973, 'Living for the City'], [1976, 'I Wish'], [1976, 'Isn\'t She Lovely'], [1977, 'Sir Duke'],
      [1984, 'I Just Called to Say I Love You'], [1985, 'Part-Time Lover'],
    ],
  },
  {
    artist: 'Adele',
    songs: [
      [2008, 'Chasing Pavements'], [2010, 'Rolling in the Deep'], [2011, 'Someone Like You'], [2011, 'Set Fire to the Rain'], [2011, 'Rumour Has It'],
      [2012, 'Skyfall'], [2015, 'Hello'], [2015, 'When We Were Young'], [2016, 'Send My Love'], [2021, 'Easy on Me'],
    ],
  },
  {
    artist: 'Queen',
    songs: [
      [1974, 'Killer Queen'], [1975, 'Bohemian Rhapsody'], [1976, 'Somebody to Love'], [1977, 'We Will Rock You'], [1977, 'We Are the Champions'],
      [1978, 'Fat Bottomed Girls'], [1978, 'Don\'t Stop Me Now'], [1979, 'Crazy Little Thing Called Love'], [1980, 'Another One Bites the Dust'], [1981, 'Under Pressure'],
      [1984, 'Radio Ga Ga'], [1984, 'I Want to Break Free'], [1986, 'A Kind of Magic'], [1991, 'The Show Must Go On'],
    ],
  },
  {
    artist: 'Rihanna',
    songs: [
      [2005, 'Pon de Replay'], [2006, 'SOS'], [2007, 'Umbrella'], [2008, 'Disturbia'], [2009, 'Rude Boy'],
      [2010, 'Only Girl in the World'], [2010, 'What\'s My Name?'], [2011, 'We Found Love'], [2011, 'Where Have You Been'], [2012, 'Diamonds'],
      [2013, 'Stay'], [2015, 'FourFiveSeconds'], [2016, 'Work'], [2016, 'Needed Me'], [2016, 'Love on the Brain'],
    ],
  },
  {
    artist: 'Elvis Presley',
    songs: [
      [1954, 'That\'s All Right'], [1956, 'Heartbreak Hotel'], [1956, 'Hound Dog'], [1956, 'Don\'t Be Cruel'], [1956, 'Love Me Tender'],
      [1957, 'Jailhouse Rock'], [1957, 'All Shook Up'], [1958, 'Hard Headed Woman'], [1960, 'It\'s Now or Never'], [1960, 'Are You Lonesome Tonight?'],
      [1961, 'Can\'t Help Falling in Love'], [1962, 'Return to Sender'], [1969, 'Suspicious Minds'], [1969, 'In the Ghetto'], [1972, 'Burning Love'],
    ],
  },
  {
    artist: 'Bob Dylan',
    songs: [
      [1963, 'Blowin\' in the Wind'], [1963, 'The Times They Are a-Changin\''], [1965, 'Subterranean Homesick Blues'], [1965, 'Like a Rolling Stone'], [1965, 'Positively 4th Street'],
      [1966, 'Rainy Day Women #12 & 35'], [1966, 'Just Like a Woman'], [1967, 'All Along the Watchtower'], [1969, 'Lay Lady Lay'], [1973, 'Knockin\' on Heaven\'s Door'],
      [1975, 'Tangled Up in Blue'], [1975, 'Hurricane'], [1979, 'Gotta Serve Somebody'], [1997, 'Not Dark Yet'], [2000, 'Things Have Changed'],
    ],
  },
  {
    artist: 'Aretha Franklin',
    songs: [
      [1967, 'Respect'], [1967, 'Chain of Fools'], [1967, 'A Natural Woman'], [1967, 'I Never Loved a Man'], [1968, 'Think'],
      [1968, 'I Say a Little Prayer'], [1971, 'Spanish Harlem'], [1971, 'Rock Steady'], [1973, 'Until You Come Back to Me'], [1985, 'Freeway of Love'],
      [1987, 'I Knew You Were Waiting'],
    ],
  },
  {
    artist: 'Elton John',
    songs: [
      [1970, 'Your Song'], [1972, 'Rocket Man'], [1972, 'Tiny Dancer'], [1973, 'Crocodile Rock'], [1973, 'Daniel'],
      [1973, 'Goodbye Yellow Brick Road'], [1973, 'Bennie and the Jets'], [1974, 'Don\'t Let the Sun Go Down on Me'], [1975, 'Philadelphia Freedom'], [1975, 'Someone Saved My Life Tonight'],
      [1983, 'I\'m Still Standing'], [1983, 'I Guess That\'s Why They Call It the Blues'], [1984, 'Sad Songs'], [1994, 'Can You Feel the Love Tonight'], [1997, 'Candle in the Wind 1997'],
      [2021, 'Cold Heart'],
    ],
  },
  {
    artist: 'David Bowie',
    songs: [
      [1969, 'Space Oddity'], [1971, 'Life on Mars?'], [1972, 'Starman'], [1972, 'Ziggy Stardust'], [1972, 'Suffragette City'],
      [1974, 'Rebel Rebel'], [1975, 'Fame'], [1977, 'Heroes'], [1980, 'Ashes to Ashes'], [1981, 'Under Pressure'],
      [1983, 'Let\'s Dance'], [1983, 'China Girl'], [1983, 'Modern Love'], [2013, 'Where Are We Now?'], [2015, 'Lazarus'],
    ],
  },
  {
    artist: 'Whitney Houston',
    songs: [
      [1985, 'Saving All My Love for You'], [1985, 'How Will I Know'], [1986, 'Greatest Love of All'], [1987, 'I Wanna Dance with Somebody'], [1987, 'Didn\'t We Almost Have It All'],
      [1987, 'So Emotional'], [1990, 'I\'m Your Baby Tonight'], [1992, 'I Will Always Love You'], [1993, 'I Have Nothing'], [1993, 'Run to You'],
      [1998, 'Heartbreak Hotel'], [1998, 'My Love Is Your Love'], [1999, 'It\'s Not Right but It\'s Okay'],
    ],
  },
  {
    artist: 'Mariah Carey',
    songs: [
      [1990, 'Vision of Love'], [1990, 'Love Takes Time'], [1991, 'Emotions'], [1992, 'I\'ll Be There'], [1993, 'Dreamlover'],
      [1993, 'Hero'], [1994, 'Without You'], [1994, 'All I Want for Christmas Is You'], [1995, 'Fantasy'], [1995, 'One Sweet Day'],
      [1997, 'Honey'], [1999, 'Heartbreaker'], [2005, 'We Belong Together'], [2005, 'Shake It Off'], [2008, 'Touch My Body'],
    ],
  },
  {
    artist: 'U2',
    songs: [
      [1980, 'I Will Follow'], [1983, 'Sunday Bloody Sunday'], [1984, 'Pride'], [1987, 'With or Without You'], [1987, 'I Still Haven\'t Found What I\'m Looking For'],
      [1987, 'Where the Streets Have No Name'], [1988, 'Desire'], [1991, 'One'], [1991, 'Mysterious Ways'], [1993, 'Stay'],
      [2000, 'Beautiful Day'], [2004, 'Vertigo'], [2004, 'Sometimes You Can\'t Make It on Your Own'],
    ],
  },
  {
    artist: 'Nirvana',
    songs: [
      [1989, 'About a Girl'], [1991, 'Smells Like Teen Spirit'], [1991, 'Come as You Are'], [1991, 'Lithium'], [1991, 'In Bloom'],
      [1993, 'Heart-Shaped Box'], [1993, 'All Apologies'], [1993, 'Rape Me'], [1994, 'The Man Who Sold the World'], [1994, 'Where Did You Sleep Last Night'],
    ],
  },
  {
    artist: 'Drake',
    songs: [
      [2009, 'Best I Ever Had'], [2010, 'Find Your Love'], [2011, 'Headlines'], [2013, 'Started from the Bottom'], [2013, 'Hold On, We\'re Going Home'],
      [2015, 'Hotline Bling'], [2016, 'One Dance'], [2016, 'Controlla'], [2018, 'God\'s Plan'], [2018, 'Nice for What'],
      [2018, 'In My Feelings'], [2020, 'Toosie Slide'], [2021, 'Way 2 Sexy'], [2022, 'Jimmy Cooks'], [2023, 'First Person Shooter'],
    ],
  },
  {
    artist: 'Kendrick Lamar',
    songs: [
      [2012, 'Swimming Pools'], [2012, 'Bitch, Don\'t Kill My Vibe'], [2012, 'Poetic Justice'], [2015, 'King Kunta'], [2015, 'Alright'],
      [2017, 'Humble'], [2017, 'DNA'], [2017, 'Loyalty'], [2018, 'All the Stars'], [2022, 'N95'], [2024, 'Not Like Us'],
    ],
  },
  {
    artist: 'Lady Gaga',
    songs: [
      [2008, 'Just Dance'], [2008, 'Poker Face'], [2009, 'Paparazzi'], [2009, 'Bad Romance'], [2009, 'Telephone'],
      [2011, 'Born This Way'], [2011, 'The Edge of Glory'], [2013, 'Applause'], [2018, 'Shallow'], [2020, 'Rain on Me'],
    ],
  },
  {
    artist: 'Bruno Mars',
    songs: [
      [2010, 'Just the Way You Are'], [2010, 'Grenade'], [2011, 'The Lazy Song'], [2012, 'Locked Out of Heaven'], [2012, 'When I Was Your Man'],
      [2014, 'Uptown Funk'], [2016, '24K Magic'], [2016, 'That\'s What I Like'], [2017, 'Finesse'], [2021, 'Leave the Door Open'],
    ],
  },
];

const actorMovieSupplements: Array<{ actor: string; movies: TimedPiece[] }> = [
  {
    actor: 'Tom Cruise',
    movies: [
      [1983, 'The Outsiders'], [1988, 'Cocktail'], [1990, 'Days of Thunder'], [1992, 'Far and Away'], [1993, 'The Firm'],
      [1999, 'Eyes Wide Shut'], [2007, 'Lions for Lambs'], [2008, 'Valkyrie'], [2012, 'Rock of Ages'], [2013, 'Oblivion'], [2017, 'American Made'],
    ],
  },
  {
    actor: 'Tom Hanks',
    movies: [
      [1985, 'The Man with One Red Shoe'], [1986, 'The Money Pit'], [1986, 'Nothing in Common'], [1987, 'Dragnet'], [1988, 'Punchline'],
      [1989, 'The Burbs'], [1990, 'Joe Versus the Volcano'], [1990, 'The Bonfire of the Vanities'], [1996, 'That Thing You Do!'], [1998, 'The Thin Red Line'],
      [2000, 'Toy Story 2'], [2007, 'Charlie Wilson\'s War'], [2009, 'Angels & Demons'], [2011, 'Extremely Loud & Incredibly Close'], [2013, 'Toy Story of Terror!'],
      [2016, 'Inferno'], [2017, 'The Post'], [2019, 'Toy Story 4'], [2020, 'Greyhound'], [2020, 'News of the World'], [2021, 'Finch'], [2022, 'A Man Called Otto'],
    ],
  },
  {
    actor: 'Meryl Streep',
    movies: [
      [1977, 'Julia'], [1981, 'The French Lieutenant\'s Woman'], [1983, 'Silkwood'], [1986, 'Heartburn'], [1988, 'A Cry in the Dark'],
      [1990, 'Postcards from the Edge'], [1994, 'The River Wild'], [1996, 'Marvin\'s Room'], [2007, 'Lions for Lambs'], [2007, 'Rendition'],
      [2009, 'It\'s Complicated'], [2013, 'August: Osage County'], [2015, 'Suffragette'], [2019, 'The Laundromat'], [2020, 'The Prom'],
    ],
  },
  {
    actor: 'Denzel Washington',
    movies: [
      [1987, 'Cry Freedom'], [1990, 'Mo\' Better Blues'], [1991, 'Mississippi Masala'], [1993, 'The Pelican Brief'], [1995, 'Devil in a Blue Dress'],
      [1996, 'Courage Under Fire'], [1998, 'The Siege'], [1999, 'The Bone Collector'], [2004, 'The Manchurian Candidate'], [2006, 'Deja Vu'],
      [2009, 'The Taking of Pelham 123'], [2012, 'Safe House'], [2014, 'The Equalizer'], [2018, 'The Equalizer 2'], [2021, 'The Little Things'],
    ],
  },
  {
    actor: 'Leonardo DiCaprio',
    movies: [
      [1995, 'The Basketball Diaries'], [1995, 'The Quick and the Dead'], [1996, 'Marvin\'s Room'], [2008, 'Body of Lies'], [2023, 'Killers of the Flower Moon'],
    ],
  },
  {
    actor: 'Scarlett Johansson',
    movies: [
      [1998, 'The Horse Whisperer'], [2001, 'Ghost World'], [2004, 'A Love Song for Bobby Long'], [2004, 'In Good Company'], [2008, 'The Other Boleyn Girl'],
      [2009, 'He\'s Just Not That Into You'], [2011, 'We Bought a Zoo'], [2016, 'The Jungle Book'], [2016, 'Sing'], [2021, 'Sing 2'],
    ],
  },
  {
    actor: 'Kate Winslet',
    movies: [
      [1996, 'Hamlet'], [1998, 'Hideous Kinky'], [2000, 'Quills'], [2001, 'Enigma'], [2003, 'The Life of David Gale'],
      [2004, 'Finding Neverland'], [2005, 'Romance & Cigarettes'], [2006, 'Flushed Away'], [2011, 'Carnage'], [2014, 'A Little Chaos'],
      [2016, 'Triple 9'], [2016, 'Collateral Beauty'], [2017, 'The Mountain Between Us'], [2022, 'Avatar: The Way of Water'],
    ],
  },
  {
    actor: 'Harrison Ford',
    movies: [
      [1974, 'The Conversation'], [1986, 'The Mosquito Coast'], [1988, 'Frantic'], [1990, 'Presumed Innocent'], [1991, 'Regarding Henry'],
      [1992, 'Patriot Games'], [1995, 'Sabrina'], [1997, 'The Devil\'s Own'], [1998, 'Six Days, Seven Nights'], [2000, 'What Lies Beneath'],
      [2002, 'K-19: The Widowmaker'], [2010, 'Morning Glory'], [2013, '42'], [2013, 'Ender\'s Game'], [2020, 'The Call of the Wild'],
    ],
  },
  {
    actor: 'Keanu Reeves',
    movies: [
      [1986, 'River\'s Edge'], [1988, 'Dangerous Liaisons'], [1991, 'My Own Private Idaho'], [1993, 'Much Ado About Nothing'], [1993, 'Bram Stoker\'s Dracula'],
      [1993, 'Little Buddha'], [2006, 'A Scanner Darkly'], [2008, 'Street Kings'], [2013, 'Man of Tai Chi'], [2017, 'To the Bone'], [2019, 'Always Be My Maybe'], [2020, 'The SpongeBob Movie: Sponge on the Run'],
    ],
  },
  {
    actor: 'Julia Roberts',
    movies: [
      [1991, 'Sleeping with the Enemy'], [1991, 'Hook'], [1993, 'The Pelican Brief'], [1996, 'Michael Collins'], [1997, 'Conspiracy Theory'],
      [1998, 'Stepmom'], [2002, 'Confessions of a Dangerous Mind'], [2002, 'Full Frontal'], [2007, 'Charlie Wilson\'s War'], [2009, 'Duplicity'],
      [2010, 'Valentine\'s Day'], [2011, 'Larry Crowne'], [2012, 'Mirror Mirror'], [2016, 'Money Monster'], [2016, 'Mother\'s Day'], [2018, 'Ben Is Back'], [2023, 'Leave the World Behind'],
    ],
  },
  {
    actor: 'Natalie Portman',
    movies: [
      [1995, 'Heat'], [1996, 'Beautiful Girls'], [1996, 'Mars Attacks!'], [1999, 'Anywhere but Here'], [2000, 'Where the Heart Is'],
      [2003, 'Cold Mountain'], [2005, 'Free Zone'], [2006, 'Paris, je t\'aime'], [2007, 'My Blueberry Nights'], [2007, 'The Darjeeling Limited'],
      [2009, 'Brothers'], [2010, 'Hesher'], [2011, 'Your Highness'], [2015, 'Knight of Cups'], [2016, 'Planetarium'], [2018, 'Vox Lux'], [2019, 'Lucy in the Sky'],
    ],
  },
  {
    actor: 'Angelina Jolie',
    movies: [
      [1995, 'Hackers'], [1997, 'George Wallace'], [1998, 'Gia'], [1999, 'The Bone Collector'], [2000, 'Gone in 60 Seconds'],
      [2001, 'Original Sin'], [2003, 'Beyond Borders'], [2004, 'Shark Tale'], [2007, 'Beowulf'], [2008, 'Kung Fu Panda'], [2011, 'Kung Fu Panda 2'],
      [2015, 'By the Sea'], [2016, 'Kung Fu Panda 3'], [2020, 'The One and Only Ivan'], [2021, 'Those Who Wish Me Dead'],
    ],
  },
];

const actorFilmographyAdditions: Array<{ actor: string; movies: TimedPiece[] }> = [
  {
    actor: 'Jack Nicholson',
    movies: [
      [1969, 'Easy Rider'], [1970, 'Five Easy Pieces'], [1973, 'The Last Detail'], [1974, 'Chinatown'], [1975, 'One Flew Over the Cuckoo\'s Nest'],
      [1980, 'The Shining'], [1981, 'Reds'], [1983, 'Terms of Endearment'], [1985, 'Prizzi\'s Honor'], [1987, 'The Witches of Eastwick'],
      [1989, 'Batman'], [1992, 'A Few Good Men'], [1997, 'As Good as It Gets'], [2002, 'About Schmidt'], [2003, 'Something\'s Gotta Give'], [2006, 'The Departed'],
    ],
  },
  {
    actor: 'Nicole Kidman',
    movies: [
      [1989, 'Dead Calm'], [1990, 'Days of Thunder'], [1995, 'Batman Forever'], [1995, 'To Die For'], [1996, 'The Portrait of a Lady'],
      [1998, 'Practical Magic'], [1999, 'Eyes Wide Shut'], [2001, 'Moulin Rouge!'], [2001, 'The Others'], [2002, 'The Hours'],
      [2003, 'Cold Mountain'], [2003, 'Dogville'], [2004, 'Birth'], [2005, 'The Interpreter'], [2008, 'Australia'], [2010, 'Rabbit Hole'],
      [2016, 'Lion'], [2017, 'The Beguiled'], [2018, 'Aquaman'], [2019, 'Bombshell'], [2021, 'Being the Ricardos'],
    ],
  },
  {
    actor: 'Jennifer Lawrence',
    movies: [
      [2010, 'Winter\'s Bone'], [2011, 'X-Men: First Class'], [2012, 'The Hunger Games'], [2012, 'Silver Linings Playbook'], [2013, 'American Hustle'],
      [2014, 'X-Men: Days of Future Past'], [2015, 'Joy'], [2016, 'Passengers'], [2017, 'Mother!'], [2018, 'Red Sparrow'],
      [2021, 'Don\'t Look Up'], [2022, 'Causeway'], [2023, 'No Hard Feelings'],
    ],
  },
  {
    actor: 'Ryan Gosling',
    movies: [
      [2004, 'The Notebook'], [2006, 'Half Nelson'], [2007, 'Lars and the Real Girl'], [2010, 'Blue Valentine'], [2011, 'Drive'],
      [2011, 'Crazy, Stupid, Love'], [2011, 'The Ides of March'], [2012, 'The Place Beyond the Pines'], [2013, 'Only God Forgives'], [2015, 'The Big Short'],
      [2016, 'La La Land'], [2017, 'Blade Runner 2049'], [2018, 'First Man'], [2022, 'The Gray Man'], [2023, 'Barbie'], [2024, 'The Fall Guy'],
    ],
  },
  {
    actor: 'Margot Robbie',
    movies: [
      [2013, 'The Wolf of Wall Street'], [2015, 'Focus'], [2015, 'The Big Short'], [2016, 'Suicide Squad'], [2016, 'The Legend of Tarzan'],
      [2017, 'I, Tonya'], [2018, 'Mary Queen of Scots'], [2019, 'Once Upon a Time in Hollywood'], [2019, 'Bombshell'], [2020, 'Birds of Prey'],
      [2021, 'The Suicide Squad'], [2022, 'Babylon'], [2023, 'Barbie'], [2023, 'Asteroid City'],
    ],
  },
  {
    actor: 'Edward Norton',
    movies: [
      [1996, 'Primal Fear'], [1996, 'Everyone Says I Love You'], [1996, 'The People vs. Larry Flynt'], [1998, 'Rounders'], [1998, 'American History X'],
      [1999, 'Fight Club'], [2000, 'Keeping the Faith'], [2001, 'The Score'], [2002, 'Death to Smoochy'], [2002, 'Frida'],
      [2002, 'Red Dragon'], [2002, '25th Hour'], [2003, 'The Italian Job'], [2005, 'Kingdom of Heaven'], [2006, 'The Illusionist'],
      [2006, 'The Painted Veil'], [2008, 'The Incredible Hulk'], [2009, 'Leaves of Grass'], [2010, 'Stone'], [2012, 'Moonrise Kingdom'],
      [2012, 'The Bourne Legacy'], [2014, 'The Grand Budapest Hotel'], [2014, 'Birdman'], [2016, 'Sausage Party'], [2016, 'Collateral Beauty'],
      [2018, 'Isle of Dogs'], [2019, 'Motherless Brooklyn'], [2022, 'Glass Onion'], [2023, 'Asteroid City'], [2024, 'A Complete Unknown'],
    ],
  },
  {
    actor: 'Anne Hathaway',
    movies: [
      [2001, 'The Princess Diaries'], [2004, 'Ella Enchanted'], [2005, 'Brokeback Mountain'], [2006, 'The Devil Wears Prada'], [2007, 'Becoming Jane'],
      [2008, 'Rachel Getting Married'], [2010, 'Alice in Wonderland'], [2010, 'Love & Other Drugs'], [2012, 'The Dark Knight Rises'], [2012, 'Les Miserables'],
      [2014, 'Interstellar'], [2015, 'The Intern'], [2018, 'Ocean\'s 8'], [2019, 'The Hustle'], [2020, 'The Witches'], [2024, 'The Idea of You'],
    ],
  },
  {
    actor: 'Matt Damon',
    movies: [
      [1997, 'Good Will Hunting'], [1998, 'Saving Private Ryan'], [1999, 'The Talented Mr. Ripley'], [1999, 'Dogma'], [2001, 'Ocean\'s Eleven'],
      [2002, 'The Bourne Identity'], [2005, 'Syriana'], [2006, 'The Departed'], [2009, 'Invictus'], [2010, 'True Grit'],
      [2011, 'Contagion'], [2013, 'Elysium'], [2014, 'Interstellar'], [2015, 'The Martian'], [2019, 'Ford v Ferrari'], [2021, 'The Last Duel'],
      [2023, 'Air'], [2023, 'Oppenheimer'],
    ],
  },
  {
    actor: 'George Clooney',
    movies: [
      [1996, 'From Dusk till Dawn'], [1997, 'Batman & Robin'], [1998, 'Out of Sight'], [2000, 'O Brother, Where Art Thou?'], [2001, 'Ocean\'s Eleven'],
      [2002, 'Solaris'], [2005, 'Syriana'], [2005, 'Good Night, and Good Luck'], [2007, 'Michael Clayton'], [2009, 'Fantastic Mr. Fox'],
      [2009, 'Up in the Air'], [2011, 'The Descendants'], [2013, 'Gravity'], [2014, 'The Monuments Men'], [2016, 'Hail, Caesar!'], [2022, 'Ticket to Paradise'],
    ],
  },
  {
    actor: 'Viola Davis',
    movies: [
      [2002, 'Antwone Fisher'], [2008, 'Doubt'], [2011, 'The Help'], [2013, 'Prisoners'], [2013, 'Ender\'s Game'],
      [2014, 'Get on Up'], [2016, 'Suicide Squad'], [2016, 'Fences'], [2018, 'Widows'], [2020, 'Ma Rainey\'s Black Bottom'],
      [2021, 'The Suicide Squad'], [2022, 'The Woman King'], [2023, 'Air'], [2023, 'The Hunger Games: The Ballad of Songbirds & Snakes'],
    ],
  },
  {
    actor: 'Anthony Hopkins',
    movies: [
      [1968, 'The Lion in Winter'], [1977, 'A Bridge Too Far'], [1980, 'The Elephant Man'], [1991, 'The Silence of the Lambs'], [1992, 'Howards End'],
      [1992, 'Bram Stoker\'s Dracula'], [1993, 'The Remains of the Day'], [1994, 'Legends of the Fall'], [1995, 'Nixon'], [1997, 'Amistad'],
      [1998, 'Meet Joe Black'], [2001, 'Hannibal'], [2005, 'The World\'s Fastest Indian'], [2011, 'Thor'], [2012, 'Hitchcock'], [2019, 'The Two Popes'],
      [2020, 'The Father'], [2022, 'Armageddon Time'], [2023, 'One Life'],
    ],
  },
  {
    actor: 'Christian Bale',
    movies: [
      [1987, 'Empire of the Sun'], [1992, 'Newsies'], [1994, 'Little Women'], [2000, 'American Psycho'], [2002, 'Equilibrium'],
      [2004, 'The Machinist'], [2005, 'Batman Begins'], [2006, 'The Prestige'], [2007, '3:10 to Yuma'], [2009, 'Terminator Salvation'],
      [2010, 'The Fighter'], [2013, 'American Hustle'], [2015, 'The Big Short'], [2018, 'Vice'], [2019, 'Ford v Ferrari'], [2022, 'Thor: Love and Thunder'],
    ],
  },
  {
    actor: 'Halle Berry',
    movies: [
      [1991, 'Jungle Fever'], [1992, 'Boomerang'], [1994, 'The Flintstones'], [1998, 'Bulworth'], [1999, 'Introducing Dorothy Dandridge'],
      [2000, 'X-Men'], [2001, 'Swordfish'], [2001, 'Monster\'s Ball'], [2002, 'Die Another Day'], [2003, 'Gothika'],
      [2004, 'Catwoman'], [2012, 'Cloud Atlas'], [2013, 'The Call'], [2014, 'X-Men: Days of Future Past'], [2017, 'Kingsman: The Golden Circle'], [2019, 'John Wick: Chapter 3 - Parabellum'],
    ],
  },
  {
    actor: 'Jim Carrey',
    movies: [
      [1994, 'Ace Ventura: Pet Detective'], [1994, 'The Mask'], [1994, 'Dumb and Dumber'], [1995, 'Batman Forever'], [1996, 'The Cable Guy'],
      [1997, 'Liar Liar'], [1998, 'The Truman Show'], [1999, 'Man on the Moon'], [2000, 'Me, Myself & Irene'], [2000, 'How the Grinch Stole Christmas'],
      [2003, 'Bruce Almighty'], [2004, 'Eternal Sunshine of the Spotless Mind'], [2004, 'Lemony Snicket\'s A Series of Unfortunate Events'], [2005, 'Fun with Dick and Jane'], [2008, 'Yes Man'], [2020, 'Sonic the Hedgehog'],
    ],
  },
  {
    actor: 'Daniel Day-Lewis',
    movies: [
      [1985, 'My Beautiful Laundrette'], [1985, 'A Room with a View'], [1988, 'The Unbearable Lightness of Being'], [1989, 'My Left Foot'], [1992, 'The Last of the Mohicans'],
      [1993, 'In the Name of the Father'], [1993, 'The Age of Innocence'], [1996, 'The Crucible'], [1997, 'The Boxer'], [2002, 'Gangs of New York'],
      [2007, 'There Will Be Blood'], [2009, 'Nine'], [2012, 'Lincoln'], [2017, 'Phantom Thread'],
    ],
  },
  {
    actor: 'Johnny Depp',
    movies: [
      [1984, 'A Nightmare on Elm Street'], [1990, 'Cry-Baby'], [1990, 'Edward Scissorhands'], [1993, 'Benny & Joon'], [1993, 'What\'s Eating Gilbert Grape'],
      [1994, 'Ed Wood'], [1997, 'Donnie Brasco'], [1998, 'Fear and Loathing in Las Vegas'], [1999, 'Sleepy Hollow'], [2000, 'Chocolat'],
      [2003, 'Pirates of the Caribbean: The Curse of the Black Pearl'], [2004, 'Finding Neverland'], [2005, 'Charlie and the Chocolate Factory'], [2007, 'Sweeney Todd'], [2010, 'Alice in Wonderland'], [2011, 'Rango'], [2015, 'Black Mass'],
    ],
  },
  {
    actor: 'Clint Eastwood',
    movies: [
      [1964, 'A Fistful of Dollars'], [1965, 'For a Few Dollars More'], [1966, 'The Good, the Bad and the Ugly'], [1971, 'Dirty Harry'], [1971, 'Play Misty for Me'],
      [1976, 'The Outlaw Josey Wales'], [1978, 'Every Which Way but Loose'], [1979, 'Escape from Alcatraz'], [1983, 'Sudden Impact'], [1992, 'Unforgiven'],
      [1993, 'In the Line of Fire'], [1995, 'The Bridges of Madison County'], [2004, 'Million Dollar Baby'], [2008, 'Gran Torino'], [2018, 'The Mule'],
    ],
  },
  {
    actor: 'Jodie Foster',
    movies: [
      [1976, 'Taxi Driver'], [1976, 'Freaky Friday'], [1988, 'The Accused'], [1991, 'The Silence of the Lambs'], [1994, 'Maverick'],
      [1994, 'Nell'], [1997, 'Contact'], [2002, 'Panic Room'], [2005, 'Flightplan'], [2006, 'Inside Man'],
      [2007, 'The Brave One'], [2011, 'Carnage'], [2013, 'Elysium'], [2021, 'The Mauritanian'], [2023, 'Nyad'],
    ],
  },
  {
    actor: 'Hugh Jackman',
    movies: [
      [2000, 'X-Men'], [2001, 'Swordfish'], [2001, 'Kate & Leopold'], [2004, 'Van Helsing'], [2006, 'The Prestige'],
      [2006, 'The Fountain'], [2008, 'Australia'], [2011, 'Real Steel'], [2012, 'Les Miserables'], [2013, 'Prisoners'],
      [2017, 'Logan'], [2017, 'The Greatest Showman'], [2018, 'The Front Runner'], [2019, 'Bad Education'], [2024, 'Deadpool & Wolverine'],
    ],
  },
  {
    actor: 'Helen Mirren',
    movies: [
      [1981, 'Excalibur'], [1984, 'Cal'], [1989, 'The Cook, the Thief, His Wife & Her Lover'], [1994, 'The Madness of King George'], [2001, 'Gosford Park'],
      [2003, 'Calendar Girls'], [2006, 'The Queen'], [2007, 'National Treasure: Book of Secrets'], [2009, 'The Last Station'], [2010, 'Red'],
      [2014, 'The Hundred-Foot Journey'], [2015, 'Woman in Gold'], [2015, 'Trumbo'], [2017, 'The Fate of the Furious'], [2019, 'Hobbs & Shaw'], [2023, 'Shazam! Fury of the Gods'],
    ],
  },
  {
    actor: 'Liam Neeson',
    movies: [
      [1981, 'Excalibur'], [1986, 'The Mission'], [1990, 'Darkman'], [1993, 'Schindler\'s List'], [1995, 'Rob Roy'],
      [1996, 'Michael Collins'], [1999, 'Star Wars: Episode I - The Phantom Menace'], [2002, 'Gangs of New York'], [2003, 'Love Actually'], [2004, 'Kinsey'],
      [2005, 'Batman Begins'], [2008, 'Taken'], [2010, 'The A-Team'], [2011, 'Unknown'], [2012, 'The Grey'], [2014, 'Non-Stop'], [2016, 'Silence'],
    ],
  },
  {
    actor: 'Gary Oldman',
    movies: [
      [1986, 'Sid and Nancy'], [1987, 'Prick Up Your Ears'], [1991, 'JFK'], [1992, 'Bram Stoker\'s Dracula'], [1993, 'True Romance'],
      [1994, 'Leon: The Professional'], [1995, 'The Fifth Element'], [1997, 'Air Force One'], [2001, 'Hannibal'], [2004, 'Harry Potter and the Prisoner of Azkaban'],
      [2005, 'Batman Begins'], [2011, 'Tinker Tailor Soldier Spy'], [2012, 'The Dark Knight Rises'], [2017, 'Darkest Hour'], [2020, 'Mank'], [2023, 'Oppenheimer'],
    ],
  },
  {
    actor: 'Joaquin Phoenix',
    movies: [
      [1989, 'Parenthood'], [1995, 'To Die For'], [1997, 'Inventing the Abbotts'], [2000, 'Gladiator'], [2000, 'Quills'],
      [2002, 'Signs'], [2004, 'Hotel Rwanda'], [2005, 'Walk the Line'], [2007, 'We Own the Night'], [2012, 'The Master'],
      [2013, 'Her'], [2014, 'Inherent Vice'], [2017, 'You Were Never Really Here'], [2019, 'Joker'], [2021, 'C\'mon C\'mon'], [2023, 'Beau Is Afraid'], [2023, 'Napoleon'],
    ],
  },
  {
    actor: 'Michelle Yeoh',
    movies: [
      [1992, 'Police Story 3: Super Cop'], [1993, 'The Heroic Trio'], [1997, 'Tomorrow Never Dies'], [2000, 'Crouching Tiger, Hidden Dragon'], [2005, 'Memoirs of a Geisha'],
      [2007, 'Sunshine'], [2008, 'The Mummy: Tomb of the Dragon Emperor'], [2011, 'The Lady'], [2016, 'Crouching Tiger, Hidden Dragon: Sword of Destiny'], [2018, 'Crazy Rich Asians'],
      [2021, 'Shang-Chi and the Legend of the Ten Rings'], [2022, 'Everything Everywhere All at Once'], [2022, 'The School for Good and Evil'], [2023, 'A Haunting in Venice'],
    ],
  },
  {
    actor: 'Robin Williams',
    movies: [
      [1980, 'Popeye'], [1982, 'The World According to Garp'], [1987, 'Good Morning, Vietnam'], [1989, 'Dead Poets Society'], [1990, 'Awakenings'],
      [1991, 'The Fisher King'], [1991, 'Hook'], [1992, 'Aladdin'], [1993, 'Mrs. Doubtfire'], [1995, 'Jumanji'],
      [1996, 'The Birdcage'], [1997, 'Good Will Hunting'], [1998, 'Patch Adams'], [2002, 'One Hour Photo'], [2002, 'Insomnia'], [2006, 'Happy Feet'], [2009, 'Night at the Museum: Battle of the Smithsonian'],
    ],
  },
  {
    actor: 'Russell Crowe',
    movies: [
      [1992, 'Romper Stomper'], [1995, 'The Quick and the Dead'], [1997, 'L.A. Confidential'], [1999, 'The Insider'], [2000, 'Gladiator'],
      [2001, 'A Beautiful Mind'], [2003, 'Master and Commander'], [2005, 'Cinderella Man'], [2007, 'American Gangster'], [2010, 'Robin Hood'],
      [2012, 'Les Miserables'], [2013, 'Man of Steel'], [2016, 'The Nice Guys'], [2019, 'The Loudest Voice'], [2023, 'The Pope\'s Exorcist'],
    ],
  },
  {
    actor: 'Judi Dench',
    movies: [
      [1985, 'A Room with a View'], [1988, 'A Handful of Dust'], [1995, 'GoldenEye'], [1997, 'Mrs Brown'], [1998, 'Shakespeare in Love'],
      [1999, 'The World Is Not Enough'], [2000, 'Chocolat'], [2001, 'Iris'], [2005, 'Mrs Henderson Presents'], [2006, 'Casino Royale'],
      [2006, 'Notes on a Scandal'], [2011, 'Jane Eyre'], [2012, 'Skyfall'], [2013, 'Philomena'], [2017, 'Victoria & Abdul'], [2021, 'Belfast'],
    ],
  },
  {
    actor: 'Jamie Foxx',
    movies: [
      [1999, 'Any Given Sunday'], [2001, 'Ali'], [2004, 'Collateral'], [2004, 'Ray'], [2005, 'Jarhead'],
      [2006, 'Dreamgirls'], [2006, 'Miami Vice'], [2009, 'The Soloist'], [2009, 'Law Abiding Citizen'], [2012, 'Django Unchained'],
      [2014, 'The Amazing Spider-Man 2'], [2017, 'Baby Driver'], [2019, 'Just Mercy'], [2020, 'Soul'], [2022, 'Day Shift'], [2023, 'They Cloned Tyrone'],
    ],
  },
  {
    actor: 'Dustin Hoffman',
    movies: [
      [1967, 'The Graduate'], [1969, 'Midnight Cowboy'], [1971, 'Straw Dogs'], [1973, 'Papillon'], [1976, 'All the President\'s Men'],
      [1976, 'Marathon Man'], [1979, 'Kramer vs. Kramer'], [1982, 'Tootsie'], [1988, 'Rain Man'], [1991, 'Hook'],
      [1995, 'Outbreak'], [1997, 'Wag the Dog'], [2004, 'Finding Neverland'], [2004, 'I Heart Huckabees'], [2008, 'Kung Fu Panda'], [2014, 'Chef'],
    ],
  },
  {
    actor: 'Philip Seymour Hoffman',
    movies: [
      [1992, 'Scent of a Woman'], [1996, 'Twister'], [1997, 'Boogie Nights'], [1998, 'The Big Lebowski'], [1999, 'Magnolia'],
      [1999, 'The Talented Mr. Ripley'], [2000, 'Almost Famous'], [2002, 'Punch-Drunk Love'], [2005, 'Capote'], [2007, 'Before the Devil Knows You\'re Dead'],
      [2007, 'Charlie Wilson\'s War'], [2008, 'Doubt'], [2011, 'Moneyball'], [2012, 'The Master'], [2013, 'The Hunger Games: Catching Fire'],
    ],
  },
  {
    actor: 'Frances McDormand',
    movies: [
      [1984, 'Blood Simple'], [1987, 'Raising Arizona'], [1988, 'Mississippi Burning'], [1996, 'Fargo'], [2000, 'Almost Famous'],
      [2001, 'The Man Who Wasn\'t There'], [2005, 'North Country'], [2008, 'Burn After Reading'], [2009, 'Fantastic Mr. Fox'], [2012, 'Moonrise Kingdom'],
      [2017, 'Three Billboards Outside Ebbing, Missouri'], [2020, 'Nomadland'], [2021, 'The Tragedy of Macbeth'], [2022, 'Women Talking'],
    ],
  },
  {
    actor: 'Arnold Schwarzenegger',
    movies: [
      [1982, 'Conan the Barbarian'], [1984, 'The Terminator'], [1985, 'Commando'], [1987, 'Predator'], [1987, 'The Running Man'],
      [1988, 'Twins'], [1990, 'Total Recall'], [1990, 'Kindergarten Cop'], [1991, 'Terminator 2: Judgment Day'], [1994, 'True Lies'],
      [1996, 'Eraser'], [1996, 'Jingle All the Way'], [2003, 'Terminator 3: Rise of the Machines'], [2010, 'The Expendables'], [2015, 'Maggie'],
    ],
  },
  {
    actor: 'Sylvester Stallone',
    movies: [
      [1976, 'Rocky'], [1982, 'First Blood'], [1985, 'Rambo: First Blood Part II'], [1985, 'Rocky IV'], [1986, 'Cobra'],
      [1989, 'Tango & Cash'], [1993, 'Cliffhanger'], [1993, 'Demolition Man'], [1997, 'Cop Land'], [2006, 'Rocky Balboa'],
      [2008, 'Rambo'], [2010, 'The Expendables'], [2015, 'Creed'], [2021, 'The Suicide Squad'], [2022, 'Samaritan'],
    ],
  },
  {
    actor: 'Charlize Theron',
    movies: [
      [1997, 'The Devil\'s Advocate'], [1998, 'Mighty Joe Young'], [1999, 'The Cider House Rules'], [2000, 'The Yards'], [2003, 'Monster'],
      [2003, 'The Italian Job'], [2005, 'North Country'], [2011, 'Young Adult'], [2012, 'Prometheus'], [2015, 'Mad Max: Fury Road'],
      [2017, 'Atomic Blonde'], [2018, 'Tully'], [2019, 'Bombshell'], [2020, 'The Old Guard'], [2023, 'Fast X'],
    ],
  },
  {
    actor: 'Christopher Walken',
    movies: [
      [1977, 'Annie Hall'], [1978, 'The Deer Hunter'], [1983, 'The Dead Zone'], [1985, 'A View to a Kill'], [1990, 'King of New York'],
      [1992, 'Batman Returns'], [1993, 'True Romance'], [1994, 'Pulp Fiction'], [1995, 'The Prophecy'], [2002, 'Catch Me If You Can'],
      [2005, 'Wedding Crashers'], [2007, 'Hairspray'], [2012, 'Seven Psychopaths'], [2021, 'Dune'], [2024, 'Dune: Part Two'],
    ],
  },
  {
    actor: 'Ben Stiller',
    movies: [
      [1994, 'Reality Bites'], [1996, 'The Cable Guy'], [1998, 'There\'s Something About Mary'], [1999, 'Mystery Men'], [2000, 'Meet the Parents'],
      [2001, 'Zoolander'], [2001, 'The Royal Tenenbaums'], [2003, 'Duplex'], [2004, 'Along Came Polly'], [2004, 'Starsky & Hutch'],
      [2004, 'DodgeBall'], [2004, 'Meet the Fockers'], [2005, 'Madagascar'], [2006, 'Night at the Museum'], [2008, 'Tropic Thunder'],
      [2010, 'Greenberg'], [2013, 'The Secret Life of Walter Mitty'], [2014, 'While We\'re Young'], [2017, 'The Meyerowitz Stories'],
    ],
  },
  {
    actor: 'Will Ferrell',
    movies: [
      [1997, 'Austin Powers: International Man of Mystery'], [1998, 'A Night at the Roxbury'], [2001, 'Zoolander'], [2003, 'Old School'], [2003, 'Elf'],
      [2004, 'Anchorman'], [2005, 'Kicking & Screaming'], [2005, 'Bewitched'], [2006, 'Talladega Nights'], [2006, 'Stranger Than Fiction'],
      [2007, 'Blades of Glory'], [2008, 'Step Brothers'], [2010, 'The Other Guys'], [2010, 'Megamind'], [2014, 'The Lego Movie'],
      [2015, 'Get Hard'], [2015, 'Daddy\'s Home'], [2020, 'Eurovision Song Contest: The Story of Fire Saga'], [2023, 'Barbie'],
    ],
  },
  {
    actor: 'Adam Sandler',
    movies: [
      [1995, 'Billy Madison'], [1996, 'Happy Gilmore'], [1998, 'The Wedding Singer'], [1998, 'The Waterboy'], [1999, 'Big Daddy'],
      [2002, 'Mr. Deeds'], [2002, 'Punch-Drunk Love'], [2003, 'Anger Management'], [2004, '50 First Dates'], [2005, 'The Longest Yard'],
      [2006, 'Click'], [2007, 'I Now Pronounce You Chuck & Larry'], [2010, 'Grown Ups'], [2011, 'Just Go with It'], [2012, 'Hotel Transylvania'],
      [2019, 'Uncut Gems'], [2020, 'Hubie Halloween'], [2022, 'Hustle'], [2023, 'You Are So Not Invited to My Bat Mitzvah'],
    ],
  },
  {
    actor: 'Steve Carell',
    movies: [
      [2003, 'Bruce Almighty'], [2004, 'Anchorman'], [2005, 'The 40-Year-Old Virgin'], [2006, 'Little Miss Sunshine'], [2007, 'Evan Almighty'],
      [2008, 'Get Smart'], [2010, 'Date Night'], [2010, 'Despicable Me'], [2011, 'Crazy, Stupid, Love'], [2013, 'The Way, Way Back'],
      [2013, 'Anchorman 2'], [2014, 'Foxcatcher'], [2015, 'The Big Short'], [2017, 'Battle of the Sexes'], [2018, 'Beautiful Boy'], [2018, 'Vice'],
    ],
  },
  {
    actor: 'Eddie Murphy',
    movies: [
      [1982, '48 Hrs.'], [1983, 'Trading Places'], [1984, 'Beverly Hills Cop'], [1986, 'The Golden Child'], [1988, 'Coming to America'],
      [1992, 'Boomerang'], [1996, 'The Nutty Professor'], [1998, 'Dr. Dolittle'], [1998, 'Mulan'], [1999, 'Life'],
      [2001, 'Shrek'], [2002, 'The Adventures of Pluto Nash'], [2003, 'Daddy Day Care'], [2006, 'Dreamgirls'], [2007, 'Norbit'],
      [2019, 'Dolemite Is My Name'], [2021, 'Coming 2 America'], [2024, 'Beverly Hills Cop: Axel F'],
    ],
  },
  {
    actor: 'Bill Murray',
    movies: [
      [1979, 'Meatballs'], [1980, 'Caddyshack'], [1981, 'Stripes'], [1984, 'Ghostbusters'], [1988, 'Scrooged'],
      [1991, 'What About Bob?'], [1993, 'Groundhog Day'], [1994, 'Ed Wood'], [1996, 'Kingpin'], [1998, 'Rushmore'],
      [2000, 'Charlie\'s Angels'], [2001, 'The Royal Tenenbaums'], [2003, 'Lost in Translation'], [2004, 'The Life Aquatic with Steve Zissou'], [2009, 'Fantastic Mr. Fox'],
      [2009, 'Zombieland'], [2012, 'Moonrise Kingdom'], [2014, 'St. Vincent'], [2014, 'The Grand Budapest Hotel'],
    ],
  },
  {
    actor: 'Jack Black',
    movies: [
      [2000, 'High Fidelity'], [2001, 'Shallow Hal'], [2002, 'Orange County'], [2003, 'School of Rock'], [2004, 'Envy'],
      [2005, 'King Kong'], [2006, 'Nacho Libre'], [2006, 'The Holiday'], [2008, 'Kung Fu Panda'], [2008, 'Tropic Thunder'],
      [2011, 'Bernie'], [2015, 'Goosebumps'], [2017, 'Jumanji: Welcome to the Jungle'], [2018, 'The House with a Clock in Its Walls'], [2023, 'The Super Mario Bros. Movie'],
    ],
  },
  {
    actor: 'Melissa McCarthy',
    movies: [
      [2011, 'Bridesmaids'], [2013, 'Identity Thief'], [2013, 'The Heat'], [2014, 'Tammy'], [2015, 'Spy'],
      [2016, 'The Boss'], [2016, 'Ghostbusters'], [2018, 'Life of the Party'], [2018, 'Can You Ever Forgive Me?'], [2021, 'The Starling'],
      [2023, 'The Little Mermaid'], [2024, 'Unfrosted'],
    ],
  },
  {
    actor: 'Owen Wilson',
    movies: [
      [1996, 'Bottle Rocket'], [1996, 'The Cable Guy'], [1997, 'Anaconda'], [1998, 'Armageddon'], [1998, 'Permanent Midnight'],
      [1999, 'The Haunting'], [1999, 'Breakfast of Champions'], [1999, 'The Minus Man'], [2000, 'Shanghai Noon'], [2000, 'Meet the Parents'],
      [2001, 'Zoolander'], [2001, 'The Royal Tenenbaums'], [2001, 'Behind Enemy Lines'], [2002, 'I Spy'], [2003, 'Shanghai Knights'],
      [2004, 'The Big Bounce'], [2004, 'Starsky & Hutch'], [2004, 'Around the World in 80 Days'], [2004, 'The Life Aquatic with Steve Zissou'], [2004, 'Meet the Fockers'],
      [2005, 'The Wendell Baker Story'], [2005, 'Wedding Crashers'], [2006, 'Cars'], [2006, 'You, Me and Dupree'], [2006, 'Night at the Museum'],
      [2007, 'The Darjeeling Limited'], [2008, 'Drillbit Taylor'], [2008, 'Marley & Me'], [2009, 'Night at the Museum: Battle of the Smithsonian'], [2009, 'Fantastic Mr. Fox'],
      [2010, 'Marmaduke'], [2010, 'How Do You Know'], [2010, 'Little Fockers'], [2011, 'Hall Pass'], [2011, 'Midnight in Paris'],
      [2011, 'Cars 2'], [2011, 'The Big Year'], [2013, 'The Internship'], [2013, 'Free Birds'], [2013, 'Are You Here'],
      [2014, 'The Grand Budapest Hotel'], [2014, 'The Hero of Color City'], [2014, 'Inherent Vice'], [2014, 'Night at the Museum: Secret of the Tomb'], [2015, 'She\'s Funny That Way'],
      [2015, 'No Escape'], [2016, 'Zoolander 2'], [2016, 'Masterminds'], [2017, 'Lost in London'], [2017, 'Cars 3'],
      [2017, 'Wonder'], [2017, 'Father Figures'], [2021, 'Bliss'], [2021, 'The French Dispatch'], [2022, 'Marry Me'],
      [2022, 'Secret Headquarters'], [2023, 'Ant-Man and the Wasp: Quantumania'], [2023, 'Paint'], [2023, 'Haunted Mansion'],
    ],
  },
  {
    actor: 'Vince Vaughn',
    movies: [
      [1996, 'Swingers'], [1997, 'The Lost World: Jurassic Park'], [1998, 'Return to Paradise'], [2000, 'The Cell'], [2003, 'Old School'],
      [2004, 'DodgeBall'], [2005, 'Wedding Crashers'], [2006, 'The Break-Up'], [2007, 'Fred Claus'], [2009, 'Couples Retreat'],
      [2013, 'The Internship'], [2015, 'Unfinished Business'], [2016, 'Hacksaw Ridge'], [2017, 'Brawl in Cell Block 99'], [2020, 'Freaky'],
    ],
  },
  {
    actor: 'Seth Rogen',
    movies: [
      [2005, 'The 40-Year-Old Virgin'], [2007, 'Knocked Up'], [2007, 'Superbad'], [2008, 'Pineapple Express'], [2008, 'Zack and Miri Make a Porno'],
      [2009, 'Observe and Report'], [2011, 'The Green Hornet'], [2011, '50/50'], [2013, 'This Is the End'], [2014, 'Neighbors'],
      [2015, 'Steve Jobs'], [2016, 'Sausage Party'], [2019, 'Long Shot'], [2020, 'An American Pickle'], [2023, 'The Super Mario Bros. Movie'],
    ],
  },
  {
    actor: 'Paul Rudd',
    movies: [
      [1995, 'Clueless'], [1996, 'Romeo + Juliet'], [1998, 'The Object of My Affection'], [2004, 'Anchorman'], [2005, 'The 40-Year-Old Virgin'],
      [2007, 'Knocked Up'], [2008, 'Role Models'], [2009, 'I Love You, Man'], [2011, 'Our Idiot Brother'], [2012, 'This Is 40'],
      [2015, 'Ant-Man'], [2016, 'Captain America: Civil War'], [2018, 'Ant-Man and the Wasp'], [2019, 'Avengers: Endgame'], [2021, 'Ghostbusters: Afterlife'],
    ],
  },
  {
    actor: 'Mel Gibson',
    movies: [
      [1977, 'I Never Promised You a Rose Garden'], [1977, 'Summer City'], [1979, 'Mad Max'], [1979, 'Tim'], [1980, 'The Chain Reaction'],
      [1981, 'Attack Force Z'], [1981, 'Gallipoli'], [1982, 'Mad Max 2'], [1982, 'The Year of Living Dangerously'], [1984, 'The Bounty'],
      [1984, 'The River'], [1984, 'Mrs. Soffel'], [1985, 'Mad Max Beyond Thunderdome'], [1987, 'Lethal Weapon'], [1988, 'Tequila Sunrise'],
      [1989, 'Lethal Weapon 2'], [1990, 'Bird on a Wire'], [1990, 'Air America'], [1990, 'Hamlet'], [1992, 'Forever Young'],
      [1992, 'Lethal Weapon 3'], [1993, 'The Man Without a Face'], [1994, 'Maverick'], [1995, 'Braveheart'], [1995, 'Casper'],
      [1995, 'Pocahontas'], [1996, 'Ransom'], [1997, 'Fathers\' Day'], [1997, 'Conspiracy Theory'], [1997, 'FairyTale: A True Story'],
      [1998, 'Lethal Weapon 4'], [1999, 'Payback'], [2000, 'Chicken Run'], [2000, 'The Million Dollar Hotel'], [2000, 'The Patriot'],
      [2000, 'What Women Want'], [2002, 'We Were Soldiers'], [2002, 'Signs'], [2003, 'The Singing Detective'], [2004, 'Paparazzi'],
      [2010, 'Edge of Darkness'], [2011, 'The Beaver'], [2012, 'Get the Gringo'], [2013, 'Machete Kills'], [2014, 'The Expendables 3'],
      [2016, 'Blood Father'], [2017, 'Daddy\'s Home 2'], [2018, 'Dragged Across Concrete'], [2019, 'The Professor and the Madman'], [2020, 'Force of Nature'],
      [2020, 'Fatman'], [2021, 'Boss Level'], [2021, 'Dangerous'], [2022, 'Last Looks'], [2022, 'Panama'],
      [2022, 'Agent Game'], [2022, 'Father Stu'], [2022, 'Hot Seat'], [2022, 'Bandit'], [2022, 'On the Line'],
      [2023, 'Confidential Informant'], [2023, 'Desperation Road'], [2024, 'Boneyard'], [2024, 'Monster Summer'], [2025, 'Hunting Season'],
    ],
  },
  {
    actor: 'Kevin Spacey',
    movies: [
      [1986, 'Heartburn'], [1988, 'Working Girl'], [1988, 'Rocket Gibraltar'], [1989, 'See No Evil, Hear No Evil'], [1989, 'Dad'],
      [1990, 'A Show of Force'], [1990, 'Henry & June'], [1992, 'Glengarry Glen Ross'], [1992, 'Consenting Adults'], [1994, 'Iron Will'],
      [1994, 'The Ref'], [1994, 'Swimming with Sharks'], [1995, 'The Usual Suspects'], [1995, 'Outbreak'], [1995, 'Se7en'],
      [1996, 'A Time to Kill'], [1996, 'Looking for Richard'], [1997, 'L.A. Confidential'], [1997, 'Midnight in the Garden of Good and Evil'], [1998, 'The Negotiator'],
      [1998, 'Hurlyburly'], [1998, 'A Bug\'s Life'], [1999, 'American Beauty'], [1999, 'The Big Kahuna'], [2000, 'Ordinary Decent Criminal'],
      [2000, 'Pay It Forward'], [2001, 'K-PAX'], [2001, 'The Shipping News'], [2002, 'Austin Powers in Goldmember'], [2003, 'The Life of David Gale'],
      [2003, 'The United States of Leland'], [2004, 'Beyond the Sea'], [2005, 'Edison'], [2006, 'Superman Returns'], [2007, 'Fred Claus'],
      [2008, '21'], [2008, 'Columbus Day'], [2008, 'Telstar: The Joe Meek Story'], [2009, 'Moon'], [2009, 'Shrink'],
      [2009, 'The Men Who Stare at Goats'], [2010, 'Father of Invention'], [2010, 'Casino Jack'], [2011, 'Margin Call'], [2011, 'Horrible Bosses'],
      [2011, 'Inseparable'], [2012, 'Envelope'], [2014, 'Horrible Bosses 2'], [2016, 'Elvis & Nixon'], [2016, 'Nine Lives'],
      [2017, 'Rebel in the Rye'], [2017, 'Baby Driver'], [2018, 'Billionaire Boys Club'], [2022, 'Once Upon a Time in Croatia'], [2022, 'The Man Who Drew God'],
      [2023, 'Control'], [2024, 'Peter Five Eight'], [2024, 'The Contract'], [2025, '1780'],
    ],
  },
  {
    actor: 'Kevin Costner',
    movies: [
      [1981, 'Sizzle Beach, U.S.A.'], [1982, 'Chasing Dreams'], [1982, 'Night Shift'], [1982, 'Frances'], [1983, 'Stacy\'s Knights'],
      [1983, 'Table for Five'], [1983, 'The Big Chill'], [1983, 'Testament'], [1984, 'Shadows Run Black'], [1985, 'Fandango'],
      [1985, 'Silverado'], [1985, 'American Flyers'], [1987, 'The Untouchables'], [1987, 'No Way Out'], [1988, 'Bull Durham'],
      [1989, 'Field of Dreams'], [1989, 'The Gunrunner'], [1990, 'Revenge'], [1990, 'Dances with Wolves'], [1991, 'Robin Hood: Prince of Thieves'], [1991, 'JFK'],
      [1992, 'The Bodyguard'], [1993, 'A Perfect World'], [1994, 'Wyatt Earp'], [1994, 'The War'], [1995, 'Waterworld'],
      [1996, 'Tin Cup'], [1997, 'The Postman'], [1999, 'Message in a Bottle'], [1999, 'For Love of the Game'], [2000, 'Thirteen Days'],
      [2001, '3000 Miles to Graceland'], [2002, 'Dragonfly'], [2003, 'Open Range'], [2005, 'The Upside of Anger'], [2005, 'Rumor Has It'],
      [2006, 'The Guardian'], [2007, 'Mr. Brooks'], [2008, 'Swing Vote'], [2009, 'The New Daughter'], [2010, 'The Company Men'], [2013, 'Man of Steel'],
      [2014, 'Jack Ryan: Shadow Recruit'], [2014, '3 Days to Kill'], [2014, 'Draft Day'], [2014, 'Black or White'], [2015, 'McFarland, USA'],
      [2016, 'Batman v Superman: Dawn of Justice'], [2016, 'Criminal'], [2016, 'Hidden Figures'], [2017, 'Molly\'s Game'], [2019, 'The Highwaymen'],
      [2019, 'The Art of Racing in the Rain'], [2020, 'Let Him Go'], [2021, 'Zack Snyder\'s Justice League'], [2024, 'Horizon: An American Saga - Chapter 1'],
    ],
  },
  {
    actor: 'Jeff Goldblum',
    movies: [
      [1974, 'Death Wish'], [1975, 'California Split'], [1975, 'Nashville'], [1976, 'Next Stop, Greenwich Village'], [1977, 'Annie Hall'],
      [1976, 'St. Ives'], [1976, 'Special Delivery'], [1977, 'The Sentinel'], [1977, 'Between the Lines'], [1978, 'Remember My Name'],
      [1978, 'Thank God It\'s Friday'], [1978, 'Invasion of the Body Snatchers'], [1980, 'The Legend of Sleepy Hollow'], [1981, 'Threshold'], [1983, 'The Big Chill'],
      [1983, 'The Right Stuff'], [1984, 'The Adventures of Buckaroo Banzai'], [1984, 'Terror in the Aisles'], [1985, 'Silverado'], [1985, 'Into the Night'],
      [1985, 'Transylvania 6-5000'], [1986, 'The Fly'], [1987, 'Beyond Therapy'], [1988, 'Earth Girls Are Easy'], [1988, 'Vibes'],
      [1989, 'The Tall Guy'], [1989, 'El Sueño del Mono Loco'], [1990, 'Mister Frost'], [1991, 'The Favour, the Watch and the Very Big Fish'], [1992, 'Fathers & Sons'],
      [1992, 'The Player'], [1992, 'Deep Cover'], [1992, 'Shooting Elizabeth'], [1993, 'Jurassic Park'], [1995, 'Hideaway'],
      [1995, 'Nine Months'], [1995, 'Powder'], [1996, 'The Great White Hype'], [1996, 'Independence Day'], [1996, 'Mad Dog Time'],
      [1997, 'The Lost World: Jurassic Park'], [1998, 'Holy Man'], [1998, 'The Prince of Egypt'], [1998, 'Welcome to Hollywood'], [2000, 'Beyond Suspicion'],
      [2000, 'Chain of Fools'], [2000, 'One of the Hollywood Ten'], [2001, 'Perfume'], [2001, 'Cats & Dogs'], [2002, 'Run Ronnie Run!'],
      [2002, 'Igby Goes Down'], [2003, 'Dallas 362'], [2003, 'Spinning Boris'], [2004, 'Incident at Loch Ness'], [2004, 'The Life Aquatic with Steve Zissou'],
      [2006, 'Mini\'s First Time'], [2006, 'Fay Grim'], [2006, 'Pittsburgh'], [2006, 'Man of the Year'], [2008, 'Adam Resurrected'],
      [2010, 'The Switch'], [2010, 'Morning Glory'], [2012, 'Tim and Eric\'s Billion Dollar Movie'], [2012, 'Zambezia'], [2014, 'Le Week-End'],
      [2014, 'The Grand Budapest Hotel'], [2015, 'Mortdecai'], [2016, 'Independence Day: Resurgence'], [2017, 'Guardians of the Galaxy Vol. 2'], [2017, 'Thor: Ragnarok'],
      [2018, 'Isle of Dogs'], [2018, 'Jurassic World: Fallen Kingdom'], [2018, 'Hotel Artemis'], [2018, 'The Mountain'], [2021, 'The Boss Baby: Family Business'],
      [2022, 'Jurassic World Dominion'], [2023, 'Asteroid City'], [2023, 'They Shot the Piano Player'], [2024, 'Wicked'], [2025, 'Wicked: For Good'],
    ],
  },
  {
    actor: 'Kevin Bacon',
    movies: [
      [1978, 'Animal House'], [1980, 'Friday the 13th'], [1982, 'Diner'], [1984, 'Footloose'], [1987, 'Planes, Trains and Automobiles'],
      [1988, 'She\'s Having a Baby'], [1990, 'Tremors'], [1990, 'Flatliners'], [1991, 'JFK'], [1992, 'A Few Good Men'],
      [1994, 'The River Wild'], [1995, 'Apollo 13'], [1996, 'Sleepers'], [1998, 'Wild Things'], [1999, 'Stir of Echoes'],
      [2000, 'Hollow Man'], [2003, 'Mystic River'], [2004, 'The Woodsman'], [2011, 'X-Men: First Class'], [2011, 'Crazy, Stupid, Love'],
      [2013, 'R.I.P.D.'], [2015, 'Black Mass'], [2016, 'Patriots Day'], [2022, 'They/Them'], [2024, 'Beverly Hills Cop: Axel F'],
    ],
  },
  {
    actor: 'Nicolas Cage',
    movies: [
      [1982, 'Fast Times at Ridgemont High'], [1983, 'Valley Girl'], [1984, 'Racing with the Moon'], [1984, 'Birdy'], [1986, 'Peggy Sue Got Married'],
      [1987, 'Raising Arizona'], [1987, 'Moonstruck'], [1990, 'Wild at Heart'], [1992, 'Honeymoon in Vegas'], [1995, 'Leaving Las Vegas'],
      [1996, 'The Rock'], [1997, 'Con Air'], [1997, 'Face/Off'], [1998, 'City of Angels'], [2000, 'Gone in 60 Seconds'],
      [2002, 'Adaptation'], [2003, 'Matchstick Men'], [2004, 'National Treasure'], [2005, 'Lord of War'], [2006, 'The Wicker Man'],
      [2007, 'Ghost Rider'], [2009, 'Knowing'], [2010, 'Kick-Ass'], [2010, 'The Sorcerer\'s Apprentice'], [2013, 'The Croods'],
      [2018, 'Mandy'], [2018, 'Spider-Man: Into the Spider-Verse'], [2021, 'Pig'], [2022, 'The Unbearable Weight of Massive Talent'], [2023, 'Dream Scenario'], [2024, 'Longlegs'],
    ],
  },
  {
    actor: 'Michael Douglas',
    movies: [
      [1979, 'The China Syndrome'], [1984, 'Romancing the Stone'], [1985, 'A Chorus Line'], [1985, 'The Jewel of the Nile'], [1987, 'Fatal Attraction'],
      [1987, 'Wall Street'], [1989, 'The War of the Roses'], [1992, 'Basic Instinct'], [1993, 'Falling Down'], [1994, 'Disclosure'],
      [1995, 'The American President'], [1997, 'The Game'], [1998, 'A Perfect Murder'], [2000, 'Wonder Boys'], [2000, 'Traffic'],
      [2001, 'Don\'t Say a Word'], [2003, 'It Runs in the Family'], [2006, 'The Sentinel'], [2009, 'Ghosts of Girlfriends Past'], [2010, 'Wall Street: Money Never Sleeps'],
      [2013, 'Last Vegas'], [2015, 'Ant-Man'], [2018, 'Ant-Man and the Wasp'], [2019, 'Avengers: Endgame'], [2023, 'Ant-Man and the Wasp: Quantumania'],
    ],
  },
  {
    actor: 'Gene Hackman',
    movies: [
      [1967, 'Bonnie and Clyde'], [1969, 'Downhill Racer'], [1970, 'I Never Sang for My Father'], [1971, 'The French Connection'], [1972, 'The Poseidon Adventure'],
      [1974, 'The Conversation'], [1974, 'Young Frankenstein'], [1975, 'Night Moves'], [1977, 'A Bridge Too Far'], [1978, 'Superman'],
      [1981, 'Reds'], [1983, 'Under Fire'], [1983, 'Uncommon Valor'], [1986, 'Hoosiers'], [1987, 'No Way Out'],
      [1988, 'Mississippi Burning'], [1990, 'Postcards from the Edge'], [1992, 'Unforgiven'], [1993, 'The Firm'], [1995, 'Crimson Tide'],
      [1995, 'Get Shorty'], [1995, 'The Quick and the Dead'], [1996, 'The Birdcage'], [1998, 'Enemy of the State'], [2001, 'The Royal Tenenbaums'],
      [2001, 'Behind Enemy Lines'], [2003, 'Runaway Jury'], [2004, 'Welcome to Mooseport'],
    ],
  },
  {
    actor: 'Michael Keaton',
    movies: [
      [1982, 'Night Shift'], [1983, 'Mr. Mom'], [1984, 'Johnny Dangerously'], [1986, 'Gung Ho'], [1988, 'Beetlejuice'],
      [1988, 'Clean and Sober'], [1989, 'Batman'], [1992, 'Batman Returns'], [1993, 'Much Ado About Nothing'], [1996, 'Multiplicity'],
      [1997, 'Jackie Brown'], [1998, 'Out of Sight'], [2005, 'Herbie: Fully Loaded'], [2010, 'The Other Guys'], [2014, 'RoboCop'],
      [2014, 'Birdman'], [2015, 'Spotlight'], [2016, 'The Founder'], [2017, 'Spider-Man: Homecoming'], [2019, 'Dumbo'], [2023, 'The Flash'], [2024, 'Beetlejuice Beetlejuice'],
    ],
  },
  {
    actor: 'John Travolta',
    movies: [
      [1976, 'Carrie'], [1977, 'Saturday Night Fever'], [1978, 'Grease'], [1980, 'Urban Cowboy'], [1981, 'Blow Out'],
      [1983, 'Staying Alive'], [1989, 'Look Who\'s Talking'], [1994, 'Pulp Fiction'], [1995, 'Get Shorty'], [1996, 'Broken Arrow'],
      [1996, 'Michael'], [1997, 'Face/Off'], [1998, 'Primary Colors'], [1998, 'A Civil Action'], [1999, 'The General\'s Daughter'],
      [2000, 'Battlefield Earth'], [2001, 'Swordfish'], [2004, 'The Punisher'], [2007, 'Hairspray'], [2009, 'The Taking of Pelham 123'],
      [2010, 'From Paris with Love'], [2016, 'In a Valley of Violence'], [2018, 'Gotti'],
    ],
  },
  {
    actor: 'Bruce Willis',
    movies: [
      [1987, 'Blind Date'], [1988, 'Die Hard'], [1989, 'Look Who\'s Talking'], [1990, 'Die Hard 2'], [1991, 'The Last Boy Scout'],
      [1992, 'Death Becomes Her'], [1994, 'Pulp Fiction'], [1995, '12 Monkeys'], [1995, 'Die Hard with a Vengeance'], [1997, 'The Fifth Element'],
      [1998, 'Armageddon'], [1998, 'Mercury Rising'], [1999, 'The Sixth Sense'], [2000, 'Unbreakable'], [2000, 'The Whole Nine Yards'],
      [2005, 'Sin City'], [2006, 'Lucky Number Slevin'], [2007, 'Live Free or Die Hard'], [2010, 'Red'], [2012, 'Moonrise Kingdom'],
      [2012, 'Looper'], [2013, 'A Good Day to Die Hard'], [2019, 'Glass'],
    ],
  },
  {
    actor: 'Sigourney Weaver',
    movies: [
      [1977, 'Annie Hall'], [1979, 'Alien'], [1982, 'The Year of Living Dangerously'], [1984, 'Ghostbusters'], [1986, 'Aliens'],
      [1988, 'Gorillas in the Mist'], [1988, 'Working Girl'], [1992, 'Alien 3'], [1993, 'Dave'], [1995, 'Copycat'],
      [1997, 'Alien Resurrection'], [1997, 'The Ice Storm'], [1999, 'Galaxy Quest'], [2001, 'Heartbreakers'], [2003, 'Holes'],
      [2004, 'The Village'], [2008, 'WALL-E'], [2009, 'Avatar'], [2011, 'Paul'], [2012, 'The Cabin in the Woods'],
      [2016, 'A Monster Calls'], [2016, 'Ghostbusters'], [2022, 'Avatar: The Way of Water'],
    ],
  },
  {
    actor: 'Diane Keaton',
    movies: [
      [1972, 'The Godfather'], [1972, 'Play It Again, Sam'], [1973, 'Sleeper'], [1974, 'The Godfather Part II'], [1975, 'Love and Death'],
      [1977, 'Annie Hall'], [1978, 'Interiors'], [1979, 'Manhattan'], [1981, 'Reds'], [1984, 'Mrs. Soffel'],
      [1986, 'Crimes of the Heart'], [1987, 'Baby Boom'], [1991, 'Father of the Bride'], [1993, 'Manhattan Murder Mystery'], [1996, 'The First Wives Club'],
      [2003, 'Something\'s Gotta Give'], [2005, 'The Family Stone'], [2007, 'Because I Said So'], [2018, 'Book Club'], [2023, 'Book Club: The Next Chapter'],
    ],
  },
  {
    actor: 'Michelle Pfeiffer',
    movies: [
      [1982, 'Grease 2'], [1983, 'Scarface'], [1985, 'Ladyhawke'], [1987, 'The Witches of Eastwick'], [1988, 'Married to the Mob'],
      [1988, 'Dangerous Liaisons'], [1989, 'The Fabulous Baker Boys'], [1992, 'Batman Returns'], [1993, 'The Age of Innocence'], [1995, 'Dangerous Minds'],
      [1996, 'One Fine Day'], [2000, 'What Lies Beneath'], [2001, 'I Am Sam'], [2002, 'White Oleander'], [2007, 'Hairspray'],
      [2007, 'Stardust'], [2012, 'Dark Shadows'], [2017, 'mother!'], [2017, 'Murder on the Orient Express'], [2018, 'Ant-Man and the Wasp'], [2020, 'French Exit'],
    ],
  },
  {
    actor: 'Uma Thurman',
    movies: [
      [1988, 'Dangerous Liaisons'], [1988, 'The Adventures of Baron Munchausen'], [1990, 'Henry & June'], [1992, 'Final Analysis'], [1993, 'Mad Dog and Glory'],
      [1994, 'Pulp Fiction'], [1997, 'Batman & Robin'], [1997, 'Gattaca'], [1998, 'Les Miserables'], [2003, 'Kill Bill: Volume 1'],
      [2004, 'Kill Bill: Volume 2'], [2005, 'Be Cool'], [2005, 'Prime'], [2006, 'My Super Ex-Girlfriend'], [2012, 'Bel Ami'],
      [2013, 'Nymphomaniac'], [2015, 'Burnt'], [2018, 'The House That Jack Built'], [2020, 'The War with Grandpa'],
    ],
  },
  {
    actor: 'Alan Rickman',
    movies: [
      [1988, 'Die Hard'], [1990, 'Quigley Down Under'], [1991, 'Robin Hood: Prince of Thieves'], [1991, 'Truly, Madly, Deeply'], [1995, 'Sense and Sensibility'],
      [1996, 'Michael Collins'], [1999, 'Dogma'], [1999, 'Galaxy Quest'], [2001, 'Harry Potter and the Sorcerer\'s Stone'], [2003, 'Love Actually'],
      [2005, 'The Hitchhiker\'s Guide to the Galaxy'], [2006, 'Perfume: The Story of a Murderer'], [2007, 'Sweeney Todd'], [2010, 'Alice in Wonderland'], [2013, 'CBGB'],
      [2015, 'Eye in the Sky'], [2016, 'Alice Through the Looking Glass'],
    ],
  },
  {
    actor: 'Jeremy Irons',
    movies: [
      [1981, 'The French Lieutenant\'s Woman'], [1982, 'Moonlighting'], [1986, 'The Mission'], [1988, 'Dead Ringers'], [1990, 'Reversal of Fortune'],
      [1992, 'Damage'], [1993, 'M. Butterfly'], [1994, 'The Lion King'], [1995, 'Die Hard with a Vengeance'], [1997, 'Lolita'],
      [1998, 'The Man in the Iron Mask'], [2002, 'The Time Machine'], [2004, 'Being Julia'], [2005, 'Kingdom of Heaven'], [2006, 'Inland Empire'],
      [2011, 'Margin Call'], [2012, 'The Words'], [2015, 'High-Rise'], [2016, 'Batman v Superman: Dawn of Justice'], [2021, 'House of Gucci'],
    ],
  },
  {
    actor: 'Mark Wahlberg',
    movies: [
      [1994, 'Renaissance Man'], [1995, 'The Basketball Diaries'], [1996, 'Fear'], [1997, 'Boogie Nights'], [1999, 'Three Kings'],
      [2000, 'The Perfect Storm'], [2001, 'Planet of the Apes'], [2001, 'Rock Star'], [2003, 'The Italian Job'], [2004, 'I Heart Huckabees'],
      [2006, 'The Departed'], [2007, 'Shooter'], [2008, 'The Happening'], [2010, 'Date Night'], [2010, 'The Other Guys'],
      [2010, 'The Fighter'], [2012, 'Ted'], [2013, 'Lone Survivor'], [2014, 'Transformers: Age of Extinction'], [2015, 'Daddy\'s Home'],
      [2016, 'Deepwater Horizon'], [2016, 'Patriots Day'], [2018, 'Mile 22'], [2020, 'Spenser Confidential'], [2022, 'Uncharted'],
    ],
  },
];

const curatedActorFilmographyAuditAdditions: Array<{ actor: string; movies: TimedPiece[] }> = [
  {
    actor: 'Paul Rudd',
    movies: [
      [1995, 'Halloween: The Curse of Michael Myers'], [1996, 'The Size of Watermelons'], [1997, 'The Locusts'], [1998, 'Overnight Delivery'], [1999, '200 Cigarettes'],
      [1999, 'The Cider House Rules'], [2000, 'Gen-Y Cops'], [2001, 'Wet Hot American Summer'], [2001, 'The Chateau'], [2003, 'The Shape of Things'],
      [2003, 'Two Days'], [2003, 'House Hunting'], [2004, 'P.S.'], [2004, 'Wake Up, Ron Burgundy'], [2005, 'The Baxter'],
      [2006, 'Diggers'], [2006, 'Night at the Museum'], [2007, 'Reno 911!: Miami'], [2007, 'I Could Never Be Your Woman'], [2007, 'The Ten'],
      [2007, 'Walk Hard: The Dewey Cox Story'], [2008, 'Over Her Dead Body'], [2008, 'Forgetting Sarah Marshall'], [2009, 'Monsters vs. Aliens'], [2009, 'Year One'],
      [2010, 'Dinner for Schmucks'], [2012, 'Wanderlust'], [2012, 'The Perks of Being a Wallflower'], [2013, 'Admission'], [2013, 'Prince Avalanche'],
      [2013, 'Anchorman 2'], [2014, 'They Came Together'], [2015, 'The Little Prince'], [2016, 'Sausage Party'], [2016, 'The Fundamentals of Caring'],
      [2017, 'Fun Mom Dinner'], [2018, 'Mute'], [2018, 'Ideal Home'], [2019, 'Between Two Ferns: The Movie'], [2022, 'The Bob\'s Burgers Movie'],
      [2023, 'Ant-Man and the Wasp: Quantumania'], [2024, 'Ghostbusters: Frozen Empire'], [2024, 'Friendship'], [2025, 'Death of a Unicorn'],
    ],
  },
  {
    actor: 'Bradley Cooper',
    movies: [
      [2001, 'Wet Hot American Summer'], [2002, 'Changing Lanes'], [2002, 'My Little Eye'], [2002, 'Bending All the Rules'], [2005, 'Wedding Crashers'],
      [2006, 'Failure to Launch'], [2007, 'The Comebacks'], [2008, 'Older than America'], [2008, 'The Rocker'], [2008, 'The Midnight Meat Train'],
      [2008, 'New York, I Love You'], [2008, 'Yes Man'], [2009, 'He\'s Just Not That Into You'], [2009, 'The Hangover'], [2009, 'All About Steve'],
      [2009, 'Case 39'], [2010, 'Valentine\'s Day'], [2010, 'The A-Team'], [2010, 'Brother\'s Justice'], [2011, 'Limitless'],
      [2011, 'The Hangover Part II'], [2012, 'Hit and Run'], [2012, 'The Words'], [2012, 'Silver Linings Playbook'], [2012, 'The Place Beyond the Pines'],
      [2013, 'The Hangover Part III'], [2013, 'American Hustle'], [2014, 'Guardians of the Galaxy'], [2014, 'Serena'], [2014, 'American Sniper'],
      [2015, 'Aloha'], [2015, 'Burnt'], [2015, 'Joy'], [2016, '10 Cloverfield Lane'], [2016, 'War Dogs'],
      [2017, 'Guardians of the Galaxy Vol. 2'], [2018, 'Avengers: Infinity War'], [2018, 'A Star Is Born'], [2018, 'The Mule'], [2019, 'Avengers: Endgame'],
      [2021, 'Licorice Pizza'], [2021, 'Nightmare Alley'], [2023, 'Dungeons & Dragons: Honor Among Thieves'], [2023, 'Guardians of the Galaxy Vol. 3'], [2023, 'Maestro'],
    ],
  },
  {
    actor: 'Robert Downey Jr.',
    movies: [
      [1970, 'Pound'], [1985, 'Tuff Turf'], [1985, 'Weird Science'], [1986, 'Back to School'], [1987, 'The Pick-up Artist'],
      [1987, 'Less Than Zero'], [1988, 'Johnny Be Good'], [1989, 'True Believer'], [1989, 'Chances Are'], [1990, 'Air America'],
      [1991, 'Soapdish'], [1992, 'Chaplin'], [1993, 'Heart and Souls'], [1994, 'Natural Born Killers'], [1994, 'Only You'],
      [1995, 'Restoration'], [1995, 'Richard III'], [1997, 'One Night Stand'], [1998, 'U.S. Marshals'], [1999, 'Bowfinger'],
      [2000, 'Wonder Boys'], [2003, 'The Singing Detective'], [2003, 'Gothika'], [2005, 'Kiss Kiss Bang Bang'], [2005, 'Good Night, and Good Luck'],
      [2006, 'A Scanner Darkly'], [2007, 'Zodiac'], [2008, 'Iron Man'], [2008, 'The Incredible Hulk'], [2008, 'Tropic Thunder'],
      [2009, 'Sherlock Holmes'], [2010, 'Iron Man 2'], [2010, 'Due Date'], [2012, 'The Avengers'], [2013, 'Iron Man 3'],
      [2014, 'The Judge'], [2015, 'Avengers: Age of Ultron'], [2016, 'Captain America: Civil War'], [2017, 'Spider-Man: Homecoming'], [2018, 'Avengers: Infinity War'],
      [2019, 'Avengers: Endgame'], [2020, 'Dolittle'], [2023, 'Oppenheimer'],
    ],
  },
  {
    actor: 'Ryan Reynolds',
    movies: [
      [1993, 'Ordinary Magic'], [1996, 'Sabrina the Teenage Witch'], [1999, 'Coming Soon'], [1999, 'Dick'], [2001, 'Finder\'s Fee'],
      [2002, 'National Lampoon\'s Van Wilder'], [2002, 'Buying the Cow'], [2003, 'Foolproof'], [2004, 'Harold & Kumar Go to White Castle'], [2004, 'Blade: Trinity'],
      [2005, 'The Amityville Horror'], [2005, 'Waiting...'], [2005, 'Just Friends'], [2006, 'Smokin\' Aces'], [2008, 'Definitely, Maybe'],
      [2009, 'Adventureland'], [2009, 'X-Men Origins: Wolverine'], [2009, 'The Proposal'], [2010, 'Buried'], [2011, 'Green Lantern'],
      [2012, 'Safe House'], [2013, 'The Croods'], [2013, 'R.I.P.D.'], [2013, 'Turbo'], [2014, 'The Voices'],
      [2015, 'Woman in Gold'], [2015, 'Mississippi Grind'], [2016, 'Deadpool'], [2016, 'Criminal'], [2017, 'Life'],
      [2017, 'The Hitman\'s Bodyguard'], [2018, 'Deadpool 2'], [2019, 'Pokemon Detective Pikachu'], [2019, '6 Underground'], [2020, 'The Croods: A New Age'],
      [2021, 'Free Guy'], [2021, 'Red Notice'], [2022, 'The Adam Project'], [2022, 'Spirited'], [2024, 'IF'],
      [2024, 'Deadpool & Wolverine'],
    ],
  },
  {
    actor: 'Jake Gyllenhaal',
    movies: [
      [1991, 'City Slickers'], [1993, 'A Dangerous Woman'], [1998, 'Homegrown'], [1999, 'October Sky'], [2001, 'Donnie Darko'],
      [2001, 'Bubble Boy'], [2001, 'Lovely & Amazing'], [2002, 'Highway'], [2002, 'The Good Girl'], [2002, 'Moonlight Mile'],
      [2004, 'The Day After Tomorrow'], [2005, 'Brokeback Mountain'], [2005, 'Jarhead'], [2007, 'Zodiac'], [2007, 'Rendition'],
      [2009, 'Brothers'], [2010, 'Prince of Persia: The Sands of Time'], [2010, 'Love & Other Drugs'], [2011, 'Source Code'], [2012, 'End of Watch'],
      [2013, 'Prisoners'], [2013, 'Enemy'], [2014, 'Nightcrawler'], [2015, 'Everest'], [2015, 'Southpaw'],
      [2015, 'Demolition'], [2016, 'Nocturnal Animals'], [2017, 'Life'], [2017, 'Okja'], [2017, 'Stronger'],
      [2018, 'Wildlife'], [2019, 'Velvet Buzzsaw'], [2019, 'Spider-Man: Far From Home'], [2021, 'The Guilty'], [2022, 'Ambulance'],
      [2022, 'Strange World'], [2023, 'Guy Ritchie\'s The Covenant'], [2024, 'Road House'],
    ],
  },
  {
    actor: 'Matthew McConaughey',
    movies: [
      [1993, 'Dazed and Confused'], [1994, 'Angels in the Outfield'], [1994, 'Texas Chainsaw Massacre: The Next Generation'], [1996, 'Lone Star'], [1996, 'A Time to Kill'],
      [1997, 'Contact'], [1997, 'Amistad'], [1999, 'EDtv'], [2000, 'U-571'], [2001, 'The Wedding Planner'],
      [2001, 'Frailty'], [2002, 'Reign of Fire'], [2003, 'How to Lose a Guy in 10 Days'], [2005, 'Sahara'], [2006, 'Failure to Launch'],
      [2006, 'We Are Marshall'], [2008, 'Fool\'s Gold'], [2008, 'Tropic Thunder'], [2009, 'Ghosts of Girlfriends Past'], [2011, 'The Lincoln Lawyer'],
      [2011, 'Killer Joe'], [2011, 'Bernie'], [2012, 'Magic Mike'], [2012, 'Mud'], [2013, 'Dallas Buyers Club'],
      [2013, 'The Wolf of Wall Street'], [2014, 'Interstellar'], [2015, 'The Sea of Trees'], [2016, 'Free State of Jones'], [2016, 'Kubo and the Two Strings'],
      [2016, 'Sing'], [2016, 'Gold'], [2017, 'The Dark Tower'], [2018, 'White Boy Rick'], [2019, 'Serenity'],
      [2019, 'The Beach Bum'], [2019, 'The Gentlemen'], [2021, 'Sing 2'],
    ],
  },
  {
    actor: 'Ben Affleck',
    movies: [
      [1992, 'School Ties'], [1993, 'Dazed and Confused'], [1995, 'Mallrats'], [1997, 'Chasing Amy'], [1997, 'Good Will Hunting'],
      [1998, 'Armageddon'], [1998, 'Shakespeare in Love'], [1999, 'Dogma'], [2000, 'Boiler Room'], [2000, 'Reindeer Games'],
      [2001, 'Pearl Harbor'], [2001, 'Jay and Silent Bob Strike Back'], [2002, 'The Sum of All Fears'], [2003, 'Daredevil'], [2003, 'Gigli'],
      [2003, 'Paycheck'], [2004, 'Jersey Girl'], [2004, 'Surviving Christmas'], [2006, 'Hollywoodland'], [2006, 'Smokin\' Aces'],
      [2009, 'State of Play'], [2009, 'Extract'], [2010, 'The Town'], [2012, 'Argo'], [2012, 'To the Wonder'],
      [2013, 'Runner Runner'], [2014, 'Gone Girl'], [2016, 'Batman v Superman: Dawn of Justice'], [2016, 'The Accountant'], [2017, 'Live by Night'],
      [2017, 'Justice League'], [2019, 'Triple Frontier'], [2020, 'The Way Back'], [2021, 'The Last Duel'], [2022, 'Deep Water'],
      [2023, 'Air'], [2023, 'The Flash'], [2023, 'Hypnotic'],
    ],
  },
  {
    actor: 'Amy Adams',
    movies: [
      [1999, 'Drop Dead Gorgeous'], [2002, 'Catch Me If You Can'], [2005, 'Junebug'], [2006, 'Talladega Nights'], [2007, 'Enchanted'],
      [2007, 'Charlie Wilson\'s War'], [2008, 'Doubt'], [2009, 'Julie & Julia'], [2009, 'Night at the Museum: Battle of the Smithsonian'], [2010, 'Leap Year'],
      [2010, 'The Fighter'], [2011, 'The Muppets'], [2012, 'The Master'], [2012, 'Trouble with the Curve'], [2013, 'Man of Steel'],
      [2013, 'American Hustle'], [2013, 'Her'], [2014, 'Big Eyes'], [2016, 'Batman v Superman: Dawn of Justice'], [2016, 'Arrival'],
      [2016, 'Nocturnal Animals'], [2017, 'Justice League'], [2018, 'Vice'], [2021, 'The Woman in the Window'], [2021, 'Dear Evan Hansen'],
      [2022, 'Disenchanted'], [2024, 'Nightbitch'],
    ],
  },
  {
    actor: 'Reese Witherspoon',
    movies: [
      [1991, 'The Man in the Moon'], [1996, 'Freeway'], [1998, 'Pleasantville'], [1999, 'Election'], [1999, 'Cruel Intentions'],
      [2000, 'American Psycho'], [2000, 'Little Nicky'], [2001, 'Legally Blonde'], [2002, 'Sweet Home Alabama'], [2004, 'Vanity Fair'],
      [2005, 'Walk the Line'], [2005, 'Just Like Heaven'], [2006, 'Penelope'], [2007, 'Rendition'], [2008, 'Four Christmases'],
      [2010, 'How Do You Know'], [2011, 'Water for Elephants'], [2012, 'This Means War'], [2012, 'Mud'], [2013, 'Devil\'s Knot'],
      [2014, 'Wild'], [2014, 'Inherent Vice'], [2015, 'Hot Pursuit'], [2016, 'Sing'], [2018, 'A Wrinkle in Time'],
      [2021, 'Sing 2'], [2023, 'Your Place or Mine'],
    ],
  },
  {
    actor: 'Cameron Diaz',
    movies: [
      [1994, 'The Mask'], [1995, 'The Last Supper'], [1996, 'Feeling Minnesota'], [1997, 'My Best Friend\'s Wedding'], [1998, 'There\'s Something About Mary'],
      [1998, 'Very Bad Things'], [1999, 'Being John Malkovich'], [1999, 'Any Given Sunday'], [2000, 'Things You Can Tell Just by Looking at Her'], [2000, 'Charlie\'s Angels'],
      [2001, 'Shrek'], [2001, 'Vanilla Sky'], [2002, 'Gangs of New York'], [2002, 'The Sweetest Thing'], [2003, 'Charlie\'s Angels: Full Throttle'],
      [2004, 'Shrek 2'], [2005, 'In Her Shoes'], [2006, 'The Holiday'], [2007, 'Shrek the Third'], [2008, 'What Happens in Vegas'],
      [2009, 'My Sister\'s Keeper'], [2010, 'Knight and Day'], [2011, 'The Green Hornet'], [2011, 'Bad Teacher'], [2012, 'What to Expect When You\'re Expecting'],
      [2012, 'Gambit'], [2013, 'The Counselor'], [2014, 'The Other Woman'], [2014, 'Sex Tape'], [2014, 'Annie'],
      [2025, 'Back in Action'],
    ],
  },
  {
    actor: 'Julianne Moore',
    movies: [
      [1990, 'Tales from the Darkside: The Movie'], [1992, 'The Hand That Rocks the Cradle'], [1993, 'Short Cuts'], [1993, 'The Fugitive'], [1994, 'Vanya on 42nd Street'],
      [1995, 'Safe'], [1995, 'Nine Months'], [1995, 'Assassins'], [1997, 'The Lost World: Jurassic Park'], [1997, 'Boogie Nights'],
      [1998, 'The Big Lebowski'], [1998, 'Psycho'], [1999, 'Magnolia'], [1999, 'The End of the Affair'], [2001, 'Hannibal'],
      [2002, 'Far from Heaven'], [2002, 'The Hours'], [2004, 'The Forgotten'], [2006, 'Children of Men'], [2007, 'Savage Grace'],
      [2009, 'A Single Man'], [2010, 'The Kids Are All Right'], [2011, 'Crazy, Stupid, Love'], [2013, 'Carrie'], [2013, 'Don Jon'],
      [2014, 'Still Alice'], [2014, 'The Hunger Games: Mockingjay - Part 1'], [2015, 'The Hunger Games: Mockingjay - Part 2'], [2017, 'Kingsman: The Golden Circle'], [2018, 'Gloria Bell'],
      [2023, 'May December'], [2024, 'The Room Next Door'],
    ],
  },
];

const artistSongSupplements: Array<{ artist: string; songs: TimedPiece[] }> = [
  {
    artist: 'The Beatles',
    songs: [
      [1962, 'Love Me Do'], [1963, 'From Me to You'], [1963, 'Twist and Shout'], [1963, 'All My Loving'], [1964, 'Can\'t Buy Me Love'],
      [1964, 'And I Love Her'], [1964, 'I Feel Fine'], [1965, 'Ticket to Ride'], [1965, 'We Can Work It Out'], [1965, 'Day Tripper'],
      [1965, 'Norwegian Wood'], [1965, 'In My Life'], [1966, 'Paperback Writer'], [1966, 'Yellow Submarine'], [1966, 'Got to Get You into My Life'],
      [1967, 'Strawberry Fields Forever'], [1967, 'Lucy in the Sky with Diamonds'], [1967, 'Sgt. Pepper\'s Lonely Hearts Club Band'], [1967, 'With a Little Help from My Friends'],
      [1967, 'A Day in the Life'], [1967, 'Hello, Goodbye'], [1968, 'Lady Madonna'], [1968, 'While My Guitar Gently Weeps'], [1968, 'Ob-La-Di, Ob-La-Da'],
      [1968, 'Blackbird'], [1968, 'Revolution'], [1969, 'Get Back'], [1969, 'The Ballad of John and Yoko'], [1969, 'Octopus\'s Garden'], [1970, 'Across the Universe'],
    ],
  },
  {
    artist: 'Taylor Swift',
    songs: [
      [2006, 'Tim McGraw'], [2008, 'Fearless'], [2010, 'Back to December'], [2010, 'Mean'], [2012, '22'], [2012, 'Begin Again'],
      [2014, 'Wildest Dreams'], [2017, '...Ready for It?'], [2017, 'Delicate'], [2019, 'You Need to Calm Down'], [2020, 'Exile'], [2020, 'Willow'],
      [2021, 'All Too Well'], [2022, 'Lavender Haze'], [2022, 'Bejeweled'], [2024, 'Fortnight'],
    ],
  },
  {
    artist: 'Madonna',
    songs: [
      [1983, 'Borderline'], [1984, 'Lucky Star'], [1985, 'Crazy for You'], [1985, 'Dress You Up'], [1986, 'Live to Tell'], [1986, 'True Blue'],
      [1989, 'Express Yourself'], [1989, 'Cherish'], [1992, 'Erotica'], [1992, 'This Used to Be My Playground'], [1994, 'Take a Bow'], [2001, 'Don\'t Tell Me'],
      [2002, 'Die Another Day'], [2003, 'American Life'], [2003, 'Hollywood'], [2005, 'Sorry'],
    ],
  },
  {
    artist: 'Michael Jackson',
    songs: [
      [1972, 'Ben'], [1979, 'Off the Wall'], [1982, 'The Girl Is Mine'], [1982, 'Wanna Be Startin\' Somethin\''], [1982, 'Human Nature'],
      [1982, 'P.Y.T.'], [1987, 'Dirty Diana'], [1987, 'I Just Can\'t Stop Loving You'], [1991, 'Heal the World'], [1991, 'Who Is It'],
      [1992, 'Will You Be There'], [1995, 'Earth Song'], [1995, 'They Don\'t Care About Us'], [2001, 'You Rock My World'],
    ],
  },
  {
    artist: 'Beyonce',
    songs: [
      [2003, 'Me, Myself and I'], [2006, 'Deja Vu'], [2006, 'Beautiful Liar'], [2008, 'Diva'], [2009, 'Sweet Dreams'], [2011, 'Best Thing I Never Had'],
      [2011, 'Countdown'], [2013, 'XO'], [2013, 'Partition'], [2016, 'Hold Up'], [2016, 'Freedom'], [2019, 'Spirit'], [2024, '16 Carriages'],
    ],
  },
  {
    artist: 'Queen',
    songs: [
      [1973, 'Keep Yourself Alive'], [1974, 'Seven Seas of Rhye'], [1976, 'You\'re My Best Friend'], [1978, 'Bicycle Race'], [1980, 'Play the Game'],
      [1980, 'Flash'], [1982, 'Body Language'], [1984, 'Hammer to Fall'], [1986, 'Who Wants to Live Forever'], [1989, 'I Want It All'],
      [1989, 'The Miracle'], [1991, 'Innuendo'], [1995, 'Heaven for Everyone'],
    ],
  },
];

const artistHitSongAdditions: Array<{ artist: string; songs: TimedPiece[] }> = [
  {
    artist: 'The Rolling Stones',
    songs: [
      [1964, 'Time Is on My Side'], [1965, 'The Last Time'], [1965, 'Satisfaction'], [1965, 'Get Off of My Cloud'], [1966, 'Paint It Black'],
      [1966, '19th Nervous Breakdown'], [1967, 'Ruby Tuesday'], [1968, 'Jumpin\' Jack Flash'], [1968, 'Sympathy for the Devil'], [1969, 'Honky Tonk Women'],
      [1969, 'Gimme Shelter'], [1971, 'Brown Sugar'], [1971, 'Wild Horses'], [1972, 'Tumbling Dice'], [1973, 'Angie'], [1978, 'Miss You'],
      [1981, 'Start Me Up'], [1989, 'Mixed Emotions'], [1997, 'Anybody Seen My Baby?'],
    ],
  },
  {
    artist: 'Fleetwood Mac',
    songs: [
      [1968, 'Black Magic Woman'], [1975, 'Rhiannon'], [1975, 'Landslide'], [1975, 'Say You Love Me'], [1976, 'Go Your Own Way'],
      [1977, 'Dreams'], [1977, 'Don\'t Stop'], [1977, 'The Chain'], [1977, 'You Make Loving Fun'], [1979, 'Tusk'],
      [1982, 'Hold Me'], [1987, 'Big Love'], [1987, 'Little Lies'], [1987, 'Everywhere'], [1997, 'Silver Springs'],
    ],
  },
  {
    artist: 'ABBA',
    songs: [
      [1974, 'Waterloo'], [1975, 'SOS'], [1975, 'Mamma Mia'], [1976, 'Fernando'], [1976, 'Dancing Queen'], [1976, 'Money, Money, Money'],
      [1977, 'Knowing Me, Knowing You'], [1977, 'The Name of the Game'], [1978, 'Take a Chance on Me'], [1979, 'Chiquitita'], [1979, 'Does Your Mother Know'],
      [1979, 'Gimme! Gimme! Gimme!'], [1980, 'The Winner Takes It All'], [1980, 'Super Trouper'], [1981, 'One of Us'],
    ],
  },
  {
    artist: 'Eminem',
    songs: [
      [1999, 'My Name Is'], [1999, 'Guilty Conscience'], [2000, 'The Real Slim Shady'], [2000, 'Stan'], [2000, 'The Way I Am'],
      [2002, 'Without Me'], [2002, 'Lose Yourself'], [2002, 'Cleanin\' Out My Closet'], [2004, 'Just Lose It'], [2004, 'Mockingbird'],
      [2009, 'Crack a Bottle'], [2010, 'Not Afraid'], [2010, 'Love the Way You Lie'], [2013, 'Berzerk'], [2013, 'The Monster'], [2018, 'Godzilla'], [2024, 'Houdini'],
    ],
  },
  {
    artist: 'Coldplay',
    songs: [
      [2000, 'Yellow'], [2000, 'Trouble'], [2002, 'In My Place'], [2002, 'The Scientist'], [2002, 'Clocks'], [2005, 'Speed of Sound'],
      [2005, 'Fix You'], [2008, 'Viva la Vida'], [2011, 'Every Teardrop Is a Waterfall'], [2011, 'Paradise'], [2014, 'A Sky Full of Stars'],
      [2015, 'Adventure of a Lifetime'], [2017, 'Something Just Like This'], [2021, 'Higher Power'], [2021, 'My Universe'],
    ],
  },
  {
    artist: 'Ariana Grande',
    songs: [
      [2013, 'The Way'], [2014, 'Problem'], [2014, 'Break Free'], [2014, 'Love Me Harder'], [2016, 'Dangerous Woman'],
      [2016, 'Side to Side'], [2018, 'No Tears Left to Cry'], [2018, 'God Is a Woman'], [2018, 'Thank U, Next'], [2019, '7 Rings'],
      [2019, 'Break Up with Your Girlfriend, I\'m Bored'], [2020, 'Stuck with U'], [2020, 'Positions'], [2024, 'Yes, And?'], [2024, 'We Can\'t Be Friends'],
    ],
  },
  {
    artist: 'Led Zeppelin',
    songs: [
      [1969, 'Good Times Bad Times'], [1969, 'Communication Breakdown'], [1969, 'Dazed and Confused'], [1969, 'Whole Lotta Love'], [1969, 'Ramble On'],
      [1970, 'Immigrant Song'], [1970, 'Since I\'ve Been Loving You'], [1970, 'Tangerine'], [1971, 'Black Dog'], [1971, 'Rock and Roll'],
      [1971, 'Stairway to Heaven'], [1971, 'Going to California'], [1973, 'Over the Hills and Far Away'], [1973, 'D\'yer Mak\'er'], [1975, 'Kashmir'], [1979, 'Fool in the Rain'],
    ],
  },
  {
    artist: 'Pink Floyd',
    songs: [
      [1967, 'Arnold Layne'], [1967, 'See Emily Play'], [1968, 'Set the Controls for the Heart of the Sun'], [1971, 'One of These Days'], [1971, 'Echoes'],
      [1973, 'Money'], [1973, 'Time'], [1973, 'Us and Them'], [1975, 'Shine On You Crazy Diamond'], [1975, 'Wish You Were Here'],
      [1977, 'Another Brick in the Wall'], [1979, 'Comfortably Numb'], [1979, 'Hey You'], [1987, 'Learning to Fly'], [1994, 'High Hopes'],
    ],
  },
  {
    artist: 'Kanye West',
    songs: [
      [2003, 'Through the Wire'], [2004, 'Jesus Walks'], [2004, 'All Falls Down'], [2005, 'Gold Digger'], [2005, 'Touch the Sky'],
      [2007, 'Stronger'], [2007, 'Good Life'], [2008, 'Heartless'], [2008, 'Love Lockdown'], [2010, 'Power'],
      [2010, 'Runaway'], [2010, 'Monster'], [2011, 'Otis'], [2011, 'No Church in the Wild'], [2013, 'Black Skinhead'], [2013, 'Bound 2'],
      [2016, 'Famous'], [2016, 'Father Stretch My Hands'], [2021, 'Hurricane'], [2024, 'Carnival'],
    ],
  },
  {
    artist: 'Jay-Z',
    songs: [
      [1996, 'Dead Presidents II'], [1996, 'Can\'t Knock the Hustle'], [1998, 'Hard Knock Life'], [1999, 'Big Pimpin'], [2001, 'Izzo'],
      [2001, 'Takeover'], [2001, 'Song Cry'], [2003, '99 Problems'], [2003, 'Dirt off Your Shoulder'], [2004, 'Encore'],
      [2006, 'Show Me What You Got'], [2007, 'Roc Boys'], [2009, 'Run This Town'], [2009, 'Empire State of Mind'], [2011, 'Otis'],
      [2011, 'No Church in the Wild'], [2013, 'Holy Grail'], [2017, 'The Story of O.J.'],
    ],
  },
  {
    artist: 'Ed Sheeran',
    songs: [
      [2011, 'The A Team'], [2011, 'Lego House'], [2014, 'Sing'], [2014, 'Don\'t'], [2014, 'Thinking Out Loud'],
      [2017, 'Shape of You'], [2017, 'Castle on the Hill'], [2017, 'Galway Girl'], [2017, 'Perfect'], [2019, 'I Don\'t Care'],
      [2019, 'Beautiful People'], [2021, 'Bad Habits'], [2021, 'Shivers'], [2021, 'Overpass Graffiti'], [2023, 'Eyes Closed'],
    ],
  },
  {
    artist: 'Billie Eilish',
    songs: [
      [2016, 'Ocean Eyes'], [2017, 'Bellyache'], [2017, 'Idontwannabeyouanymore'], [2018, 'Lovely'], [2018, 'When the Party\'s Over'],
      [2019, 'Bad Guy'], [2019, 'Bury a Friend'], [2019, 'All the Good Girls Go to Hell'], [2020, 'Everything I Wanted'], [2020, 'No Time to Die'],
      [2021, 'Your Power'], [2021, 'Happier Than Ever'], [2023, 'What Was I Made For?'], [2024, 'Lunch'], [2024, 'Birds of a Feather'],
    ],
  },
  {
    artist: 'Radiohead',
    songs: [
      [1992, 'Creep'], [1995, 'Fake Plastic Trees'], [1995, 'High and Dry'], [1995, 'Street Spirit'], [1997, 'Paranoid Android'],
      [1997, 'Karma Police'], [1997, 'No Surprises'], [2000, 'Everything in Its Right Place'], [2000, 'Idioteque'], [2001, 'Knives Out'],
      [2003, 'There There'], [2003, '2 + 2 = 5'], [2007, 'Nude'], [2007, 'Reckoner'], [2007, 'Jigsaw Falling into Place'], [2016, 'Burn the Witch'], [2016, 'Daydreaming'],
    ],
  },
  {
    artist: 'Aerosmith',
    songs: [
      [1973, 'Dream On'], [1975, 'Sweet Emotion'], [1975, 'Walk This Way'], [1976, 'Back in the Saddle'], [1977, 'Draw the Line'],
      [1987, 'Dude Looks Like a Lady'], [1989, 'Love in an Elevator'], [1989, 'Janie\'s Got a Gun'], [1993, 'Livin\' on the Edge'], [1993, 'Cryin\''],
      [1994, 'Crazy'], [1994, 'Amazing'], [1998, 'I Don\'t Want to Miss a Thing'], [2001, 'Jaded'],
    ],
  },
  {
    artist: 'The Beach Boys',
    songs: [
      [1962, 'Surfin\' Safari'], [1963, 'Surfin\' U.S.A.'], [1963, 'Surfer Girl'], [1964, 'Fun, Fun, Fun'], [1964, 'I Get Around'],
      [1964, 'Don\'t Worry Baby'], [1965, 'Help Me, Rhonda'], [1965, 'California Girls'], [1966, 'Sloop John B'], [1966, 'Wouldn\'t It Be Nice'],
      [1966, 'God Only Knows'], [1966, 'Good Vibrations'], [1968, 'Do It Again'], [1988, 'Kokomo'],
    ],
  },
  {
    artist: 'Bee Gees',
    songs: [
      [1967, 'To Love Somebody'], [1967, 'Massachusetts'], [1968, 'Words'], [1971, 'How Can You Mend a Broken Heart'], [1975, 'Jive Talkin\''],
      [1975, 'Nights on Broadway'], [1976, 'You Should Be Dancing'], [1977, 'How Deep Is Your Love'], [1977, 'Stayin\' Alive'], [1977, 'Night Fever'],
      [1979, 'Too Much Heaven'], [1979, 'Tragedy'], [1979, 'Love You Inside Out'], [1987, 'You Win Again'],
    ],
  },
  {
    artist: 'Bon Jovi',
    songs: [
      [1984, 'Runaway'], [1986, 'You Give Love a Bad Name'], [1986, 'Livin\' on a Prayer'], [1986, 'Wanted Dead or Alive'], [1988, 'Bad Medicine'],
      [1988, 'Born to Be My Baby'], [1992, 'Keep the Faith'], [1992, 'Bed of Roses'], [1994, 'Always'], [2000, 'It\'s My Life'],
      [2002, 'Everyday'], [2005, 'Have a Nice Day'], [2005, 'Who Says You Can\'t Go Home'], [2009, 'We Weren\'t Born to Follow'],
    ],
  },
  {
    artist: 'Mariah Carey',
    songs: [
      [1991, 'Someday'], [1991, 'Can\'t Let Go'], [1992, 'Make It Happen'], [1995, 'Always Be My Baby'], [1997, 'My All'],
      [1998, 'When You Believe'], [1999, 'Thank God I Found You'], [2001, 'Loverboy'], [2005, 'Don\'t Forget About Us'], [2008, 'Bye Bye'],
      [2009, 'Obsessed'], [2013, 'Beautiful'],
    ],
  },
  {
    artist: 'Celine Dion',
    songs: [
      [1990, 'Where Does My Heart Beat Now'], [1991, 'Beauty and the Beast'], [1993, 'The Power of Love'], [1993, 'When I Fall in Love'], [1996, 'Because You Loved Me'],
      [1996, 'It\'s All Coming Back to Me Now'], [1996, 'All by Myself'], [1997, 'My Heart Will Go On'], [1998, 'I\'m Your Angel'], [1999, 'That\'s the Way It Is'],
      [2002, 'A New Day Has Come'], [2002, 'I\'m Alive'], [2007, 'Taking Chances'], [2019, 'Imperfections'],
    ],
  },
  {
    artist: 'The Doors',
    songs: [
      [1967, 'Break On Through'], [1967, 'Light My Fire'], [1967, 'People Are Strange'], [1967, 'Love Me Two Times'], [1968, 'Hello, I Love You'],
      [1968, 'Touch Me'], [1968, 'The Unknown Soldier'], [1970, 'Roadhouse Blues'], [1971, 'Riders on the Storm'], [1971, 'L.A. Woman'],
    ],
  },
  {
    artist: 'Marvin Gaye',
    songs: [
      [1963, 'Pride and Joy'], [1965, 'How Sweet It Is'], [1967, 'Ain\'t No Mountain High Enough'], [1968, 'I Heard It Through the Grapevine'], [1968, 'Ain\'t Nothing Like the Real Thing'],
      [1971, 'What\'s Going On'], [1971, 'Mercy Mercy Me'], [1971, 'Inner City Blues'], [1973, 'Let\'s Get It On'], [1977, 'Got to Give It Up'],
      [1982, 'Sexual Healing'],
    ],
  },
  {
    artist: 'Guns N\' Roses',
    songs: [
      [1987, 'Welcome to the Jungle'], [1987, 'Sweet Child o\' Mine'], [1987, 'Paradise City'], [1987, 'Mr. Brownstone'], [1988, 'Patience'],
      [1991, 'You Could Be Mine'], [1991, 'Don\'t Cry'], [1991, 'November Rain'], [1991, 'Live and Let Die'], [1991, 'Knockin\' on Heaven\'s Door'],
      [1991, 'Civil War'], [1993, 'Since I Don\'t Have You'],
    ],
  },
  {
    artist: 'Janet Jackson',
    songs: [
      [1986, 'What Have You Done for Me Lately'], [1986, 'Nasty'], [1986, 'When I Think of You'], [1989, 'Miss You Much'], [1989, 'Rhythm Nation'],
      [1989, 'Escapade'], [1989, 'Black Cat'], [1993, 'That\'s the Way Love Goes'], [1993, 'Again'], [1997, 'Together Again'],
      [2000, 'Doesn\'t Really Matter'], [2001, 'All for You'], [2004, 'I Want You'], [2006, 'Call on Me'],
    ],
  },
  {
    artist: 'Joni Mitchell',
    songs: [
      [1968, 'Both Sides Now'], [1969, 'Chelsea Morning'], [1970, 'Big Yellow Taxi'], [1970, 'Woodstock'], [1971, 'Carey'],
      [1971, 'A Case of You'], [1971, 'River'], [1972, 'You Turn Me On, I\'m a Radio'], [1974, 'Help Me'], [1974, 'Free Man in Paris'],
      [1976, 'Coyote'],
    ],
  },
  {
    artist: 'Bob Marley',
    songs: [
      [1973, 'Get Up, Stand Up'], [1973, 'I Shot the Sheriff'], [1974, 'No Woman, No Cry'], [1976, 'Positive Vibration'], [1977, 'Exodus'],
      [1977, 'Jamming'], [1977, 'Three Little Birds'], [1978, 'Is This Love'], [1978, 'Satisfy My Soul'], [1980, 'Could You Be Loved'],
      [1980, 'Redemption Song'], [1980, 'Buffalo Soldier'], [1984, 'One Love'],
    ],
  },
  {
    artist: 'Metallica',
    songs: [
      [1983, 'Seek & Destroy'], [1984, 'For Whom the Bell Tolls'], [1984, 'Fade to Black'], [1986, 'Master of Puppets'], [1988, 'One'],
      [1991, 'Enter Sandman'], [1991, 'The Unforgiven'], [1991, 'Nothing Else Matters'], [1991, 'Sad but True'], [1996, 'Until It Sleeps'],
      [1997, 'The Memory Remains'], [1998, 'Whiskey in the Jar'], [2008, 'The Day That Never Comes'], [2016, 'Hardwired'],
    ],
  },
  {
    artist: 'Olivia Rodrigo',
    songs: [
      [2021, 'Drivers License'], [2021, 'Deja Vu'], [2021, 'Good 4 U'], [2021, 'Traitor'], [2021, 'Brutal'],
      [2021, 'Favorite Crime'], [2023, 'Vampire'], [2023, 'Bad Idea Right?'], [2023, 'Get Him Back!'], [2023, 'All-American Bitch'],
    ],
  },
  {
    artist: 'Paul Simon',
    songs: [
      [1972, 'Mother and Child Reunion'], [1972, 'Me and Julio Down by the Schoolyard'], [1973, 'Kodachrome'], [1973, 'Loves Me Like a Rock'], [1975, '50 Ways to Leave Your Lover'],
      [1975, 'Still Crazy After All These Years'], [1980, 'Late in the Evening'], [1986, 'You Can Call Me Al'], [1986, 'Graceland'], [1986, 'Diamonds on the Soles of Her Shoes'],
      [1990, 'The Obvious Child'],
    ],
  },
  {
    artist: 'Frank Sinatra',
    songs: [
      [1940, 'I\'ll Never Smile Again'], [1942, 'Night and Day'], [1946, 'Nancy'], [1953, 'I\'ve Got the World on a String'], [1954, 'Young at Heart'],
      [1955, 'Learnin\' the Blues'], [1956, 'I\'ve Got You Under My Skin'], [1958, 'Come Fly with Me'], [1958, 'Witchcraft'], [1966, 'Strangers in the Night'],
      [1966, 'Summer Wind'], [1969, 'My Way'], [1979, 'New York, New York'],
    ],
  },
  {
    artist: 'Bruce Springsteen',
    songs: [
      [1973, 'Blinded by the Light'], [1973, 'Spirit in the Night'], [1975, 'Born to Run'], [1975, 'Thunder Road'], [1978, 'Badlands'],
      [1980, 'The River'], [1980, 'Hungry Heart'], [1982, 'Atlantic City'], [1984, 'Born in the U.S.A.'], [1984, 'Dancing in the Dark'],
      [1984, 'Glory Days'], [1984, 'My Hometown'], [1994, 'Streets of Philadelphia'], [2002, 'The Rising'], [2007, 'Radio Nowhere'],
    ],
  },
  {
    artist: 'The Weeknd',
    songs: [
      [2011, 'Wicked Games'], [2014, 'Often'], [2014, 'Love Me Harder'], [2015, 'Earned It'], [2015, 'The Hills'],
      [2015, 'Can\'t Feel My Face'], [2016, 'Starboy'], [2016, 'I Feel It Coming'], [2018, 'Call Out My Name'], [2019, 'Heartless'],
      [2019, 'Blinding Lights'], [2020, 'Save Your Tears'], [2021, 'Take My Breath'], [2022, 'Sacrifice'], [2023, 'Popular'],
    ],
  },
  {
    artist: 'The Who',
    songs: [
      [1965, 'My Generation'], [1965, 'The Kids Are Alright'], [1966, 'Substitute'], [1967, 'I Can See for Miles'], [1969, 'Pinball Wizard'],
      [1969, 'See Me, Feel Me'], [1971, 'Baba O\'Riley'], [1971, 'Behind Blue Eyes'], [1971, 'Won\'t Get Fooled Again'], [1973, 'Love, Reign o\'er Me'],
      [1978, 'Who Are You'], [1981, 'You Better You Bet'], [1982, 'Eminence Front'],
    ],
  },
  {
    artist: 'AC/DC',
    songs: [
      [1975, 'T.N.T.'], [1975, 'High Voltage'], [1976, 'Dirty Deeds Done Dirt Cheap'], [1977, 'Let There Be Rock'], [1979, 'Highway to Hell'],
      [1980, 'Back in Black'], [1980, 'You Shook Me All Night Long'], [1980, 'Hells Bells'], [1981, 'For Those About to Rock'], [1990, 'Thunderstruck'],
      [1990, 'Moneytalks'], [1993, 'Big Gun'], [2008, 'Rock N Roll Train'],
    ],
  },
  {
    artist: 'Justin Bieber',
    songs: [
      [2009, 'One Time'], [2010, 'Baby'], [2010, 'Somebody to Love'], [2011, 'Mistletoe'], [2012, 'Boyfriend'],
      [2012, 'As Long as You Love Me'], [2015, 'Where Are U Now'], [2015, 'What Do You Mean?'], [2015, 'Sorry'], [2015, 'Love Yourself'],
      [2017, 'Despacito'], [2020, 'Intentions'], [2021, 'Peaches'], [2021, 'Ghost'], [2021, 'Stay'],
    ],
  },
  {
    artist: 'Dua Lipa',
    songs: [
      [2015, 'Be the One'], [2017, 'New Rules'], [2017, 'IDGAF'], [2018, 'One Kiss'], [2018, 'Electricity'],
      [2019, 'Don\'t Start Now'], [2020, 'Physical'], [2020, 'Break My Heart'], [2020, 'Levitating'], [2021, 'Cold Heart'],
      [2023, 'Dance the Night'], [2023, 'Houdini'], [2024, 'Training Season'],
    ],
  },
  {
    artist: 'Pearl Jam',
    songs: [
      [1991, 'Alive'], [1991, 'Even Flow'], [1991, 'Jeremy'], [1991, 'Black'], [1993, 'Daughter'],
      [1993, 'Elderly Woman Behind the Counter in a Small Town'], [1993, 'Animal'], [1994, 'Better Man'], [1994, 'Corduroy'], [1998, 'Given to Fly'],
      [1998, 'Wishlist'], [2006, 'World Wide Suicide'], [2009, 'The Fixer'], [2024, 'Dark Matter'],
    ],
  },
  {
    artist: 'Red Hot Chili Peppers',
    songs: [
      [1989, 'Higher Ground'], [1991, 'Give It Away'], [1991, 'Under the Bridge'], [1995, 'My Friends'], [1999, 'Scar Tissue'],
      [1999, 'Around the World'], [1999, 'Californication'], [2002, 'By the Way'], [2002, 'Can\'t Stop'], [2006, 'Dani California'],
      [2006, 'Snow'], [2011, 'The Adventures of Rain Dance Maggie'], [2016, 'Dark Necessities'], [2022, 'Black Summer'],
    ],
  },
  {
    artist: 'Shakira',
    songs: [
      [1995, 'Estoy Aqui'], [1998, 'Ciega, Sordomuda'], [2001, 'Whenever, Wherever'], [2001, 'Underneath Your Clothes'], [2005, 'La Tortura'],
      [2005, 'Hips Don\'t Lie'], [2009, 'She Wolf'], [2010, 'Waka Waka'], [2014, 'Can\'t Remember to Forget You'], [2016, 'Chantaje'],
      [2022, 'Te Felicito'], [2023, 'Shakira: Bzrp Music Sessions, Vol. 53'], [2023, 'TQG'],
    ],
  },
  {
    artist: 'SZA',
    songs: [
      [2014, 'Childs Play'], [2017, 'Drew Barrymore'], [2017, 'Love Galore'], [2017, 'The Weekend'], [2017, 'Broken Clocks'],
      [2018, 'All the Stars'], [2020, 'Good Days'], [2021, 'I Hate U'], [2022, 'Shirt'], [2022, 'Kill Bill'],
      [2022, 'Nobody Gets Me'], [2023, 'Snooze'], [2024, 'Saturn'],
    ],
  },
  {
    artist: 'Justin Timberlake',
    songs: [
      [2002, 'Like I Love You'], [2002, 'Cry Me a River'], [2003, 'Rock Your Body'], [2006, 'SexyBack'], [2006, 'My Love'],
      [2006, 'What Goes Around... Comes Around'], [2013, 'Suit & Tie'], [2013, 'Mirrors'], [2013, 'Not a Bad Thing'], [2016, 'Can\'t Stop the Feeling!'],
      [2018, 'Say Something'], [2024, 'Selfish'],
    ],
  },
];

const groupArtistNames = new Set([
  'ABBA',
  'AC/DC',
  'Aerosmith',
  'Bee Gees',
  'Bon Jovi',
  'Coldplay',
  'Fleetwood Mac',
  'Guns N\' Roses',
  'Led Zeppelin',
  'Metallica',
  'Nirvana',
  'Pearl Jam',
  'Pink Floyd',
  'Queen',
  'Radiohead',
  'Red Hot Chili Peppers',
  'The Beach Boys',
  'The Beatles',
  'The Doors',
  'The Rolling Stones',
  'The Who',
  'U2',
  'Jay-Z',
  'SZA',
]);

const expandedActorFilmographies = sortByDisplayName(
  mergeActorFilmographies(
    actorFilmographies,
    actorMovieSupplements,
    actorFilmographyAdditions,
    curatedActorFilmographyAuditAdditions,
    generatedActorFilmographyAuditAdditions,
  ),
  () => true,
);
const expandedArtistHitSongs = sortByDisplayName(
  mergeArtistHitSongs(artistHitSongs, artistSongSupplements, artistHitSongAdditions),
  (name) => !groupArtistNames.has(name),
);

const movieQuotes = [
  ['May the Force be with you.', 'Star Wars', 'A New Hope'],
  ['Here is looking at you, kid.', 'Casablanca', 'Here\'s looking at you kid'],
  ['I am the king of the world!', 'Titanic', 'King of the world'],
  ['You cannot handle the truth!', 'A Few Good Men', 'Few Good Men'],
  ['There is no place like home.', 'The Wizard of Oz', 'Wizard of Oz'],
  ['Why so serious?', 'The Dark Knight', 'Dark Knight'],
  ['I will be back.', 'The Terminator', 'Terminator'],
  ['Houston, we have a problem.', 'Apollo 13', 'Apollo Thirteen'],
  ['I see dead people.', 'The Sixth Sense', 'Sixth Sense'],
  ['You talking to me?', 'Taxi Driver', 'Taxi Driver'],
  ['To infinity and beyond!', 'Toy Story', 'Toy Story'],
  ['Life is like a box of chocolates.', 'Forrest Gump', 'Forrest Gump'],
  ['My precious.', 'The Lord of the Rings', 'Lord of the Rings'],
  ['You shall not pass!', 'The Lord of the Rings', 'Fellowship of the Ring'],
  ['I feel the need, the need for speed.', 'Top Gun', 'Top Gun'],
  ['Nobody puts Baby in a corner.', 'Dirty Dancing', 'Dirty Dancing'],
  ['Keep your friends close, but your enemies closer.', 'The Godfather Part II', 'Godfather 2'],
  ['I am going to make him an offer he cannot refuse.', 'The Godfather', 'Godfather'],
  ['Just keep swimming.', 'Finding Nemo', 'Finding Nemo'],
  ['Hasta la vista, baby.', 'Terminator 2: Judgment Day', 'Terminator 2'],
  ['Show me the money!', 'Jerry Maguire', 'Jerry Maguire'],
  ['You had me at hello.', 'Jerry Maguire', 'Jerry Maguire'],
  ['Elementary, my dear Watson.', 'The Adventures of Sherlock Holmes', 'Sherlock Holmes'],
  ['Wax on, wax off.', 'The Karate Kid', 'Karate Kid'],
  ['They may take our lives, but they will never take our freedom!', 'Braveheart', 'Braveheart'],
  ['Say hello to my little friend!', 'Scarface', 'Scarface'],
  ['Roads? Where we are going, we do not need roads.', 'Back to the Future', 'Back to the Future'],
  ['I volunteer as tribute!', 'The Hunger Games', 'Hunger Games'],
  ['As if!', 'Clueless', 'Clueless'],
  ['Wakanda forever.', 'Black Panther', 'Black Panther'],
];

const actorImages: GameItem[] = [
  imageItem('tom-hanks', 'Actor image', 'Tom Hanks', ['Hanks'], 'https://commons.wikimedia.org/wiki/Special:FilePath/Tom_Hanks_TIFF_2019.jpg?width=360'),
  imageItem('meryl-streep', 'Actor image', 'Meryl Streep', ['Streep'], 'https://commons.wikimedia.org/wiki/Special:FilePath/Meryl_Streep_December_2018.jpg?width=360'),
  imageItem('denzel', 'Actor image', 'Denzel Washington', ['Denzel'], 'https://commons.wikimedia.org/wiki/Special:FilePath/Denzel_Washington_2018.jpg?width=360'),
  imageItem('viola', 'Actor image', 'Viola Davis', ['Davis'], 'https://commons.wikimedia.org/wiki/Special:FilePath/Viola_Davis_in_2016.jpg?width=360'),
  imageItem('keanu', 'Actor image', 'Keanu Reeves', ['Reeves'], 'https://commons.wikimedia.org/wiki/Special:FilePath/Reuni%C3%A3o_com_o_ator_norte-americano_Keanu_Reeves_%2846806576944%29_%28cropped%29.jpg?width=360'),
  imageItem('zendaya', 'Actor image', 'Zendaya', ['Zendaya Coleman'], 'https://commons.wikimedia.org/wiki/Special:FilePath/Zendaya_-_2019_by_Glenn_Francis.jpg?width=360'),
  imageItem('tom-cruise', 'Actor image', 'Tom Cruise', ['Cruise'], 'https://commons.wikimedia.org/wiki/Special:FilePath/Tom_Cruise_by_Gage_Skidmore_2.jpg?width=360'),
  imageItem('julia-roberts', 'Actor image', 'Julia Roberts', ['Roberts'], 'https://commons.wikimedia.org/wiki/Special:FilePath/Julia_Roberts_2011_Shankbone_3.JPG?width=360'),
  imageItem('leonardo-dicaprio', 'Actor image', 'Leonardo DiCaprio', ['DiCaprio'], 'https://commons.wikimedia.org/wiki/Special:FilePath/Leonardo_DiCaprio_2014.jpg?width=360'),
  imageItem('scarlett-johansson', 'Actor image', 'Scarlett Johansson', ['Johansson'], 'https://commons.wikimedia.org/wiki/Special:FilePath/Scarlett_Johansson_by_Gage_Skidmore_2_%28cropped%29.jpg?width=360'),
  imageItem('morgan-freeman', 'Actor image', 'Morgan Freeman', ['Freeman'], 'https://commons.wikimedia.org/wiki/Special:FilePath/Morgan_Freeman_Deauville_2018.jpg?width=360'),
  imageItem('angelina-jolie', 'Actor image', 'Angelina Jolie', ['Jolie'], 'https://commons.wikimedia.org/wiki/Special:FilePath/Angelina_Jolie_2_June_2014_%28cropped%29.jpg?width=360'),
  imageItem('brad-pitt', 'Actor image', 'Brad Pitt', ['Pitt'], 'https://commons.wikimedia.org/wiki/Special:FilePath/Brad_Pitt_Fury_2014.jpg?width=360'),
  imageItem('natalie-portman', 'Actor image', 'Natalie Portman', ['Portman'], 'https://commons.wikimedia.org/wiki/Special:FilePath/Natalie_Portman_Cannes_2015_5.jpg?width=360'),
  imageItem('robert-de-niro', 'Actor image', 'Robert De Niro', ['De Niro'], 'https://commons.wikimedia.org/wiki/Special:FilePath/Robert_De_Niro_Cannes_2016.jpg?width=360'),
  imageItem('al-pacino', 'Actor image', 'Al Pacino', ['Pacino'], 'https://commons.wikimedia.org/wiki/Special:FilePath/Al_Pacino.jpg?width=360'),
  imageItem('cate-blanchett', 'Actor image', 'Cate Blanchett', ['Blanchett'], 'https://commons.wikimedia.org/wiki/Special:FilePath/Cate_Blanchett_Cannes_2018.jpg?width=360'),
  imageItem('will-smith', 'Actor image', 'Will Smith', ['Smith'], 'https://commons.wikimedia.org/wiki/Special:FilePath/Will_Smith_by_Gage_Skidmore.jpg?width=360'),
  imageItem('anne-hathaway', 'Actor image', 'Anne Hathaway', ['Hathaway'], 'https://commons.wikimedia.org/wiki/Special:FilePath/Anne_Hathaway_2014.jpg?width=360'),
  imageItem('ryan-gosling', 'Actor image', 'Ryan Gosling', ['Gosling'], 'https://commons.wikimedia.org/wiki/Special:FilePath/Ryan_Gosling_in_2018.jpg?width=360'),
  imageItem('emma-stone', 'Actor image', 'Emma Stone', ['Stone'], 'https://commons.wikimedia.org/wiki/Special:FilePath/Emma_Stone_at_Maniac_UK_premiere_%28cropped%29.jpg?width=360'),
  imageItem('margot-robbie', 'Actor image', 'Margot Robbie', ['Robbie'], 'https://commons.wikimedia.org/wiki/Special:FilePath/Margot_Robbie_at_Somerset_House_in_2013_%28cropped%29.jpg?width=360'),
  imageItem('idris-elba', 'Actor image', 'Idris Elba', ['Elba'], 'https://commons.wikimedia.org/wiki/Special:FilePath/Idris_Elba-4580.jpg?width=360'),
  imageItem('mahershala-ali', 'Actor image', 'Mahershala Ali', ['Ali'], 'https://commons.wikimedia.org/wiki/Special:FilePath/Mahershala_Ali_by_Gage_Skidmore.jpg?width=360'),
  imageItem('jennifer-lawrence', 'Actor image', 'Jennifer Lawrence', ['Lawrence'], 'https://commons.wikimedia.org/wiki/Special:FilePath/Jennifer_Lawrence_SDCC_2015_X-Men.jpg?width=360'),
  imageItem('kate-winslet', 'Actor image', 'Kate Winslet', ['Winslet'], 'https://commons.wikimedia.org/wiki/Special:FilePath/Kate_Winslet_at_the_2017_Toronto_International_Film_Festival.jpg?width=360'),
  imageItem('harrison-ford', 'Actor image', 'Harrison Ford', ['Ford'], 'https://commons.wikimedia.org/wiki/Special:FilePath/Harrison_Ford_by_Gage_Skidmore_3.jpg?width=360'),
  imageItem('sigourney-weaver', 'Actor image', 'Sigourney Weaver', ['Weaver'], 'https://commons.wikimedia.org/wiki/Special:FilePath/Sigourney_Weaver_by_Gage_Skidmore_4.jpg?width=360'),
  imageItem('samuel-l-jackson', 'Actor image', 'Samuel L. Jackson', ['Samuel Jackson', 'Jackson'], 'https://commons.wikimedia.org/wiki/Special:FilePath/Samuel_L._Jackson_by_Gage_Skidmore.jpg?width=360'),
  imageItem('nicole-kidman', 'Actor image', 'Nicole Kidman', ['Kidman'], 'https://commons.wikimedia.org/wiki/Special:FilePath/Nicole_Kidman_Cannes_2017.jpg?width=360'),
];

const books = [
  ['Nineteen Eighty-Four', 'George Orwell'],
  ['Pride and Prejudice', 'Jane Austen'],
  ['Beloved', 'Toni Morrison'],
  ['The Great Gatsby', 'F. Scott Fitzgerald'],
  ['One Hundred Years of Solitude', 'Gabriel Garcia Marquez'],
  ['The Hobbit', 'J.R.R. Tolkien'],
  ['To Kill a Mockingbird', 'Harper Lee'],
  ['Moby-Dick', 'Herman Melville'],
  ['War and Peace', 'Leo Tolstoy'],
  ['Crime and Punishment', 'Fyodor Dostoevsky'],
  ['Jane Eyre', 'Charlotte Bronte'],
  ['Wuthering Heights', 'Emily Bronte'],
  ['The Catcher in the Rye', 'J.D. Salinger'],
  ['Dune', 'Frank Herbert'],
  ['Harry Potter and the Sorcerer\'s Stone', 'J.K. Rowling'],
  ['The Handmaid\'s Tale', 'Margaret Atwood'],
  ['The Odyssey', 'Homer'],
  ['The Aeneid', 'Virgil'],
  ['Don Quixote', 'Miguel de Cervantes'],
  ['Frankenstein', 'Mary Shelley'],
  ['Dracula', 'Bram Stoker'],
  ['The Trial', 'Franz Kafka'],
  ['The Divine Comedy', 'Dante Alighieri'],
  ['Things Fall Apart', 'Chinua Achebe'],
  ['The Color Purple', 'Alice Walker'],
  ['The Grapes of Wrath', 'John Steinbeck'],
  ['Brave New World', 'Aldous Huxley'],
  ['The Stranger', 'Albert Camus'],
  ['Invisible Man', 'Ralph Ellison'],
  ['Mrs. Dalloway', 'Virginia Woolf'],
];

const art = [
  ['Mona Lisa', 'Leonardo da Vinci'],
  ['The Starry Night', 'Vincent van Gogh'],
  ['Guernica', 'Pablo Picasso'],
  ['The Persistence of Memory', 'Salvador Dali'],
  ['The Great Wave off Kanagawa', 'Hokusai'],
  ['The Birth of Venus', 'Sandro Botticelli'],
  ['The Fighting Temeraire', 'J.M.W. Turner'],
  ['Girl with a Pearl Earring', 'Johannes Vermeer'],
  ['The Night Watch', 'Rembrandt'],
  ['American Gothic', 'Grant Wood'],
  ['The Scream', 'Edvard Munch'],
  ['Las Meninas', 'Diego Velazquez'],
  ['Liberty Leading the People', 'Eugene Delacroix'],
  ['The Kiss', 'Gustav Klimt'],
  ['The Creation of Adam', 'Michelangelo'],
  ['The Swing', 'Jean-Honore Fragonard'],
  ['Impression, Sunrise', 'Claude Monet'],
  ['A Sunday Afternoon on the Island of La Grande Jatte', 'Georges Seurat'],
  ['Nighthawks', 'Edward Hopper'],
  ['Campbell\'s Soup Cans', 'Andy Warhol'],
  ['The School of Athens', 'Raphael'],
  ['The Garden of Earthly Delights', 'Hieronymus Bosch'],
  ['Arnolfini Portrait', 'Jan van Eyck'],
  ['The Raft of the Medusa', 'Theodore Gericault'],
  ['Olympia', 'Edouard Manet'],
  ['The Sleeping Gypsy', 'Henri Rousseau'],
  ['Composition VIII', 'Wassily Kandinsky'],
  ['No. 5, 1948', 'Jackson Pollock'],
  ['The Son of Man', 'Rene Magritte'],
  ['The Two Fridas', 'Frida Kahlo'],
];

function item(id: string, prompt: string, answer: string, aliases: string[] = [], detail?: string, lat?: number, lon?: number): GameItem {
  return { id, prompt, answer, aliases, detail, map: lat !== undefined && lon !== undefined ? { lat, lon, label: answer } : undefined };
}

function imageItem(id: string, prompt: string, answer: string, aliases: string[], imageUrl: string): GameItem {
  return { id, prompt, answer, aliases, imageUrl };
}

function dinosaurListItems() {
  return dinosaurTypes.map(([name, detail, aliases]) => ({
    id: `dinosaur-${slug(name)}`,
    prompt: detail,
    answer: name,
    aliases,
    detail,
  }));
}

function dinosaurImageItems() {
  return dinosaurTypes
    .filter(([name]) => dinosaurImageUrls[name])
    .map(([name, detail, aliases]) => imageItem(`dinosaur-image-${slug(name)}`, detail, name, aliases ?? [], dinosaurImageUrls[name]));
}

function slug(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function makeGame(config: Omit<GameDefinition, 'secondsPerItem'> & { secondsPerItem?: number }): GameDefinition {
  return {
    secondsPerItem: config.mode === 'list' ? 8 : 12,
    ...config,
  };
}

function capitalItems(region: Region, direction: 'capital' | 'country') {
  return geographyCountries
    .filter((country) => country.capitals.length > 0)
    .filter((country) => region === 'World' || country.continents.includes(region))
    .map((country) => {
      const answer = direction === 'capital' ? country.capitals.join(', ') : country.name;
      const prompt = direction === 'capital' ? country.name : country.capitals.join(', ');
      const detail = direction === 'capital' ? country.continents.join(' / ') : country.name;
      return {
        id: `${slug(region)}-${slug(country.cca3)}-${direction}`,
        prompt,
        answer,
        aliases: direction === 'capital' ? capitalAliasesFor(country.cca3, country.capitals) : [...country.countryAliases],
        detail,
        map: {
          lat: direction === 'capital' ? country.capitalLatLng?.lat : country.countryLatLng?.lat,
          lon: direction === 'capital' ? country.capitalLatLng?.lon : country.countryLatLng?.lon,
          numericCode: country.numericCode,
          featureName: country.featureName,
          countryCode: country.cca3,
          point: direction === 'capital',
          regions: [...country.continents],
          label: answer,
          labelDx: country.labelOffset.dx,
          labelDy: country.labelOffset.dy,
          labelPriority: country.area,
          small: country.area < 30000,
        },
      };
    });
}

function countryItems(region: Region) {
  return geographyCountries
    .filter((country) => region === 'World' || country.continents.includes(region))
    .map((country) => ({
      id: `${slug(region)}-${slug(country.cca3)}-country`,
      prompt: country.continents.join(' / '),
      answer: country.name,
      aliases: [...country.countryAliases],
      detail: country.capitals.join(', '),
      map: {
        lat: country.countryLatLng?.lat,
        lon: country.countryLatLng?.lon,
        numericCode: country.numericCode,
        featureName: country.featureName,
        countryCode: country.cca3,
        point: false,
        regions: [...country.continents],
        label: country.name,
        labelDx: country.labelOffset.dx,
        labelDy: country.labelOffset.dy,
        labelPriority: country.area,
        small: country.area < 30000,
      },
    }));
}

function flagItems(region: Region) {
  return geographyCountries
    .filter((country) => region === 'World' || country.continents.includes(region))
    .map((country) => ({
      id: `${slug(region)}-${slug(country.cca3)}-flag`,
      prompt: 'Identify this flag',
      answer: country.name,
      aliases: [...country.countryAliases],
      detail: country.continents.join(' / '),
      imageUrl: `https://flagcdn.com/w640/${country.cca2.toLowerCase()}.png`,
    }));
}

function usStateItems() {
  return usStates.map(({ id, state, abbr, fips }) => ({
    id,
    prompt: abbr,
    answer: state,
    map: {
      numericCode: fips,
      scope: 'us' as const,
      point: false,
      label: state,
      small: ['CT', 'DE', 'MD', 'MA', 'NJ', 'RI', 'VT', 'NH'].includes(abbr),
    },
  }));
}

function usStateCapitalItems(direction: 'capital' | 'state') {
  return usStates.map(({ id, state, abbr, capital, fips, capitalLat, capitalLon }) => ({
    id: `${id}-${direction}`,
    prompt: direction === 'capital' ? state : capital,
    answer: direction === 'capital' ? capital : state,
    aliases: direction === 'state' ? [abbr] : capital === 'Saint Paul' ? ['St Paul', 'St. Paul'] : undefined,
    detail: direction === 'capital' ? abbr : capital,
    map: {
      lat: capitalLat,
      lon: capitalLon,
      numericCode: fips,
      scope: 'us' as const,
      point: true,
      label: direction === 'capital' ? capital : state,
      small: ['CT', 'DE', 'MD', 'MA', 'NJ', 'RI', 'VT', 'NH'].includes(abbr),
    },
  }));
}

function capitalAliasesFor(countryCode: string, capitals: readonly string[]) {
  const aliases = [...capitals];
  if (countryCode === 'USA') {
    aliases.push('Washington DC', 'DC');
  }
  if (countryCode === 'BOL') {
    aliases.push('La Paz');
  }
  if (countryCode === 'MNG') {
    aliases.push('Ulaanbaatar');
  }
  if (countryCode === 'KIR') {
    aliases.push('Tarawa');
  }
  if (countryCode === 'SWZ') {
    aliases.push('Mbabane');
  }
  if (countryCode === 'UKR') {
    aliases.push('Kiev');
  }
  return aliases;
}

function planetDiagramItems() {
  return planets.map(([planet], index) => ({
    id: `planet-diagram-${index}`,
    prompt: 'Highlighted planet',
    answer: planet,
    science: planetDiagram[planet as keyof typeof planetDiagram],
  }));
}

function periodicTableItems() {
  return elements.map(([symbol, element], index) => {
    const position = periodicPositions.get(symbol);
    return {
      id: `periodic-${symbol.toLowerCase()}`,
      prompt: symbol,
      answer: element,
      aliases: [symbol],
      detail: symbol,
      science: {
        symbol,
        atomicNumber: index + 1,
        group: position?.group,
        period: position?.period,
        category: elementCategory(symbol),
      },
    };
  });
}

function anatomyItems(rows: AnatomyRow[], diagram: 'muscles' | 'skeleton', prompt: string) {
  return rows.map(({ name, region, x, y, radius, aliases }) => ({
    id: `${diagram}-${slug(name)}`,
    prompt: region || prompt,
    answer: name,
    aliases: [...new Set([...(aliases ?? []), ...(anatomyCommonAliases[name] ?? [])])],
    science: {
      x,
      y,
      radius: radius ?? 10,
      category: diagram === 'muscles' ? 'muscle' : 'bone',
      diagram,
    },
  }));
}

function gamePairFromTuples(
  idBase: string,
  category: CategoryId,
  subcategory: string,
  collection: string,
  titleA: string,
  titleB: string,
  promptLabelA: string,
  answerLabelA: string,
  promptLabelB: string,
  answerLabelB: string,
  tuples: string[][],
): GameDefinition {
  const itemsA = tuples.map(([prompt, answer, answerAlias], index) => ({
    id: `${idBase}-a-${index}`,
    prompt,
    answer,
    aliases: answerAlias ? [answerAlias] : undefined,
  }));
  const itemsB = tuples.map(([prompt, answer, , promptAlias], index) => ({
    id: `${idBase}-b-${index}`,
    prompt: answer,
    answer: prompt,
    aliases: promptAlias ? [promptAlias] : undefined,
  }));
  return makeGame({
    id: `${idBase}-prompt`,
    title: titleA,
    category,
    subcategory,
    collection,
    mode: 'prompt',
    visual: 'none',
    description: `${answerLabelA} from ${promptLabelA.toLowerCase()}.`,
    promptLabel: promptLabelA,
    answerLabel: answerLabelA,
    inputPlaceholder: answerLabelA,
    items: itemsA,
    reverse: {
      title: titleB,
      description: `${answerLabelB} from ${promptLabelB.toLowerCase()}.`,
      promptLabel: promptLabelB,
      answerLabel: answerLabelB,
      inputPlaceholder: answerLabelB,
      items: itemsB,
    },
  });
}

function listGame(
  id: string,
  title: string,
  category: CategoryId,
  subcategory: string,
  collection: string,
  visual: VisualMode,
  promptLabel: string,
  answerLabel: string,
  items: GameItem[],
): GameDefinition {
  return makeGame({
    id,
    title,
    category,
    subcategory,
    collection,
    mode: 'list',
    visual,
    description: `Fill every ${answerLabel.toLowerCase()} before the timer runs out.`,
    promptLabel,
    answerLabel,
    inputPlaceholder: answerLabel,
    items,
  });
}

function promptGame(
  id: string,
  title: string,
  category: CategoryId,
  subcategory: string,
  collection: string,
  visual: VisualMode,
  promptLabel: string,
  answerLabel: string,
  items: GameItem[],
  reverse?: GameDefinition['reverse'],
): GameDefinition {
  return makeGame({
    id,
    title,
    category,
    subcategory,
    collection,
    mode: 'prompt',
    visual,
    description: `One ${promptLabel.toLowerCase()} at a time.`,
    promptLabel,
    answerLabel,
    inputPlaceholder: answerLabel,
    items,
    reverse,
  });
}

function mergeActorFilmographies(
  base: Array<{ actor: string; movies: TimedPiece[] }>,
  ...groups: Array<Array<{ actor: string; movies: TimedPiece[] }>>
) {
  const byActor = new Map(base.map(({ actor, movies }) => [actor, [...movies]]));
  const order = base.map(({ actor }) => actor);
  for (const group of groups) {
    for (const { actor, movies } of group) {
      if (!byActor.has(actor)) {
        order.push(actor);
      }
      byActor.set(actor, [...(byActor.get(actor) ?? []), ...movies]);
    }
  }
  return order.map((actor) => ({ actor, movies: byActor.get(actor) ?? [] }));
}

function mergeArtistHitSongs(
  base: Array<{ artist: string; songs: TimedPiece[] }>,
  supplements: Array<{ artist: string; songs: TimedPiece[] }>,
  additions: Array<{ artist: string; songs: TimedPiece[] }>,
) {
  const byArtist = new Map(base.map(({ artist, songs }) => [artist, [...songs]]));
  for (const { artist, songs } of supplements) {
    byArtist.set(artist, [...(byArtist.get(artist) ?? []), ...songs]);
  }
  return [
    ...base.map(({ artist }) => ({ artist, songs: byArtist.get(artist) ?? [] })),
    ...additions.filter(({ artist }) => !byArtist.has(artist)),
  ];
}

function alphabeticalNameKey(name: string, sortByLastName: boolean) {
  const articleStripped = name.replace(/^the\s+/i, '');
  const normalized = articleStripped.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  if (!sortByLastName) {
    return normalized;
  }

  const parts = normalized.split(/\s+/).filter(Boolean);
  if (parts.length <= 1) {
    return normalized;
  }

  const particles = new Set(['da', 'de', 'del', 'der', 'di', 'du', 'la', 'le', 'van', 'von']);
  const lastStart = parts.length >= 3 && particles.has(parts[parts.length - 2]) ? parts.length - 2 : parts.length - 1;
  return `${parts.slice(lastStart).join(' ')} ${parts.slice(0, lastStart).join(' ')}`;
}

function sortByDisplayName<T extends { actor?: string; artist?: string }>(entries: T[], sortByLastName: (name: string) => boolean) {
  return [...entries].sort((first, second) => {
    const firstName = first.actor ?? first.artist ?? '';
    const secondName = second.actor ?? second.artist ?? '';
    return alphabeticalNameKey(firstName, sortByLastName(firstName)).localeCompare(alphabeticalNameKey(secondName, sortByLastName(secondName)));
  });
}

function movieDuplicateKey(title: string) {
  const normalizedWords = title
    .replace(/&/g, ' and ')
    .replace(/['’]/g, '')
    .toLowerCase()
    .replace(/\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen)\b/g, (word) => {
      const numbers: Record<string, string> = {
        one: '1',
        two: '2',
        three: '3',
        four: '4',
        five: '5',
        six: '6',
        seven: '7',
        eight: '8',
        nine: '9',
        ten: '10',
        eleven: '11',
        twelve: '12',
        thirteen: '13',
      };
      return numbers[word] ?? word;
    })
    .replace(/\bii\b/g, '2')
    .replace(/\biii\b/g, '3')
    .replace(/\biv\b/g, '4')
    .replace(/\s+/g, ' ')
    .trim();
  return slug(normalizedWords);
}

function numberedTitleAliases(title: string) {
  const pairs = [
    ['One', '1'],
    ['Two', '2'],
    ['Three', '3'],
    ['Four', '4'],
    ['Five', '5'],
    ['Six', '6'],
    ['Seven', '7'],
    ['Eight', '8'],
    ['Nine', '9'],
    ['Ten', '10'],
    ['Eleven', '11'],
    ['Twelve', '12'],
    ['Thirteen', '13'],
  ];
  const aliases = new Set<string>();
  for (const [word, number] of pairs) {
    const wordPattern = new RegExp(`\\b${word}\\b`, 'i');
    const numberPattern = new RegExp(`\\b${number}\\b`);
    if (wordPattern.test(title)) {
      aliases.add(title.replace(wordPattern, number));
    }
    if (numberPattern.test(title)) {
      aliases.add(title.replace(numberPattern, word));
    }
  }
  return [...aliases].filter((alias) => movieDuplicateKey(alias) === movieDuplicateKey(title) && alias !== title);
}

function answerListVariant(prefix: string, name: string, pieces: TimedPiece[], options: { numberAliases?: boolean } = {}) {
  const uniquePieces = [...pieces]
    .sort(([firstYear, firstTitle], [secondYear, secondTitle]) => firstYear - secondYear || firstTitle.localeCompare(secondTitle))
    .reduce<Array<[number, string, string[]]>>((kept, [year, answer]) => {
      const answerKey = movieDuplicateKey(answer);
      const existing = kept.find(([candidateYear, candidate]) => {
        const candidateKey = movieDuplicateKey(candidate);
        return candidateKey === answerKey;
      });
      if (existing) {
        if (!existing[2].some((alias) => movieDuplicateKey(alias) === movieDuplicateKey(answer))) {
          existing[2].push(answer);
        }
        return kept;
      }
      kept.push([year, answer, []]);
      return kept;
    }, []);
  return {
    id: slug(name),
    name,
    items: uniquePieces.map(([year, answer, aliases], index) => {
      const answerAliases = [...new Set([...(options.numberAliases ? numberedTitleAliases(answer) : []), ...aliases])];
      return {
        id: `${prefix}-${slug(name)}-${year}-${index}`,
        prompt: String(year),
        answer,
        aliases: answerAliases.length ? answerAliases : undefined,
      };
    }),
  };
}

function listVariantFromRows(prefix: string, id: string, name: string, rows: Array<{ prompt: string; answer: string; detail?: string; aliases?: string[] }>) {
  return {
    id,
    name,
    items: rows.map((row, index) => ({
      id: `${prefix}-${id}-${index}`,
      prompt: row.prompt,
      answer: row.answer,
      detail: row.detail,
      aliases: row.aliases,
    })),
  };
}

function leaderAliases(name: string) {
  const suffixes = new Set(['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x', 'xi', 'xii', 'xiii', 'xiv', 'xv', 'jr', 'sr']);
  const particles = new Set(['al', 'ben', 'da', 'de', 'del', 'der', 'di', 'du', 'el', 'la', 'le', 'van', 'von']);
  const rawParts = name
    .replace(/[.,]/g, '')
    .split(/\s+/)
    .filter(Boolean);
  const parts = rawParts.filter((part) => !/^[A-Z]$/i.test(part) && !suffixes.has(part.toLowerCase()));
  const last = parts.at(-1);
  if (!last) {
    return undefined;
  }

  const removedSuffix = rawParts.length !== parts.length;
  if (parts.length < 2 && !removedSuffix) {
    return undefined;
  }

  const aliases = new Set([last]);
  const previous = parts.at(-2);
  if (previous && particles.has(previous.toLowerCase())) {
    aliases.add(`${previous} ${last}`);
  }
  return [...aliases];
}

const authorBookVariants = generatedAuthorBookLists.map(({ name, books }) =>
  listVariantFromRows(
    'author-books',
    slug(name),
    name,
    [...books]
      .sort(([firstYear, firstTitle], [secondYear, secondTitle]) => firstYear - secondYear || firstTitle.localeCompare(secondTitle))
      .map(([year, title]) => ({ prompt: String(year), answer: title })),
  ),
);

const countryCityVariants = generatedCountryCityLists.map(({ country, cities }) =>
  listVariantFromRows(
    'country-cities',
    slug(country),
    country,
    cities.map(([population, city]) => ({
      prompt: population > 0 ? population.toLocaleString('en-US') : 'Capital',
      answer: city,
    })),
  ),
);

const countryLeaderVariants = generatedCountryLeaderLists.map(({ id, name, leaders }) =>
  listVariantFromRows(
    'country-leaders',
    id,
    name,
    leaders.map(([year, leader, term]) => ({
      prompt: term ?? String(year),
      answer: leader,
      aliases: leaderAliases(leader),
    })),
  ),
);

function variantItemsOrFallback(variants: Array<{ name: string; items: GameItem[] }>, preferredName: string) {
  return variants.find((variant) => variant.name === preferredName)?.items ?? variants[0]?.items ?? [];
}

const regionGames = (['World', 'Africa', 'Asia', 'Europe', 'North America', 'South America', 'Oceania'] as Region[]).flatMap((region) => {
  const capitals = capitalItems(region, 'capital');
  const countries = capitalItems(region, 'country');
  const countryList = countryItems(region);
  const flags = flagItems(region);
  const subcategory = region;
  return [
    listGame(`countries-${slug(region)}-atlas`, `${region} Country Map`, 'geography', subcategory, 'Countries', 'map', 'Region', 'Country', countryList),
    promptGame(
      `countries-${slug(region)}-prompt`,
      `${region} Country Pinpoint`,
      'geography',
      subcategory,
      'Countries',
      'map',
      'Map point',
      'Country',
      countryList.map((country) => ({ ...country, prompt: 'Highlighted map point' })),
    ),
    listGame(`capitals-${slug(region)}-grid`, `${region} Capital List`, 'geography', subcategory, 'Capital Cities', 'none', 'Country', 'Capital', capitals),
    promptGame(
      `capitals-${slug(region)}-sprint`,
      `${region} Capital Sprint`,
      'geography',
      subcategory,
      'Capital Cities',
      'none',
      'Country',
      'Capital',
      capitals,
      {
        title: `${region} Reverse Capitals`,
        description: 'Country from capital.',
        promptLabel: 'Capital',
        answerLabel: 'Country',
        inputPlaceholder: 'Country',
        items: countries,
      },
    ),
    listGame(`capitals-${slug(region)}-atlas`, `${region} Capital Map`, 'geography', subcategory, 'Capital Cities', 'map', 'Country', 'Capital', capitals),
    promptGame(`capitals-${slug(region)}-pinpoint`, `${region} Pinpoint Capitals`, 'geography', subcategory, 'Capital Cities', 'map', 'Country', 'Capital', capitals),
    promptGame(`flags-${slug(region)}-sprint`, `${region} Flag Sprint`, 'geography', subcategory, 'Flags', 'image', 'Flag', 'Country', flags),
  ];
});

const geographyGames: GameDefinition[] = [
  ...regionGames,
  {
    ...listGame(
      'country-cities',
      'Country City Lists',
      'geography',
      'World',
      'Cities',
      'none',
      'Population',
      'City',
      variantItemsOrFallback(countryCityVariants, 'United States'),
    ),
    description: 'Choose a country, then name its biggest cities from largest population downward.',
    variantLabel: 'Country',
    variants: countryCityVariants,
  },
  listGame(
    'us-states-grid',
    'US State Map',
    'geography',
    'North America',
    'US States',
    'map',
    'Map',
    'State',
    usStateItems(),
  ),
  promptGame(
    'us-states-pinpoint',
    'US State Pinpoint',
    'geography',
    'North America',
    'US States',
    'map',
    'Map point',
    'State',
    usStateItems().map((state) => ({ ...state, prompt: 'Highlighted state' })),
  ),
  promptGame(
    'us-state-abbreviations',
    'US State Abbreviations',
    'geography',
    'North America',
    'US States',
    'none',
    'Abbreviation',
    'State',
    usStates.map(({ id, state, abbr }) => ({ id: `${id}-abbr`, prompt: abbr, answer: state })),
  ),
  listGame(
    'us-state-capitals-map',
    'US State Capital Map',
    'geography',
    'North America',
    'US State Capitals',
    'map',
    'State',
    'Capital',
    usStateCapitalItems('capital'),
  ),
  promptGame(
    'us-state-capitals-pinpoint',
    'US State Capital Pinpoint',
    'geography',
    'North America',
    'US State Capitals',
    'map',
    'State',
    'Capital',
    usStateCapitalItems('capital'),
  ),
  promptGame(
    'us-state-capitals',
    'US State Capital Sprint',
    'geography',
    'North America',
    'US State Capitals',
    'none',
    'State',
    'Capital',
    usStates.map(({ id, state, capital }) => ({ id: `${id}-capital`, prompt: state, answer: capital })),
    {
      title: 'Reverse US State Capitals',
      description: 'State from capital.',
      promptLabel: 'Capital',
      answerLabel: 'State',
      inputPlaceholder: 'State',
      items: usStates.map(({ id, state, capital }) => ({ id: `${id}-capital-reverse`, prompt: capital, answer: state })),
    },
  ),
  promptGame('mountain-climb', 'Mountain Climb', 'geography', 'World', 'Mountains', 'map', 'Clue', 'Mountain', mountainItems),
  listGame('mountain-atlas', 'Mountain Range Map', 'geography', 'World', 'Mountains', 'map', 'Clue', 'Mountain', mountainItems),
  promptGame('river-run', 'River Run', 'geography', 'World', 'Rivers', 'map', 'Clue', 'River', riverItems),
  listGame('river-atlas', 'River Map', 'geography', 'World', 'Rivers', 'map', 'Clue', 'River', riverItems),
  promptGame('landmark-locator', 'Landmark Locator', 'geography', 'World', 'Notable Locations', 'map', 'Clue', 'Location', landmarkItems),
  listGame('landmark-atlas', 'Notable Places Map', 'geography', 'World', 'Notable Locations', 'map', 'Clue', 'Location', landmarkItems),
];

const historyGames: GameDefinition[] = [
  {
    ...listGame(
      'country-leaders',
      'Country Leader Timelines',
      'history',
      'World',
      'Country Leaders',
      'none',
      'Start Year',
      'Leader',
      variantItemsOrFallback(countryLeaderVariants, 'United States - Presidents'),
    ),
    description: 'Choose a country and leader title, then fill the timeline from oldest to newest.',
    variantLabel: 'Country / role',
    variants: countryLeaderVariants,
  },
  gamePairFromTuples(
    'ancient-empires',
    'history',
    'World',
    'Ancient History',
    'Ancient Empire Capitals',
    'Capital to Ancient Empire',
    'Empire',
    'Capital',
    'Capital',
    'Empire',
    [
      ['Roman Empire', 'Rome'], ['Byzantine Empire', 'Constantinople', 'Istanbul'], ['Achaemenid Empire', 'Persepolis'],
      ['Macedonian Empire', 'Pella'], ['Inca Empire', 'Cusco', 'Cuzco'], ['Aztec Empire', 'Tenochtitlan'],
      ['Assyrian Empire', 'Nineveh'], ['Babylonian Empire', 'Babylon'], ['Persian Sasanian Empire', 'Ctesiphon'],
      ['Han Dynasty', 'Chang\'an', 'Changan'], ['Tang Dynasty', 'Luoyang'], ['Ming Dynasty', 'Nanjing'],
      ['Qing Dynasty', 'Beijing'], ['Maurya Empire', 'Pataliputra'], ['Gupta Empire', 'Ujjain'],
      ['Mughal Empire', 'Agra'], ['Ottoman Empire', 'Istanbul', 'Constantinople'], ['Abbasid Caliphate', 'Baghdad'],
      ['Umayyad Caliphate', 'Damascus'], ['Fatimid Caliphate', 'Cairo'], ['Mali Empire', 'Niani'],
      ['Songhai Empire', 'Gao'], ['Aksumite Empire', 'Aksum'], ['Khmer Empire', 'Angkor'],
      ['Srivijaya Empire', 'Palembang'], ['Majapahit Empire', 'Trowulan'], ['Mongol Empire', 'Karakorum'],
      ['Hittite Empire', 'Hattusa'], ['Phoenician city-state of Carthage', 'Carthage'], ['Toltec Empire', 'Tula'],
    ],
  ),
  gamePairFromTuples(
    'history-years',
    'history',
    'World',
    'Dates',
    'Event Year Sprint',
    'Year to Event',
    'Event',
    'Year',
    'Year',
    'Event',
    [
      ['Fall of Constantinople', '1453'], ['American Declaration of Independence', '1776'], ['French Revolution begins', '1789'],
      ['World War I begins', '1914'], ['World War II ends', '1945'], ['Berlin Wall falls', '1989'],
      ['Magna Carta sealed', '1215'], ['Columbus reaches the Americas', '1492'], ['Protestant Reformation begins', '1517'],
      ['Spanish Armada defeated', '1588'], ['Jamestown founded', '1607'], ['English Civil War begins', '1642'],
      ['Glorious Revolution', '1688'], ['Boston Tea Party', '1773'], ['US Constitution signed', '1787'],
      ['Napoleon defeated at Waterloo', '1815'], ['Mexican War of Independence begins', '1810'], ['Communist Manifesto published', '1848'],
      ['American Civil War begins', '1861'], ['Emancipation Proclamation issued', '1863'], ['Meiji Restoration begins', '1868'],
      ['First modern Olympic Games', '1896'], ['Russian Revolution', '1917'], ['Stock market crash begins Great Depression', '1929'],
      ['D-Day landings', '1944'], ['Suez Crisis', '1956'], ['India gains independence', '1947'],
      ['People\'s Republic of China proclaimed', '1949'], ['Korean War begins', '1950'], ['Cuban Missile Crisis', '1962'],
      ['Moon landing', '1969'], ['Soviet Union dissolves', '1991'], ['September 11 attacks', '2001'],
      ['Arab Spring begins', '2010'],
    ],
  ),
];

const scienceGames: GameDefinition[] = [
  gamePairFromTuples(
    'scientists',
    'science',
    'People',
    'Scientists and Inventions',
    'Scientist from Discovery',
    'Discovery from Scientist',
    'Discovery',
    'Scientist',
    'Scientist',
    'Discovery',
    scientists.map(([scientist, discovery, alias]) => [discovery, scientist, alias]),
  ),
  gamePairFromTuples(
    'elements',
    'science',
    'Chemistry',
    'Element Symbols',
    'Element from Symbol',
    'Symbol from Element',
    'Symbol',
    'Element',
    'Element',
    'Symbol',
    elements,
  ),
  promptGame(
    'planet-order',
    'Planet Clue Sprint',
    'science',
    'Astronomy',
    'Planets',
    'none',
    'Clue',
    'Planet',
    planets.map(([planet, clue], index) => ({ id: `planet-${index}`, prompt: clue, answer: planet })),
  ),
  listGame(
    'planet-list',
    'Solar System Planet List',
    'science',
    'Astronomy',
    'Planets',
    'none',
    'Slot',
    'Planet',
    planets.map(([planet], index) => ({ id: `planet-list-${index}`, prompt: `#${index + 1}`, answer: planet })),
  ),
  promptGame(
    'planet-pinpoint',
    'Planet Pinpoint',
    'science',
    'Astronomy',
    'Planets',
    'solar',
    'Map point',
    'Planet',
    planetDiagramItems(),
  ),
  listGame(
    'elements-periodic-table',
    'Element Periodic Table',
    'science',
    'Chemistry',
    'Element Symbols',
    'periodic',
    'Table',
    'Element',
    periodicTableItems(),
  ),
  listGame(
    'major-muscles-body-map',
    'Major Muscle Body Map',
    'science',
    'Biology',
    'Human Body',
    'anatomy',
    'Body',
    'Muscle',
    anatomyItems(majorMuscles, 'muscles', 'Body location'),
  ),
  promptGame(
    'major-muscles-pinpoint',
    'Major Muscle Pinpoint',
    'science',
    'Biology',
    'Human Body',
    'anatomy',
    'Body point',
    'Muscle',
    anatomyItems(majorMuscles, 'muscles', 'Highlighted muscle'),
  ),
  listGame(
    'bones-skeleton-map',
    'Bone Skeleton Map',
    'science',
    'Biology',
    'Human Body',
    'anatomy',
    'Skeleton',
    'Bone',
    anatomyItems(majorBones, 'skeleton', 'Skeleton location'),
  ),
  promptGame(
    'bones-pinpoint',
    'Bone Pinpoint',
    'science',
    'Biology',
    'Human Body',
    'anatomy',
    'Skeleton point',
    'Bone',
    anatomyItems(majorBones, 'skeleton', 'Highlighted bone'),
  ),
  listGame(
    'dinosaur-types-list',
    'Dinosaur Types List',
    'science',
    'Paleontology',
    'Dinosaurs',
    'none',
    'Clue',
    'Dinosaur',
    dinosaurListItems(),
  ),
  {
    ...promptGame(
      'dinosaur-images',
      'Dinosaur Image Sprint',
      'science',
      'Paleontology',
      'Dinosaurs',
      'image',
      'Image',
      'Dinosaur',
      dinosaurImageItems(),
    ),
    description: 'Identify one dinosaur from its picture at a time.',
    clickReverse: true,
  },
];

const sportsGames: GameDefinition[] = [
  promptGame(
    'world-cup-winners',
    'World Cup Winner by Year',
    'sports',
    'Soccer',
    'World Cup Winners',
    'none',
    'Year',
    'Winner',
    worldCupWinners.map(([year, winner], index) => ({ id: `wc-winner-${index}`, prompt: year, answer: winner, aliases: winner === 'West Germany' ? ['Germany'] : undefined })),
  ),
  listGame(
    'world-cup-winners-list',
    'World Cup Winners Grid',
    'sports',
    'Soccer',
    'World Cup Winners',
    'none',
    'Year',
    'Winner',
    worldCupWinners.map(([year, winner], index) => ({ id: `wc-winner-list-${index}`, prompt: year, answer: winner, aliases: winner === 'West Germany' ? ['Germany'] : undefined })),
  ),
  promptGame(
    'world-cup-scorers',
    'World Cup Scorer Sprint',
    'sports',
    'Soccer',
    'World Cup Top Scorers',
    'none',
    'Clue',
    'Player',
    worldCupScorers.map(([prompt, answer, alias], index) => ({ id: `wc-scorer-${index}`, prompt, answer, aliases: [alias] })),
  ),
  promptGame(
    'sports-champions',
    'Sports Champion Clues',
    'sports',
    'Champions',
    'Championship Trivia',
    'none',
    'Clue',
    'Answer',
    sportsChampions.map(([prompt, answer, alias], index) => ({ id: `sports-champion-${index}`, prompt, answer, aliases: [alias] })),
  ),
  promptGame(
    'olympic-hosts',
    'Olympic Host City',
    'sports',
    'Olympics',
    'Olympic Hosts',
    'none',
    'Year',
    'Host City',
    [
      ['1896 Summer', 'Athens'], ['1900 Summer', 'Paris'], ['1904 Summer', 'St. Louis', 'Saint Louis'], ['1908 Summer', 'London'],
      ['1912 Summer', 'Stockholm'], ['1920 Summer', 'Antwerp'], ['1924 Summer', 'Paris'], ['1928 Summer', 'Amsterdam'],
      ['1932 Summer', 'Los Angeles', 'LA'], ['1936 Summer', 'Berlin'], ['1948 Summer', 'London'], ['1952 Summer', 'Helsinki'],
      ['1956 Summer', 'Melbourne'], ['1960 Summer', 'Rome'], ['1964 Summer', 'Tokyo'], ['1968 Summer', 'Mexico City'],
      ['1972 Summer', 'Munich'], ['1976 Summer', 'Montreal'], ['1980 Summer', 'Moscow'], ['1984 Summer', 'Los Angeles', 'LA'],
      ['1988 Summer', 'Seoul'], ['1992 Summer', 'Barcelona'], ['1996 Summer', 'Atlanta'], ['2000 Summer', 'Sydney'],
      ['2004 Summer', 'Athens'], ['2008 Summer', 'Beijing'], ['2012 Summer', 'London'], ['2016 Summer', 'Rio de Janeiro', 'Rio'],
      ['2020 Summer', 'Tokyo'], ['2024 Summer', 'Paris'],
    ].map(([year, host, alias], index) => ({ id: `olympic-host-${index}`, prompt: year, answer: host, aliases: alias ? [alias] : undefined })),
  ),
];

const cultureEntertainmentGames: GameDefinition[] = [
  {
    ...listGame(
      'actor-movies',
      'Actor Movie Lists',
      'culture',
      'Movies',
      'Actors and Movies',
      'none',
      'Slot',
      'Movie',
      answerListVariant('actor-movies', expandedActorFilmographies[0].actor, expandedActorFilmographies[0].movies, { numberAliases: true }).items,
    ),
    description: 'Choose an actor, then name as many of their famous movies as you can.',
    variantLabel: 'Actor',
    variants: expandedActorFilmographies.map(({ actor, movies }) => answerListVariant('actor-movies', actor, movies, { numberAliases: true })),
  },
  promptGame(
    'movie-quotes',
    'Movie Quote Sprint',
    'culture',
    'Movies',
    'Quotes and Movies',
    'none',
    'Quote',
    'Movie',
    movieQuotes.map(([prompt, answer, alias], index) => ({ id: `quote-${index}`, prompt, answer, aliases: [alias] })),
  ),
  promptGame(
    'actor-images',
    'Actor Image Set',
    'culture',
    'Movies',
    'Name Actor from Image',
    'image',
    'Image',
    'Actor',
    actorImages,
  ),
  gamePairFromTuples(
    'music-albums',
    'culture',
    'Music',
    'Albums and Artists',
    'Artist from Album',
    'Album from Artist',
    'Album',
    'Artist',
    'Artist',
    'Album',
    [
      ['Thriller', 'Michael Jackson'], ['Rumours', 'Fleetwood Mac'], ['Lemonade', 'Beyonce'], ['Purple Rain', 'Prince'],
      ['Abbey Road', 'The Beatles'], ['Blue', 'Joni Mitchell'], ['The Miseducation of Lauryn Hill', 'Lauryn Hill'],
      ['Nevermind', 'Nirvana'], ['OK Computer', 'Radiohead'], ['Kind of Blue', 'Miles Davis'], ['Songs in the Key of Life', 'Stevie Wonder'],
      ['Back to Black', 'Amy Winehouse'], ['To Pimp a Butterfly', 'Kendrick Lamar'], ['Born to Run', 'Bruce Springsteen'],
      ['The Dark Side of the Moon', 'Pink Floyd'], ['What\'s Going On', 'Marvin Gaye'], ['London Calling', 'The Clash'],
      ['A Love Supreme', 'John Coltrane'], ['Jagged Little Pill', 'Alanis Morissette'], ['21', 'Adele'],
      ['The College Dropout', 'Kanye West'], ['Are You Experienced', 'The Jimi Hendrix Experience'],
      ['Pet Sounds', 'The Beach Boys'], ['Illmatic', 'Nas'], ['Horses', 'Patti Smith'], ['The Joshua Tree', 'U2'],
      ['The Velvet Underground & Nico', 'The Velvet Underground'], ['Graceland', 'Paul Simon'], ['1989', 'Taylor Swift'],
      ['Random Access Memories', 'Daft Punk'],
    ],
  ),
  {
    ...listGame(
      'artist-songs',
      'Artist Hit Song Lists',
      'culture',
      'Music',
      'Artists and Hit Songs',
      'none',
      'Slot',
      'Song',
      answerListVariant('artist-songs', expandedArtistHitSongs[0].artist, expandedArtistHitSongs[0].songs).items,
    ),
    description: 'Choose an artist, then name as many of their hit songs as you can.',
    variantLabel: 'Artist',
    variants: expandedArtistHitSongs.map(({ artist, songs }) => answerListVariant('artist-songs', artist, songs)),
  },
];

const cultureGames: GameDefinition[] = [
  gamePairFromTuples(
    'books-authors',
    'culture',
    'Books',
    'Books and Authors',
    'Author from Book',
    'Book from Author',
    'Book',
    'Author',
    'Author',
    'Book',
    books,
  ),
  {
    ...listGame(
      'author-books',
      'Author Book Lists',
      'culture',
      'Books',
      'Books and Authors',
      'none',
      'Year',
      'Book',
      variantItemsOrFallback(authorBookVariants, 'Jane Austen'),
    ),
    description: 'Choose an author, then name their famous books.',
    variantLabel: 'Author',
    variants: authorBookVariants,
  },
  gamePairFromTuples(
    'art-artists',
    'culture',
    'Art',
    'Paintings and Artists',
    'Artist from Artwork',
    'Artwork from Artist',
    'Artwork',
    'Artist',
    'Artist',
    'Artwork',
    art,
  ),
  promptGame(
    'mythology',
    'Mythology Domains',
    'culture',
    'Mythology',
    'Mythology',
    'none',
    'Domain',
    'Figure',
    [
      item('zeus', 'Greek god of thunder', 'Zeus'),
      item('athena', 'Greek goddess of wisdom', 'Athena'),
      item('odin', 'Norse all-father', 'Odin'),
      item('thor', 'Norse god of thunder', 'Thor'),
      item('isis', 'Egyptian goddess associated with magic and motherhood', 'Isis'),
      item('quetzalcoatl', 'Feathered serpent deity of Mesoamerica', 'Quetzalcoatl'),
      item('hera', 'Greek queen of the gods', 'Hera'),
      item('poseidon', 'Greek god of the sea', 'Poseidon'),
      item('apollo', 'Greek god of music, prophecy, and the sun', 'Apollo'),
      item('artemis', 'Greek goddess of the hunt and moon', 'Artemis'),
      item('aphrodite', 'Greek goddess of love and beauty', 'Aphrodite'),
      item('hades', 'Greek god of the underworld', 'Hades'),
      item('ares', 'Greek god of war', 'Ares'),
      item('hermes', 'Greek messenger god', 'Hermes'),
      item('loki', 'Norse trickster figure', 'Loki'),
      item('freya', 'Norse goddess of love and battle', 'Freya'),
      item('frigg', 'Norse queen associated with marriage and prophecy', 'Frigg'),
      item('ra', 'Egyptian sun god', 'Ra'),
      item('osiris', 'Egyptian god of the afterlife', 'Osiris'),
      item('anubis', 'Egyptian jackal-headed funerary god', 'Anubis'),
      item('horus', 'Egyptian sky god with a falcon head', 'Horus'),
      item('set', 'Egyptian god associated with chaos and deserts', 'Set'),
      item('amaterasu', 'Japanese sun goddess', 'Amaterasu'),
      item('susanoo', 'Japanese storm god', 'Susanoo'),
      item('izanagi', 'Japanese creator deity paired with Izanami', 'Izanagi'),
      item('vishnu', 'Hindu preserver god', 'Vishnu'),
      item('shiva', 'Hindu destroyer and transformer god', 'Shiva'),
      item('lakshmi', 'Hindu goddess of wealth and fortune', 'Lakshmi'),
      item('ganesha', 'Elephant-headed Hindu remover of obstacles', 'Ganesha'),
      item('huitzilopochtli', 'Aztec god of sun and war', 'Huitzilopochtli'),
    ],
  ),
];

export const games: GameDefinition[] = [
  ...geographyGames,
  ...historyGames,
  ...scienceGames,
  ...sportsGames,
  ...cultureEntertainmentGames,
  ...cultureGames,
];
