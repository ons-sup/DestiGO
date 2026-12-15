export interface SpainDestinationEditorial {
  id: string;
  thingsToDo: string[];
  localContext: string;
}

export const SPAIN_DESTINATION_EDITORIALS: SpainDestinationEditorial[] = [
  {
    id: 'madrid',
    thingsToDo: [
      'Spend a day in the Prado, Reina Sofía and Thyssen museum triangle.',
      'Walk Retiro Park and the Crystal Palace.',
      'Eat a late tapas dinner around La Latina or Malasaña.',
      'Take a day trip to Toledo or Segovia by train.',
    ],
    localContext:
      'Madrid became the court capital in the 16th century and sits near the geographic centre of Spain. Meals run late, museums close on some weekdays, and the city rewards walking between neighbourhoods rather than only between monuments.',
  },
  {
    id: 'barcelona',
    thingsToDo: [
      'Visit the Sagrada Família and at least one other Gaudí site.',
      'Wander the Gothic Quarter and El Born.',
      'Swim or walk at Barceloneta and eat seafood nearby.',
      'Ride to Montjuïc for museums and city views.',
    ],
    localContext:
      'Barcelona is the capital of Catalonia, where Catalan is co-official alongside Spanish. The 1992 Olympics reshaped the waterfront, and the city is known for modernist architecture, a strong food market culture and busy beaches.',
  },
  {
    id: 'seville',
    thingsToDo: [
      'Explore the Alcázar and the cathedral, including the Giralda.',
      'Cross the river to Triana for ceramics and flamenco.',
      'Order tapas in Santa Cruz or the Macarena.',
      'Walk Plaza de España and María Luisa Park.',
    ],
    localContext:
      'Seville is the heart of Andalusia and a capital of flamenco. Semana Santa and the Feria de Abril are major local events, summer heat is intense, and the pace shifts to evening paseo and late dinners.',
  },
  {
    id: 'valencia',
    thingsToDo: [
      'Visit the City of Arts and Sciences.',
      'Shop or snack at the Central Market and see La Lonja.',
      'Rent a bike for the Turia Gardens.',
      'Eat paella at lunch in the city or near Albufera.',
    ],
    localContext:
      'Valencia is Spain’s third-largest city and one of the homes of paella. The Turia river was diverted after a devastating flood in 1957 and became the long green park that now crosses the city. Las Fallas fills the streets each March.',
  },
  {
    id: 'granada',
    thingsToDo: [
      'Book the Alhambra and Generalife in advance.',
      'Climb to the Albaicín and Sacromonte viewpoints.',
      'Try free tapas with drinks in the city centre.',
      'Use the Sierra Nevada for hiking or winter sport.',
    ],
    localContext:
      'Granada was the last Moorish kingdom in Iberia, surrendered in 1492. The city is now a lively university town, and the Alhambra is one of the most visited monuments in Spain; tickets often sell out well ahead.',
  },
  {
    id: 'mallorca',
    thingsToDo: [
      'Tour the cathedral and the old town of Palma.',
      'Drive or hike in the Serra de Tramuntana.',
      'Swim at Cala Mondragó and the south-east coves.',
      'Take the historic train from Palma to Sóller.',
    ],
    localContext:
      'Mallorca is the largest of the Balearic Islands, where Catalan is spoken alongside Spanish. Mass tourism along parts of the coast contrasts with protected mountains and cove landscapes inland and in the south-east.',
  },
];

export function getSpainDestinationEditorial(
  id: string,
): SpainDestinationEditorial | undefined {
  return SPAIN_DESTINATION_EDITORIALS.find((editorial) => editorial.id === id);
}
