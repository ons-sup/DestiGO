export interface ItalyAboutSection {
  id: string;
  eyebrow: string;
  title: string;
  body: string[];
  image?: string;
  alt?: string;
}

export interface ItalyPracticalFact {
  label: string;
  value: string;
}

export const ITALY_ABOUT_SECTIONS: ItalyAboutSection[] = [
  {
    id: 'identity',
    eyebrow: 'Benvenuti',
    title: 'One country, many Italies',
    body: [
      'Italy is a young nation and an old civilisation. The state dates from 1861 and the republic from 1946, but its cities, dialects and food traditions are far older.',
      'Travellers notice the regional differences quickly: a Lombard aperitivo, a Roman trattoria and a Sicilian market feel like different countries that happen to share a language and a flag.',
    ],
    image: '/images/italy/destinations/florence/florence-duomo.jpg',
    alt: 'The Duomo of Florence seen from Michelangelo hill',
  },
  {
    id: 'geography',
    eyebrow: 'Geography',
    title: 'A peninsula of regions',
    body: [
      'Italy has 20 regions. The Alps and the Dolomites close the north, the Po valley runs across the top, and the Apennines form a spine down the peninsula. Sicily and Sardinia complete the map in the Mediterranean.',
      'That geography produces everything from glaciers and lake districts to volcanic landscapes, long coasts and the islands of the south. Trains connect the main cities well; rural areas reward a slower plan.',
    ],
    image: '/images/italy/destinations/cinque-terre/cinque-terre-manarola.jpg',
    alt: 'Villages and terraced hills along the Cinque Terre coast',
  },
  {
    id: 'history',
    eyebrow: 'History & heritage',
    title: 'Layers you can walk through',
    body: [
      'Roman roads and amphitheatres sit under medieval squares, Renaissance palaces and Baroque churches. City-states such as Venice, Florence and Milan built distinct political and artistic identities long before unification.',
      'The Roman Empire, the Renaissance and the Risorgimento are only three layers of a much longer story that also includes Greek colonies, Norman Sicily, the Papal States and the modern republic.',
    ],
    image: '/images/italy/destinations/rome/rome-colosseum.jpg',
    alt: 'The Colosseum and the Roman Forum in Rome',
  },
  {
    id: 'art',
    eyebrow: 'Art & architecture',
    title: 'An open-air museum',
    body: [
      'Italy’s art history runs from Etruscan tombs and Roman sculpture through Byzantine mosaics, Giotto, Botticelli, Leonardo and Michelangelo to Bernini’s Baroque and modern Italian design.',
      'The best way in is not to chase a list. Choose one museum, one church and one neighbourhood per day, and let the city connect them.',
    ],
    image: '/images/italy/experiences/art-culture.jpg',
    alt: 'Interior of the Uffizi Gallery in Florence',
  },
  {
    id: 'food',
    eyebrow: 'Food & traditions',
    title: 'Regional by design',
    body: [
      'Italian cooking is regional rather than national. Rice and butter carry the north; olive oil, pasta and tomatoes dominate the centre-south; the islands add their own seafood and sweets.',
      'The Mediterranean diet was inscribed by UNESCO as intangible cultural heritage in 2010. Coffee is a ritual, lunch still matters, and the passeggiata is a serious evening activity.',
    ],
    image: '/images/italy/experiences/food-wine.jpg',
    alt: 'A display of prepared Italian foods in a Roman delicatessen',
  },
  {
    id: 'nature',
    eyebrow: 'Landscapes',
    title: 'From Alps to volcanoes',
    body: [
      'National parks protect ibex and chamois in the Alps and Apennines; the lakes offer ferries and villa gardens; the coasts range from Ligurian cliffs to Puglian limestone and Sardinian granite.',
      'Vesuvius, Etna and the volcanic south are a reminder that Italy’s beauty is also geological. Check local conditions before hiking or taking a boat.',
    ],
    image: '/images/italy/experiences/mountains-lakes.jpg',
    alt: 'Lake Como and Bellagio seen from the water',
  },
];

export const ITALY_PRACTICAL_FACTS: ItalyPracticalFact[] = [
  { label: 'Capital', value: 'Rome' },
  { label: 'Language', value: 'Italian (plus strong regional dialects)' },
  { label: 'Currency', value: 'Euro (€)' },
  { label: 'Regions', value: '20' },
  { label: 'Time zone', value: 'Central European Time (CET/CEST)' },
  { label: 'Emergency number', value: '112' },
  { label: 'Best seasons', value: 'Spring and autumn for cities; summer for coast and mountains' },
  { label: 'Getting around', value: 'High-speed and regional trains; ferries between islands' },
  { label: 'Etiquette', value: 'Cover shoulders and knees in churches; dinner starts late in the south' },
];
