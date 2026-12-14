import { DESTINATION_DETAILS, DestinationDetail } from './destination-details.data';

export interface ItalyDestinationListing extends DestinationDetail {
  region: string;
  landmarks: string[];
  dishes: string[];
  bestTimeToVisit: string;
  recommendedDuration: string;
}

const DESTINATION_REGIONS: Record<string, string> = {
  rome: 'Lazio',
  venice: 'Veneto',
  florence: 'Tuscany',
  milan: 'Lombardy',
  amalfi: 'Campania',
  'cinque-terre': 'Liguria',
};

export function getDestinationRegion(id: string): string {
  return DESTINATION_REGIONS[id] ?? 'Italy';
}

export const ITALY_DESTINATION_LISTINGS: ItalyDestinationListing[] = DESTINATION_DETAILS.map(
  (destination) => ({
    ...destination,
    region: getDestinationRegion(destination.id),
    landmarks: destination.famousPlaces.map((place) => place.name),
    dishes: destination.food.map((food) => food.name),
    bestTimeToVisit: destination.goodToKnow.bestTimeToVisit,
    recommendedDuration: destination.goodToKnow.recommendedStay,
  }),
);

export function getItalyDestinationListing(id: string): ItalyDestinationListing | undefined {
  return ITALY_DESTINATION_LISTINGS.find((destination) => destination.id === id);
}
