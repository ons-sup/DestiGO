export type ExperienceCategory =
  | 'food-wine'
  | 'art-culture'
  | 'coast-beaches'
  | 'mountains-lakes';

export type ExperienceKind = 'experience' | 'guide';

export type ExperienceDifficulty = 'Easy' | 'Moderate' | 'Challenging';

export interface ExperienceHighlight {
  name: string;
  image: string;
  region: string;
  description: string;
}

export interface WineItem {
  name: string;
  region: string;
  description: string;
}

export interface WineSection {
  title: string;
  wines: WineItem[];
}

export interface WhereToTryItem {
  destinationId: string;
  destinationName: string;
  note: string;
}

export interface ExperienceDetail {
  id: string;
  category: ExperienceCategory;
  kind: ExperienceKind;
  title: string;
  heroImage: string;
  description: string;
  location?: string;
  duration?: string;
  bestTime?: string;
  difficulty?: ExperienceDifficulty;
  highlights: ExperienceHighlight[];
  wineSection?: WineSection;
  whereToTry: WhereToTryItem[];
  relatedDestinationIds?: string[];
  practicalInfo?: string[];
}

export const ITALY_EXPERIENCE_CATEGORIES: { value: ExperienceCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'food-wine', label: 'Food & Wine' },
  { value: 'art-culture', label: 'Art & Culture' },
  { value: 'coast-beaches', label: 'Coast & Beaches' },
  { value: 'mountains-lakes', label: 'Mountains & Lakes' },
];

export function getExperienceCategoryLabel(category: ExperienceCategory | 'all'): string {
  return ITALY_EXPERIENCE_CATEGORIES.find((item) => item.value === category)?.label ?? category;
}

