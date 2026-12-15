import { DESTINATION_DETAILS } from './destination-details.data';
import { SPAIN_DATA } from './spain.data';

export type SpainDiscoveryCategory = 'food' | 'art' | 'culture' | 'wine';

export interface SpainDiscovery {
  id: string;
  category: SpainDiscoveryCategory;
  title: string;
  subtitle: string;
  description: string;
  heroImage: string;
  body: string[];
  highlights: string[];
  practical: { label: string; value: string }[];
  relatedDestinationIds: string[];
}

export const SPAIN_DISCOVERY_CATEGORIES: { value: SpainDiscoveryCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'food', label: 'Food' },
  { value: 'art', label: 'Art & architecture' },
  { value: 'culture', label: 'Culture' },
  { value: 'wine', label: 'Wine' },
];

export function getSpainDiscoveryCategoryLabel(
  category: SpainDiscoveryCategory | 'all',
): string {
  return SPAIN_DISCOVERY_CATEGORIES.find((item) => item.value === category)?.label ?? category;
}

interface Group {
  title: string;
  image: string;
  descriptions: string[];
  destinationIds: string[];
}

function slug(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function addToGroup(
  groups: Map<string, Group>,
  name: string,
  image: string,
  description: string,
  destinationId: string,
): void {
  if (!name || !image) return;
  const key = slug(name);
  const existing = groups.get(key);
  if (!existing) {
    groups.set(key, {
      title: name,
      image,
      descriptions: description ? [description] : [],
      destinationIds: [destinationId],
    });
    return;
  }
  if (description && !existing.descriptions.includes(description)) {
    existing.descriptions.push(description);
  }
  if (!existing.destinationIds.includes(destinationId)) {
    existing.destinationIds.push(destinationId);
  }
}

const foodGroups = new Map<string, Group>();
const artGroups = new Map<string, Group>();
const cultureGroups = new Map<string, Group>();

for (const destination of DESTINATION_DETAILS) {
  for (const food of destination.food) {
    addToGroup(foodGroups, food.name, food.image, food.description, destination.id);
  }
  for (const place of destination.famousPlaces) {
    addToGroup(artGroups, place.name, place.image, place.description, destination.id);
  }
  const neighborhood = destination.neighborhoods[0];
  if (neighborhood) {
    addToGroup(
      cultureGroups,
      neighborhood.name,
      destination.heroImage,
      neighborhood.description,
      destination.id,
    );
  }
}

function toDiscovery(
  category: SpainDiscoveryCategory,
  key: string,
  group: Group,
  subtitle: string,
): SpainDiscovery {
  const destinations = group.destinationIds
    .map((id) => SPAIN_DATA.destinations.find((destination) => destination.id === id))
    .filter((destination): destination is NonNullable<typeof destination> => !!destination);

  const regions = [...new Set(destinations.map((destination) => destination.region))];

  return {
    id: `${category}-${key}`,
    category,
    title: group.title,
    subtitle,
    description: group.descriptions[0] ?? '',
    heroImage: group.image,
    body: group.descriptions,
    highlights: destinations.slice(0, 4).map((destination) => `Find it in ${destination.name}`),
    practical: [
      { label: 'Region', value: regions.join(' · ') || 'Spain' },
      {
        label: 'Destinations',
        value: destinations.map((destination) => destination.name).join(', ') || 'Spain',
      },
    ],
    relatedDestinationIds: group.destinationIds,
  };
}

const SPAIN_WINE_DISCOVERIES: SpainDiscovery[] = [
  {
    id: 'wine-rioja',
    category: 'wine',
    title: 'Rioja',
    subtitle: 'Tempranillo and long barrel ageing',
    description:
      'Spain’s best-known red-wine region, stretched along the Ebro valley. Tempranillo leads blends that may include Garnacha, Graciano and Mazuelo, and oak ageing gives the vanilla-and-spice profile associated with traditional Rioja.',
    heroImage: '/images/spain/wine/rioja-bodega-tondonia.jpg',
    body: [
      'Rioja is a large region with subzones - Rioja Alta, Rioja Alavesa and Rioja Oriental - and styles ranging from young reds to long-aged reservas and gran reservas. Crianza, reserva and gran reserva indicate increasing time before release.',
      'Bodegas cluster around Haro and Logroño, where historic cellars sit beside modern wineries. Rioja also produces white wines, mainly from Viura, and rosados.',
    ],
    highlights: [
      'Tempranillo-led blends',
      'Crianza, reserva and gran reserva ageing',
      'Haro and Logroño bodegas',
    ],
    practical: [
      { label: 'Region', value: 'La Rioja, Álava and Navarre' },
      { label: 'Main grapes', value: 'Tempranillo, Garnacha, Graciano, Mazuelo, Viura' },
    ],
    relatedDestinationIds: [],
  },
  {
    id: 'wine-ribera-del-duero',
    category: 'wine',
    title: 'Ribera del Duero',
    subtitle: 'High plateau reds',
    description:
      'A high plateau along the Duero in Castile and León, where Tinto Fino (Tempranillo) produces powerful, structured reds. The DO was created in 1982 and has become one of Spain’s most respected red-wine regions.',
    heroImage: '/images/spain/wine/ribera-del-duero-vega-sicilia.jpg',
    body: [
      'The region runs through Burgos, Soria, Segovia and Valladolid. Cold winters and hot, short summers give a marked diurnal range, and old vines are prized.',
      'Blends may include Garnacha, Cabernet Sauvignon and Merlot. Vega Sicilia, whose estate is pictured here, helped establish the region’s international reputation.',
    ],
    highlights: [
      'Tinto Fino / Tempranillo',
      'Old-vine reds',
      'Historic estates such as Vega Sicilia',
    ],
    practical: [
      { label: 'Region', value: 'Castile and León' },
      { label: 'Main grapes', value: 'Tinto Fino (Tempranillo), Garnacha, Cabernet Sauvignon, Merlot' },
    ],
    relatedDestinationIds: [],
  },
  {
    id: 'wine-cava',
    category: 'wine',
    title: 'Cava',
    subtitle: 'Spain’s traditional-method sparkling wine',
    description:
      'Cava is Spain’s best-known sparkling wine, made by second fermentation in the bottle like Champagne. It is most closely associated with Penedès and Sant Sadurní d’Anoia in Catalonia.',
    heroImage: '/images/spain/wine/cava.jpg',
    body: [
      'Macabeo, Xarel·lo and Parellada are the classic white grapes; rosé Cavas use Garnacha or Monastrell. Ageing before disgorgement ranges from young bruts to long-aged reservas and gran reservas.',
      'The Cava DO covers several parts of Spain, not only Catalonia, though Penedès remains the historic centre.',
    ],
    highlights: ['Traditional-method bubbles', 'Macabeo, Xarel·lo and Parellada', 'Penedès and Sant Sadurní d’Anoia'],
    practical: [
      { label: 'Region', value: 'Mainly Penedès, Catalonia' },
      { label: 'Main grapes', value: 'Macabeo, Xarel·lo, Parellada, Garnacha, Monastrell' },
    ],
    relatedDestinationIds: ['barcelona'],
  },
  {
    id: 'wine-sherry',
    category: 'wine',
    title: 'Sherry',
    subtitle: 'Fortified wines from Andalusia',
    description:
      'Sherry comes from the “sherry triangle” around Jerez de la Frontera, Sanlúcar de Barrameda and El Puerto de Santa María. Styles run from dry fino and manzanilla to oloroso, amontillado and sweet Pedro Ximénez.',
    heroImage: '/images/spain/wine/sherry-venenciadora.jpg',
    body: [
      'Palomino Fino is the base grape. Under the layer of flor yeast, fino and manzanilla age dry and pale; without it, oloroso ages darker and richer. Amontillado begins under flor and continues oxidatively.',
      'The solera system blends wines of different ages across stacked barrels. The venenciadora shown here serves sherry with a long ladle, a Jerez tradition.',
    ],
    highlights: ['Fino and manzanilla', 'Oloroso and amontillado', 'Solera ageing in Jerez'],
    practical: [
      { label: 'Region', value: 'Jerez de la Frontera, Sanlúcar, El Puerto (Andalusia)' },
      { label: 'Main grapes', value: 'Palomino Fino, Pedro Ximénez, Moscatel' },
    ],
    relatedDestinationIds: ['seville'],
  },
  {
    id: 'wine-priorat',
    category: 'wine',
    title: 'Priorat',
    subtitle: 'Slate terraces and old vines',
    description:
      'A small, mountainous DOQ in Catalonia around Gratallops. Old Garnacha and Cariñena vines grow on steep slate terraces called llicorella, producing concentrated, mineral reds.',
    heroImage: '/images/spain/wine/priorat-vinyes.jpg',
    body: [
      'Priorat was elevated to DOQ (Denominació d’Origen Qualificada) in 2009, reflecting its quality status. Yields are low and vineyard work is labour-intensive on the slopes.',
      'Blends often include Cabernet Sauvignon, Merlot and Syrah alongside the traditional Garnacha and Cariñena. The rough landscape is part of the identity of the wines.',
    ],
    highlights: ['Llicorella slate soils', 'Garnacha and Cariñena', 'Gratallops and hillside terraces'],
    practical: [
      { label: 'Region', value: 'Catalonia' },
      { label: 'Main grapes', value: 'Garnacha, Cariñena, Cabernet Sauvignon, Merlot, Syrah' },
    ],
    relatedDestinationIds: ['barcelona'],
  },
  {
    id: 'wine-albarino',
    category: 'wine',
    title: 'Albariño',
    subtitle: 'Atlantic whites from Galicia',
    description:
      'A white grape from Rías Baixas in Galicia, grown in the damp Atlantic northwest. Albariño wines are aromatic and fresh, with citrus and stone-fruit notes, and they pair naturally with seafood.',
    heroImage: '/images/spain/wine/albarino-vinedos.jpg',
    body: [
      'Granite soils, pergolas and humid conditions shape the vineyards around Cambados and the Rías Baixas. The grape is also grown in Portugal as Alvarinho.',
      'The wine is usually drunk young. Rías Baixas is a coastal wine culture, closely tied to shellfish and the Atlantic landscape.',
    ],
    highlights: ['Rías Baixas vineyards', 'Fresh Atlantic white', 'Seafood pairing'],
    practical: [
      { label: 'Region', value: 'Rías Baixas, Galicia' },
      { label: 'Main grape', value: 'Albariño' },
    ],
    relatedDestinationIds: [],
  },
];

const SPAIN_EXTRA_DISCOVERIES: SpainDiscovery[] = [
  {
    id: 'food-pulpo-a-la-gallega',
    category: 'food',
    title: 'Pulpo a la gallega',
    subtitle: 'Galician octopus with potato and paprika',
    description:
      'Boiled octopus served over potato with olive oil, coarse salt and paprika. The dish is associated with Galicia and with pulperías and fairs across Spain.',
    heroImage: '/images/spain/food/pulpo-a-la-gallega.jpg',
    body: [
      'Pulpo a la gallega - also called polbo á feira - is traditionally served on a wooden plate with potatoes, olive oil, salt and pimentón (paprika), often both sweet and hot.',
      'The octopus is cooked until tender and cut with scissors. It is a staple of Galician fairs and of Madrid tabernas alike.',
    ],
    highlights: ['Tender boiled octopus', 'Potato base', 'Pimentón and olive oil'],
    practical: [
      { label: 'Region', value: 'Galicia' },
      { label: 'Where to try', value: 'Galician markets and pulperías; octopus bars in Madrid' },
    ],
    relatedDestinationIds: ['madrid'],
  },
  {
    id: 'culture-flamenco',
    category: 'culture',
    title: 'Flamenco',
    subtitle: 'Song, dance and guitar from Andalusia',
    description:
      'Flamenco is a performing art of song (cante), dance (baile) and guitar (toque), developed in Andalusia and recognised by UNESCO as intangible cultural heritage.',
    heroImage: '/images/spain/culture/flamenco-dancer.jpg',
    body: [
      'Flamenco has roots in Andalusian, Romani, Moorish and other traditions. Styles (palos) differ in rhythm and mood, from the deep siguiriyas to the festive sevillanas and bulerías.',
      'In Seville, Triana and the tablaos are places to see it, but the tradition is also social: peñas, festivals and family gatherings.',
    ],
    highlights: ['Cante, baile and toque', 'Andalusian heritage', 'Triana and Seville tablaos'],
    practical: [
      { label: 'Region', value: 'Andalusia' },
      { label: 'Where to see it', value: 'Seville tablaos, peñas and festivals' },
    ],
    relatedDestinationIds: ['seville'],
  },
  {
    id: 'food-jamon-iberico',
    category: 'food',
    title: 'Jamón ibérico',
    subtitle: 'Cured ham from the Iberian pig',
    description:
      'Thin slices of cured Iberian ham, served at room temperature. Labels indicate the breed share and feeding regime, from cebo to bellota.',
    heroImage: '/images/spain/food/jamon-iberico.jpg',
    body: [
      'Jamón ibérico comes from Iberian pigs and is cured for many months. “Cebo” pigs are fed on grain, while “bellota” pigs finish on acorns in the dehesa. Breed percentage and feeding are both printed on the label.',
      'It is a fixture of Spanish bars and family tables, often served with bread, olive oil or a glass of dry sherry. Hand-cut slices are prized over machine-cut ones.',
    ],
    highlights: ['Thin hand-cut slices', 'Cebo vs bellota labels', 'Pair with dry sherry or bread'],
    practical: [
      { label: 'Region', value: 'Spain-wide; Salamanca, Extremadura and Andalusia are well known' },
      { label: 'Serving', value: 'Room temperature, thinly sliced' },
    ],
    relatedDestinationIds: ['madrid', 'seville'],
  },
  {
    id: 'food-croquetas',
    category: 'food',
    title: 'Croquetas',
    subtitle: 'Creamy fried Spanish snacks',
    description:
      'Croquettes made from a thick béchamel with ham, salt cod or other fillings, breaded and fried until crisp.',
    heroImage: '/images/spain/food/croquetas.jpg',
    body: [
      'Croquetas are a standard tapa and bar snack. The filling is cooked into a stiff béchamel, chilled, shaped, then breaded and fried. Common versions use jamón, salt cod, chicken or cheese.',
      'They are best eaten hot, ideally as part of a tapas spread rather than as a main dish.',
    ],
    highlights: ['Crisp breadcrumb shell', 'Jamón or salt-cod fillings', 'Classic tapa'],
    practical: [
      { label: 'Region', value: 'Spain-wide' },
      { label: 'How to order', value: 'As a tapa or ración with other small plates' },
    ],
    relatedDestinationIds: ['madrid'],
  },
  {
    id: 'food-queso-manchego',
    category: 'food',
    title: 'Queso Manchego',
    subtitle: 'Sheep’s-milk cheese from La Mancha',
    description:
      'Firm sheep’s-milk cheese from La Mancha, made with Manchega sheep milk. The rind shows a basket-weave pattern; the inside ranges from mellow and creamy to dense and sharp with age.',
    heroImage: '/images/spain/food/queso-manchego.jpg',
    body: [
      'Manchego is protected by a Spanish denomination of origin and is one of the country’s best-known cheeses. It is made from the milk of Manchega sheep and aged for different periods, from young (semi-curado) to long-cured.',
      'Serve it with membrillo (quince paste), nuts or a Spanish red wine. It is also common on tapas boards and in sandwiches.',
    ],
    highlights: ['Manchega sheep milk', 'Ages from semi-curado to viejo', 'Serve with membrillo'],
    practical: [
      { label: 'Region', value: 'La Mancha' },
      { label: 'Pairing', value: 'Quince paste, almonds, Tempranillo' },
    ],
    relatedDestinationIds: ['madrid'],
  },
  {
    id: 'food-turron',
    category: 'food',
    title: 'Turrón',
    subtitle: 'Spanish almond nougat',
    description:
      'Sweet almond nougat traditionally eaten at Christmas. The two classic styles are soft Jijona and hard Alicante.',
    heroImage: '/images/spain/food/turron.jpg',
    body: [
      'Turrón is made from almonds, honey and sugar. Jijona (turrón blando) is soft and marzipan-like; Alicante (turrón duro) is brittle with visible whole almonds. Other versions include chocolate, egg yolk or nuts.',
      'It is a Christmas staple and is sold in specialist turronerías, often alongside other sweets.',
    ],
    highlights: ['Jijona (soft) and Alicante (hard)', 'Almonds, honey and sugar', 'Christmas tradition'],
    practical: [
      { label: 'Region', value: 'Jijona and Alicante, Valencian Community' },
      { label: 'When', value: 'Especially at Christmas' },
    ],
    relatedDestinationIds: ['valencia'],
  },
  {
    id: 'culture-semana-santa',
    category: 'culture',
    title: 'Semana Santa',
    subtitle: 'Holy Week processions',
    description:
      'Holy Week processions of brotherhoods carrying floats (pasos) through Spanish cities. Seville is among the most famous, but almost every region has its own traditions.',
    heroImage: '/images/spain/culture/semana-santa.jpg',
    body: [
      'Semana Santa is the week before Easter. Religious brotherhoods (hermandades) carry images of Christ and the Virgin through the streets, often accompanied by music, incense and long processions that last hours.',
      'Seville, Málaga, Valladolid and many smaller towns have strong traditions. Crowds are large; book accommodation early and respect the routes and barriers.',
    ],
    highlights: ['Nazarenos and pasos', 'Seville, Málaga and Valladolid', 'Music and silence'],
    practical: [
      { label: 'Region', value: 'Spain-wide, especially Andalusia' },
      { label: 'When', value: 'The week before Easter' },
    ],
    relatedDestinationIds: ['seville', 'granada'],
  },
  {
    id: 'culture-la-tomatina',
    category: 'culture',
    title: 'La Tomatina',
    subtitle: 'The tomato fight in Buñol',
    description:
      'A public tomato fight held in Buñol on the last Wednesday of August. The town is in Valencia province, and participants are advised to wear clothes they can discard.',
    heroImage: '/images/spain/culture/la-tomatina.jpg',
    body: [
      'La Tomatina is a ticketed event in Buñol, with trucks bringing tomatoes into the streets for the fight. It is short, crowded and messy.',
      'Protect your phone and eyes, wear old shoes and expect the town to be busy. The event is usually held during the August festivities.',
    ],
    highlights: ['Last Wednesday of August', 'Buñol, Valencia', 'Protect phones and eyes'],
    practical: [
      { label: 'Region', value: 'Buñol, Valencian Community' },
      { label: 'When', value: 'Last Wednesday of August' },
    ],
    relatedDestinationIds: ['valencia'],
  },
  {
    id: 'culture-las-fallas',
    category: 'culture',
    title: 'Las Fallas',
    subtitle: 'Valencia’s March festival',
    description:
      'Valencia’s March festival of giant cardboard sculptures, fireworks, music and street celebrations. The fallas are burned on the night of 19 March.',
    heroImage: '/images/spain/culture/las-fallas.jpg',
    body: [
      'Neighbourhoods build large satirical falla monuments during the year, with a figure for the Virgin Mary (the “mascletà” fireworks run daily). On the Nit de la Cremà, they are set alight.',
      'The festival is loud and crowded, with gunpowder smoke, music and street food. Many locals wear traditional dress.',
    ],
    highlights: ['March in Valencia', 'Falla monuments and mascletà', 'Nit de la Cremà'],
    practical: [
      { label: 'Region', value: 'Valencia' },
      { label: 'When', value: 'Around 19 March' },
    ],
    relatedDestinationIds: ['valencia'],
  },
  {
    id: 'culture-feria-de-abril',
    category: 'culture',
    title: 'Feria de Abril',
    subtitle: 'Seville’s spring fair',
    description:
      'Seville’s spring fair, with rows of casetas, flamenco, horses and sherry. It follows Semana Santa, usually in April.',
    heroImage: '/images/spain/culture/feria-de-abril.jpg',
    body: [
      'The Feria de Abril began as a livestock fair and is now a vast social event across the river from Seville’s centre. Private casetas are hosted by families, clubs and associations; some are public.',
      'Expect flamenco dresses, horseback riding, sevillanas, rebujito and late nights. The lighting of the portada marks the opening.',
    ],
    highlights: ['Casetas and rebujito', 'Flamenco and horses', 'Seville, Andalusia'],
    practical: [
      { label: 'Region', value: 'Seville' },
      { label: 'When', value: 'Usually April, after Semana Santa' },
    ],
    relatedDestinationIds: ['seville'],
  },
  {
    id: 'culture-talavera-ceramics',
    category: 'culture',
    title: 'Talavera pottery',
    subtitle: 'Spanish ceramic tradition',
    description:
      'Glazed ceramics from Talavera de la Reina and El Puente del Arzobispo, traditionally decorated in blue, white, yellow, green and orange.',
    heroImage: '/images/spain/culture/talavera-ceramics.jpg',
    body: [
      'Talavera pottery is hand-painted and fired, producing tiles, plates, vases and architectural decoration. The craft is shared with Puebla in Mexico, and was recognised by UNESCO as intangible cultural heritage in 2019.',
      'Look for workshops and tile panels in Talavera de la Reina, and in older buildings across Spain where the tiles have been preserved.',
    ],
    highlights: ['Talavera de la Reina', 'Hand-painted tiles', 'UNESCO intangible heritage (2019)'],
    practical: [
      { label: 'Region', value: 'Castile-La Mancha' },
      { label: 'Where to see it', value: 'Talavera de la Reina workshops and historic buildings' },
    ],
    relatedDestinationIds: ['madrid'],
  },
];

export const SPAIN_DISCOVERIES: SpainDiscovery[] = [
  ...SPAIN_WINE_DISCOVERIES,
  ...SPAIN_EXTRA_DISCOVERIES,
  ...[...foodGroups.entries()].map(([key, group]) =>
    toDiscovery('food', key, group, 'A Spanish dish to seek out'),
  ),
  ...[...artGroups.entries()].map(([key, group]) =>
    toDiscovery('art', key, group, 'Art and architecture in Spain'),
  ),
  ...[...cultureGroups.entries()].map(([key, group]) =>
    toDiscovery('culture', key, group, 'Local culture and neighbourhood life'),
  ),
].sort((a, b) => a.category.localeCompare(b.category) || a.title.localeCompare(b.title));

export function getSpainDiscovery(id: string): SpainDiscovery | undefined {
  return SPAIN_DISCOVERIES.find((discovery) => discovery.id === id);
}

export function getRelatedSpainDiscoveries(id: string, limit = 3): SpainDiscovery[] {
  const current = getSpainDiscovery(id);
  if (!current) return [];
  return SPAIN_DISCOVERIES.filter(
    (discovery) =>
      discovery.id !== id &&
      (discovery.category === current.category ||
        discovery.relatedDestinationIds.some((destinationId) =>
          current.relatedDestinationIds.includes(destinationId),
        )),
  ).slice(0, limit);
}

export function getPreviousSpainDiscoveryId(id: string): string | undefined {
  const index = SPAIN_DISCOVERIES.findIndex((discovery) => discovery.id === id);
  return index > 0 ? SPAIN_DISCOVERIES[index - 1].id : undefined;
}

export function getNextSpainDiscoveryId(id: string): string | undefined {
  const index = SPAIN_DISCOVERIES.findIndex((discovery) => discovery.id === id);
  return index >= 0 && index < SPAIN_DISCOVERIES.length - 1
    ? SPAIN_DISCOVERIES[index + 1].id
    : undefined;
}