export const EXPERIENCE_DETAILS: ExperienceDetail[] = [
  {
    id: 'pasta-making',
    category: 'food-wine',
    kind: 'experience',
    title: 'Pasta Making in Rome',
    heroImage: '/assets/images/carbonara.jpg',
    description:
      'Learn to mix, roll and shape fresh pasta in a Roman kitchen, then sit down to eat what you made. A practical introduction to the city’s pasta culture rather than a restaurant meal.',
    location: 'Rome, Lazio',
    duration: 'Half day',
    bestTime: 'Year-round',
    difficulty: 'Easy',
    highlights: [
      {
        name: 'Fresh pasta',
        image: '/assets/images/trofie-pesto.jpg',
        region: 'Rome, Lazio',
        description: 'Mixing flour and eggs, resting the dough, and shaping it by hand.',
      },
      {
        name: 'Roman sauces',
        image: '/assets/images/cacio-e-pepe.jpg',
        region: 'Rome, Lazio',
        description: 'The logic behind cacio e pepe, carbonara and amatriciana.',
      },
      {
        name: 'A shared table',
        image: '/assets/images/suppli.jpg',
        region: 'Rome, Lazio',
        description: 'Finishing with a meal and a few Roman street-food notes.',
      },
    ],
    whereToTry: [
      {
        destinationId: 'rome',
        destinationName: 'Rome',
        note: 'Pasta workshops and market visits across the historic centre.',
      },
    ],
    relatedDestinationIds: ['rome'],
    practicalInfo: [
      'Classes usually include ingredients and a meal.',
      'Tell the host about dietary needs when booking.',
      'Wear comfortable clothes you can flour up.',
    ],
  },
  {
    id: 'wine-tasting-chianti',
    category: 'food-wine',
    kind: 'experience',
    title: 'Chianti Wine Tasting',
    heroImage: '/images/italy/destinations/florence/florence-duomo.jpg',
    description:
      'Taste Sangiovese-based wines in the Chianti hills between Florence and Siena. Expect guided comparisons, a walk through a cellar or vineyard, and Tuscan food alongside the wine.',
    location: 'Chianti, Tuscany',
    duration: 'Half day',
    bestTime: 'Spring to autumn',
    difficulty: 'Easy',
    highlights: [
      {
        name: 'Chianti Classico',
        image: '/assets/images/ribollita.jpg',
        region: 'Tuscany',
        description: 'Annata, riserva and gran selezione explained through tasting.',
      },
      {
        name: 'Between Florence and Siena',
        image: '/assets/images/piazzale-michelangelo.jpg',
        region: 'Tuscany',
        description: 'The Chianti hills sit on the road between the two cities.',
      },
      {
        name: 'Tuscan pairings',
        image: '/images/italy/food/bistecca-alla-fiorentina.jpg',
        region: 'Tuscany',
        description: 'Pecorino, cured meat and olive oil alongside the wines.',
      },
    ],
    whereToTry: [
      {
        destinationId: 'florence',
        destinationName: 'Florence',
        note: 'A natural base for Chianti day trips and Tuscan wine bars.',
      },
    ],
    relatedDestinationIds: ['florence'],
    practicalInfo: [
      'Arrange a driver or guided transfer; the roads are rural.',
      'Eat before tasting.',
      'Spit if you are driving.',
    ],
  },
  {
    id: 'venice-art-tour',
    category: 'art-culture',
    kind: 'experience',
    title: 'Venice Art & Architecture Tour',
    heroImage: '/images/italy/destinations/venice/venice-grand-canal.jpg',
    description:
      'A guided walk through Venetian art and architecture, from the Byzantine gold of San Marco to the Venetian school in the city’s museums. Expect bridges, narrow streets and a lot of standing.',
    location: 'Venice, Veneto',
    duration: '3 hours',
    bestTime: 'Spring and autumn',
    difficulty: 'Easy',
    highlights: [
      {
        name: 'Doge’s Palace',
        image: '/assets/images/doges-palace.jpg',
        region: 'Venice, Veneto',
        description: 'Gothic power and the government rooms of the Venetian Republic.',
      },
      {
        name: 'San Marco',
        image: '/assets/images/st-marks-square.jpg',
        region: 'Venice, Veneto',
        description: 'The basilica and the square at the heart of the city.',
      },
      {
        name: 'Venetian painting',
        image: '/assets/images/art-culture.jpg',
        region: 'Venice, Veneto',
        description: 'How Venetian painters used light and colour.',
      },
    ],
    whereToTry: [
      {
        destinationId: 'venice',
        destinationName: 'Venice',
        note: 'Museums, churches and the dense streets between San Marco and the Grand Canal.',
      },
    ],
    relatedDestinationIds: ['venice'],
    practicalInfo: [
      'Book timed museum entries.',
      'Wear shoes suitable for bridges and uneven paving.',
    ],
  },
  {
    id: 'florence-uffizi',
    category: 'art-culture',
    kind: 'experience',
    title: 'Uffizi Gallery Tour',
    heroImage: '/assets/images/uffizi.jpg',
    description:
      'A focused visit to the Uffizi, tracing the Renaissance from Giotto and Botticelli to Leonardo and Michelangelo. A guide helps with the scale of the collection.',
    location: 'Florence, Tuscany',
    duration: '3 hours',
    bestTime: 'Year-round',
    difficulty: 'Easy',
    highlights: [
      {
        name: 'Botticelli',
        image: '/assets/images/art-culture.jpg',
        region: 'Florence, Tuscany',
        description: 'The Birth of Venus and Primavera in context.',
      },
      {
        name: 'Ponte Vecchio view',
        image: '/assets/images/ponte-vecchio.jpg',
        region: 'Florence, Tuscany',
        description: 'The Arno and the Vasari Corridor linking palace and gallery.',
      },
      {
        name: 'Renaissance core',
        image: '/assets/images/duomo.jpg',
        region: 'Florence, Tuscany',
        description: 'The Duomo and the city that produced the collection.',
      },
    ],
    whereToTry: [
      {
        destinationId: 'florence',
        destinationName: 'Florence',
        note: 'Uffizi, Ponte Vecchio and the Renaissance centre within walking distance.',
      },
    ],
    relatedDestinationIds: ['florence'],
    practicalInfo: ['Book a timed ticket.', 'The gallery is large; choose a focus.'],
  },
  {
    id: 'amalfi-boat-tour',
    category: 'coast-beaches',
    kind: 'experience',
    title: 'Amalfi Coast Boat Tour',
    heroImage: '/images/italy/destinations/amalfi/amalfi-positano-coast.jpg',
    description:
      'See the Amalfi Coast from the water, where cliffs and villages make more sense than from the road. Boat size, swimming stops and departures vary by season and operator.',
    location: 'Amalfi Coast, Campania',
    duration: 'Half day',
    bestTime: 'May to September',
    difficulty: 'Easy',
    highlights: [
      {
        name: 'Positano',
        image: '/assets/images/positano.jpg',
        region: 'Campania',
        description: 'The vertical village seen from the sea.',
      },
      {
        name: 'Furore Fjord',
        image: '/assets/images/furore-fjord.jpg',
        region: 'Campania',
        description: 'The coast’s deep inlet and high bridge.',
      },
      {
        name: 'Ravello terraces',
        image: '/assets/images/ravello.jpg',
        region: 'Campania',
        description: 'Gardens and views above the coastline.',
      },
    ],
    whereToTry: [
      {
        destinationId: 'amalfi',
        destinationName: 'Amalfi Coast',
        note: 'Departures from Amalfi, Positano and nearby harbours.',
      },
    ],
    relatedDestinationIds: ['amalfi'],
    practicalInfo: [
      'Bring sun protection and a hat.',
      'Check sea conditions; tours can be cancelled.',
      'Confirm whether swimming stops are included.',
    ],
  },
  {
    id: 'cinque-terre-hiking',
    category: 'coast-beaches',
    kind: 'experience',
    title: 'Cinque Terre Coastal Hike',
    heroImage: '/images/italy/destinations/cinque-terre/cinque-terre-manarola.jpg',
    description:
      'Walk between the five Ligurian villages on coastal paths and staircases. Trail sections open and close depending on weather and maintenance, so check locally before setting out.',
    location: 'Cinque Terre, Liguria',
    duration: 'Full day',
    bestTime: 'April to October',
    difficulty: 'Moderate',
    highlights: [
      {
        name: 'Vernazza',
        image: '/assets/images/vernazza.jpg',
        region: 'Liguria',
        description: 'The small harbour and main square.',
      },
      {
        name: 'Monterosso',
        image: '/assets/images/monterosso.jpg',
        region: 'Liguria',
        description: 'The longest beach of the five villages.',
      },
      {
        name: 'Riomaggiore',
        image: '/assets/images/riomaggiore.jpg',
        region: 'Liguria',
        description: 'Colourful houses stacked above the marina.',
      },
    ],
    whereToTry: [
      {
        destinationId: 'cinque-terre',
        destinationName: 'Cinque Terre',
        note: 'Trails and ferries connect the five villages.',
      },
    ],
    relatedDestinationIds: ['cinque-terre'],
    practicalInfo: [
      'Wear proper walking shoes.',
      'Check trail status and the Cinque Terre card options.',
      'Carry water.',
    ],
  },
  {
    id: 'dolomites-hiking',
    category: 'mountains-lakes',
    kind: 'experience',
    title: 'Dolomites Mountain Hike',
    heroImage: '/assets/images/dolomites.jpg',
    description:
      'Day hikes under the pale limestone towers of the Dolomites, with alpine meadows, lakes and via ferrata options for experienced walkers. Cable cars and mountain huts make big views accessible.',
    location: 'Dolomites, South Tyrol / Veneto',
    duration: 'Full day',
    bestTime: 'June to September',
    difficulty: 'Challenging',
    highlights: [
      {
        name: 'Lake Braies',
        image: '/assets/images/lake-braies.jpg',
        region: 'South Tyrol',
        description: 'An emerald lake ringed by peaks.',
      },
      {
        name: 'Stelvio Pass',
        image: '/assets/images/stelvio.jpg',
        region: 'Lombardy / Trentino',
        description: 'High alpine road and mountain scenery.',
      },
      {
        name: 'Lake Garda foothills',
        image: '/assets/images/lake-garda.jpg',
        region: 'Lombardy / Veneto',
        description: 'A gentler lake landscape south of the Dolomites.',
      },
    ],
    whereToTry: [
      {
        destinationId: 'milan',
        destinationName: 'Milan',
        note: 'Rail and road access towards Bolzano, Trento and the Dolomites.',
      },
      {
        destinationId: 'venice',
        destinationName: 'Venice',
        note: 'Access via Verona and Cortina d’Ampezzo.',
      },
    ],
    relatedDestinationIds: ['milan', 'venice'],
    practicalInfo: [
      'Check mountain weather before leaving.',
      'Bring layers, water and a map.',
      'Via ferrata requires equipment and experience.',
    ],
  },
  {
    id: 'lake-como-retreat',
    category: 'mountains-lakes',
    kind: 'experience',
    title: 'Lake Como Retreat',
    heroImage: '/assets/images/lake-como.jpg',
    description:
      'Slow down around Lake Como: ferry between villages, visit villa gardens and walk the lakeside paths. The lake is long and the roads are slow, so plan around the ferries.',
    location: 'Lake Como, Lombardy',
    duration: '2 days',
    bestTime: 'April to October',
    difficulty: 'Easy',
    highlights: [
      {
        name: 'Lombard table',
        image: '/assets/images/risotto-milanese.jpg',
        region: 'Lombardy',
        description: 'Aperitivo and risotto in the towns around the lake.',
      },
      {
        name: 'Milan gateway',
        image: '/images/italy/destinations/milan/milan-duomo.jpg',
        region: 'Lombardy',
        description: 'Milan is the nearest big city and a natural extension.',
      },
      {
        name: 'Italian lakes',
        image: '/assets/images/lake-garda.jpg',
        region: 'Northern Italy',
        description: 'How Como compares with Garda and the other great lakes.',
      },
    ],
    whereToTry: [
      {
        destinationId: 'milan',
        destinationName: 'Milan',
        note: 'The main rail gateway to Como and the lake villages.',
      },
    ],
    relatedDestinationIds: ['milan'],
    practicalInfo: [
      'Validate ferry tickets.',
      'Driving and parking are limited in high season.',
      'Villa opening days vary.',
    ],
  },
  {
    id: 'food-wine',
    category: 'food-wine',
    kind: 'guide',
    title: 'Food & Wine',
    heroImage: '/images/italy/experiences/food-wine.jpg',
    description:
      'Italy’s culinary heritage is a mosaic of regional traditions, each shaped by geography, history, and local ingredients. From the butter-rich risottos of the north to the tomato-forward pastas of the south, every dish tells a story of place.',
    highlights: [
      { name: 'Pizza Margherita', image: '/assets/images/pizza-margherita.jpg', region: 'Naples, Campania', description: 'San Marzano tomatoes, mozzarella di bufala, fresh basil, extra virgin olive oil on wood-fired dough.' },
      { name: 'Spaghetti Carbonara', image: '/assets/images/carbonara.jpg', region: 'Rome, Lazio', description: 'Guanciale, egg yolks, Pecorino Romano, black pepper — creamy without a drop of cream.' },
      { name: 'Lasagna alla Bolognese', image: '/assets/images/lasagna.jpg', region: 'Bologna, Emilia-Romagna', description: 'Fresh egg pasta sheets layered with slow-cooked ragù, béchamel, and Parmigiano Reggiano.' },
      { name: 'Risotto alla Milanese', image: '/assets/images/risotto-milanese.jpg', region: 'Milan, Lombardy', description: 'Carnaroli rice, saffron, beef broth, bone marrow, Parmigiano — golden and luxuriously creamy.' },
      { name: 'Tiramisù', image: '/assets/images/tiramisu.jpg', region: 'Treviso, Veneto', description: 'Savoiardi biscuits soaked in espresso, layered with mascarpone cream, dusted with cocoa.' },
      { name: 'Gelato', image: '/assets/images/gelato.jpg', region: 'Florence, Tuscany (origins)', description: 'Denser than ice cream, less fat, more flavor — pistachio, stracciatella, nocciola, and seasonal fruit.' },
      { name: 'Panna Cotta', image: '/assets/images/panna-cotta.jpg', region: 'Piedmont', description: 'Silky cooked cream set with gelatin, served with berry compote or caramel sauce.' },
      { name: 'Bruschetta', image: '/assets/images/bruschetta.jpg', region: 'Tuscany / Central Italy', description: 'Grilled bread rubbed with garlic, topped with diced tomatoes, basil, olive oil, and salt.' },
    ],
    wineSection: {
      title: 'Iconic Italian Wines',
      wines: [
        { name: 'Chianti Classico', region: 'Tuscany', description: 'Sangiovese-based, bright acidity, cherry and earth notes — the quintessential Tuscan red.' },
        { name: 'Prosecco', region: 'Veneto / Friuli', description: 'Glera grape, tank-method sparkler — fresh, floral, apple-pear notes, perfect for aperitivo.' },
        { name: 'Barolo', region: 'Piedmont', description: 'Nebbiolo, the "king of wines" — powerful, tannic, rose-tar-truffle complexity, ages for decades.' },
        { name: 'Montepulciano d’Abruzzo', region: 'Abruzzo', description: 'Approachable, fruit-forward red with plum and spice — excellent value and food-friendly.' },
      ],
    },
    whereToTry: [
      { destinationId: 'rome', destinationName: 'Rome', note: 'Carbonara, cacio e pepe, supplì, Jewish-Roman carciofi alla giudia' },
      { destinationId: 'florence', destinationName: 'Florence', note: 'Bistecca alla fiorentina, ribollita, lampredotto, Chianti Classico' },
      { destinationId: 'milan', destinationName: 'Milan', note: 'Risotto alla Milanese, cotoletta, panettone, Franciacorta sparkling' },
      { destinationId: 'venice', destinationName: 'Venice', note: 'Cicchetti, sarde in saor, risotto al nero, Prosecco from nearby Valdobbiadene' },
      { destinationId: 'amalfi', destinationName: 'Amalfi Coast', note: 'Scialatielli ai frutti di mare, delizia al limone, local whites (Falanghina, Greco)' },
      { destinationId: 'cinque-terre', destinationName: 'Cinque Terre', note: 'Trofie al pesto, anchovies, farinata, Sciacchetrà dessert wine' },
    ],
  },
  {
    id: 'art-culture',
    category: 'art-culture',
    kind: 'guide',
    title: 'Art & Culture',
    heroImage: '/images/italy/experiences/art-culture.jpg',
    description:
      'Italy holds more UNESCO World Heritage sites than any other country — an open-air museum where Etruscan tombs, Roman temples, Byzantine mosaics, Renaissance palaces, and Baroque churches coexist in living cities.',
    highlights: [
      { name: 'Uffizi Gallery', image: '/assets/images/uffizi.jpg', region: 'Florence, Tuscany', description: 'Botticelli’s Birth of Venus, Leonardo’s Annunciation, Michelangelo’s Doni Tondo — the Renaissance canon.' },
      { name: 'Vatican Museums & Sistine Chapel', image: '/assets/images/sistine-chapel.jpg', region: 'Rome, Lazio', description: 'Raphael Rooms, ancient sculpture collections, Michelangelo’s ceiling and Last Judgment.' },
      { name: 'Pompeii Archaeological Park', image: '/assets/images/pompeii.jpg', region: 'Naples, Campania', description: 'Roman city frozen in time by Vesuvius — streets, villas, frescoes, and plaster casts of victims.' },
      { name: 'Basilica of San Francesco', image: '/assets/images/assisi.jpg', region: 'Assisi, Umbria', description: 'Giotto’s revolutionary fresco cycle depicting St. Francis’ life — a pivot point in Western art.' },
      { name: 'Matera Sassi', image: '/assets/images/matera.jpg', region: 'Matera, Basilicata', description: 'Ancient cave dwellings continuously inhabited for 9,000+ years — a living troglodyte city.' },
      { name: 'Palazzo Ducale (Doge’s Palace)', image: '/assets/images/doges-palace.jpg', region: 'Venice, Veneto', description: 'Gothic seat of Venetian power, Tintoretto’s Paradise, Bridge of Sighs, prison cells.' },
    ],
    whereToTry: [
      { destinationId: 'rome', destinationName: 'Rome', note: 'Vatican Museums, Borghese Gallery, Capitoline Museums, Pantheon, Roman Forum' },
      { destinationId: 'florence', destinationName: 'Florence', note: 'Uffizi, Accademia (David), Bargello, Palazzo Pitti, Boboli Gardens' },
      { destinationId: 'venice', destinationName: 'Venice', note: 'Doge’s Palace, Accademia, Peggy Guggenheim, Basilica di San Marco, Scuola Grande di San Rocco' },
      { destinationId: 'milan', destinationName: 'Milan', note: 'Last Supper, Pinacoteca di Brera, Duomo Museum, Sforza Castle, Triennale Design Museum' },
    ],
  },
  {
    id: 'coast-beaches',
    category: 'coast-beaches',
    kind: 'guide',
    title: 'Coast & Beaches',
    heroImage: '/images/italy/experiences/coast-beaches.jpg',
    description:
      'Italy’s long coastline offers everything from glamorous rivieras to wild, inaccessible coves. The Mediterranean laps at cliffs dotted with pastel villages, while islands hold secrets known only to locals.',
    highlights: [
      { name: 'Amalfi Coast', image: '/assets/images/amalfi.jpg', region: 'Campania', description: 'UNESCO cliffside villages — Positano’s cascade, Ravello’s gardens, Amalfi’s cathedral, lemon terraces.' },
      { name: 'Cinque Terre', image: '/assets/images/cinque-terre.jpg', region: 'Liguria', description: 'Five car-free villages linked by trails and trains — Vernazza’s harbor, Monterosso’s beach, Manarola’s sunset.' },
      { name: 'Positano', image: '/assets/images/positano.jpg', region: 'Campania', description: 'Vertical village of peach-pink-white houses tumbling to a pebble beach — the coast’s icon.' },
      { name: 'Sardinia — Costa Smeralda', image: '/assets/images/costa-smeralda.jpg', region: 'Sardinia', description: 'Emerald waters, white granite coves, luxury resorts, and Nuragic ruins inland.' },
      { name: 'Puglia — Polignano a Mare', image: '/assets/images/polignano.jpg', region: 'Puglia', description: 'White town perched on limestone cliffs above Adriatic grottoes — famous for cliff diving.' },
      { name: 'Isola d’Elba', image: '/assets/images/elba.jpg', region: 'Tuscan Archipelago', description: 'Napoleon’s exile island — 150+ beaches, crystal water, hiking trails, mineral springs.' },
    ],
    whereToTry: [
      { destinationId: 'amalfi', destinationName: 'Amalfi Coast', note: 'Positano, Ravello, Amalfi town, Path of the Gods, boat to Capri' },
      { destinationId: 'cinque-terre', destinationName: 'Cinque Terre', note: 'Vernazza, Manarola, Monterosso, Corniglia, Riomaggiore, Sentiero Azzurro' },
      { destinationId: 'milan', destinationName: 'Milan (for lakes)', note: 'Lake Como, Lake Garda day trips — ferry tours, villa gardens, lakeside dining' },
    ],
  },
  {
    id: 'mountains-lakes',
    category: 'mountains-lakes',
    kind: 'guide',
    title: 'Mountains & Lakes',
    heroImage: '/images/italy/experiences/mountains-lakes.jpg',
    description:
      'The Italian Alps and Dolomites rise in jagged limestone cathedrals, while glacial lakes mirror the peaks. This is a landscape for hiking, climbing, skiing, and slow contemplation — where German, Ladin, and Italian cultures meet.',
    highlights: [
      { name: 'Dolomites', image: '/assets/images/dolomites.jpg', region: 'Trentino / South Tyrol / Veneto', description: 'UNESCO pale mountains — Tre Cime, Seceda, Alpe di Siusi, via ferrata routes, alpine meadows.' },
      { name: 'Lake Como', image: '/assets/images/lake-como.jpg', region: 'Lombardy', description: 'Y-shaped glacial lake — Bellagio, Varenna, villa gardens (Balbianello, Melzi), silk heritage.' },
      { name: 'Lake Garda', image: '/assets/images/lake-garda.jpg', region: 'Lombardy / Veneto / Trentino', description: 'Italy’s largest lake — Sirmione castle, Riva del Garda windsurfing, lemon houses, Monte Baldo cable car.' },
      { name: 'Lake Braies (Pragser Wildsee)', image: '/assets/images/lake-braies.jpg', region: 'South Tyrol', description: 'Emerald alpine lake ringed by Dolomite peaks — rowboat rentals, circular trail, photographer’s dream.' },
      { name: 'Ortles-Cevedale / Stelvio', image: '/assets/images/stelvio.jpg', region: 'Lombardy / Trentino', description: 'High alpine passes, glaciers, Stelvio Pass 48 hairpins, WWI history, ibex and chamois.' },
      { name: 'Gran Paradiso', image: '/assets/images/gran-paradiso.jpg', region: 'Aosta Valley / Piedmont', description: 'Italy’s oldest national park — 4,061m peak, ibex sanctuary, alpine huts, multi-day treks.' },
    ],
    whereToTry: [
      { destinationId: 'milan', destinationName: 'Milan (gateway)', note: 'Day trips to Lake Como, Lake Garda, Dolomites (via Bolzano/Trento trains)' },
      { destinationId: 'venice', destinationName: 'Venice (gateway)', note: 'Dolomites access via Cortina d’Ampezzo, Lake Garda via Verona/Peschiera trains' },
    ],
  },
];

export function getExperienceDetail(id: string): ExperienceDetail | undefined {
  return EXPERIENCE_DETAILS.find((experience) => experience.id === id);
}

export function getAllExperienceIds(): string[] {
  return EXPERIENCE_DETAILS.map((experience) => experience.id);
}

export function getRelatedExperiences(id: string, limit = 3): ExperienceDetail[] {
  const current = getExperienceDetail(id);
  if (!current) return [];
  return EXPERIENCE_DETAILS.filter(
    (experience) =>
      experience.id !== id &&
      (experience.category === current.category ||
        experience.relatedDestinationIds?.some((destinationId) =>
          current.relatedDestinationIds?.includes(destinationId),
        )),
  ).slice(0, limit);
}

export function getPreviousExperienceId(id: string): string | undefined {
  const index = EXPERIENCE_DETAILS.findIndex((experience) => experience.id === id);
  return index > 0 ? EXPERIENCE_DETAILS[index - 1].id : undefined;
}

export function getNextExperienceId(id: string): string | undefined {
  const index = EXPERIENCE_DETAILS.findIndex((experience) => experience.id === id);
  return index >= 0 && index < EXPERIENCE_DETAILS.length - 1
    ? EXPERIENCE_DETAILS[index + 1].id
    : undefined;
}

export function getExperiencesForDestination(
  destinationId: string,
  limit = 3,
): ExperienceDetail[] {
  return EXPERIENCE_DETAILS.filter(
    (experience) =>
      experience.relatedDestinationIds?.includes(destinationId) ||
      experience.whereToTry.some((item) => item.destinationId === destinationId),
  ).slice(0, limit);
}
