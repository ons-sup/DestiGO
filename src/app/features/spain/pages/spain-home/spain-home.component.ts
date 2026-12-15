import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Destination } from '../../models/destination.model';
import { SPAIN_DATA } from '../../data/spain.data';
import { HeroComponent } from '../../components/hero/hero.component';
import { IntroComponent } from '../../components/intro/intro.component';
import { DestinationCardComponent } from '../../components/destination-card/destination-card.component';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';
import { SafeImageComponent } from '../../components/safe-image/safe-image.component';

interface CultureNote {
  id: string;
  title: string;
  body: string;
  image: string;
}

interface HeritageStat {
  label: string;
  value: string;
  detail: string;
}

@Component({
  selector: 'app-spain-home',
  standalone: true,
  imports: [
    RouterLink,
    HeroComponent,
    IntroComponent,
    DestinationCardComponent,
    RevealOnScrollDirective,
    SafeImageComponent,
  ],
  templateUrl: './spain-home.component.html',
  styleUrl: './spain-home.component.css',
})
export class SpainHomeComponent {
  readonly countryName = SPAIN_DATA.name;
  readonly countryTagline = SPAIN_DATA.tagline;
  readonly countryImage = '/images/spain/hero.webp';
  readonly introduction = SPAIN_DATA.introduction;
  readonly destinations: Destination[] = SPAIN_DATA.destinations;
  readonly regions = [...new Set(this.destinations.map((destination) => destination.region))]
    .sort()
    .map((region) => ({
      name: region,
      destinations: this.destinations.filter((destination) => destination.region === region),
    }));
  readonly introImage = SPAIN_DATA.image;

  readonly placesToVisit: string[] = [
    ...new Set(SPAIN_DATA.destinations.flatMap((d) => d.landmarks)),
  ].slice(0, 4);

  readonly experiencesImage =
    SPAIN_DATA.destinations.find((d) => d.id === 'barcelona')?.image ??
    SPAIN_DATA.destinations[0]?.image ??
    '';

  readonly heritageStats: HeritageStat[] = [
    {
      label: 'UNESCO Sites',
      value: '49',
      detail: 'UNESCO World Heritage sites, from the Alhambra to Sagrada Família',
    },
    {
      label: 'Regions',
      value: '17',
      detail: 'From the Pyrenees to the Costa del Sol, each region has its own identity',
    },
    {
      label: 'Destinations',
      value: '6+',
      detail: 'Madrid, Barcelona, Seville, Valencia, Granada, Mallorca, and more',
    },
  ];

  readonly cultureNotes: CultureNote[] = [
    {
      id: 'flamenco',
      title: 'Flamenco, Andalusian soul',
      body: 'Born in Andalusia, flamenco blends song, dance, and guitar in an intense expression inscribed on UNESCO\'s intangible cultural heritage list.',
      image: '/images/spain/attractions/triana.webp',
    },
    {
      id: 'gaudi',
      title: "Gaudí's legacy",
      body: 'Barcelona celebrates modernist architecture with the Sagrada Família, Park Güell, and Casa Batlló, symbols of a unique style worldwide.',
      image: '/images/spain/attractions/sagrada-familia.webp',
    },
    {
      id: 'tapas',
      title: 'Gastronomy and tapas',
      body: 'From Madrid\'s bars to Valencia\'s markets, tapas and paella culture rhythm daily Spanish life.',
      image: '/images/spain/food/paella.webp',
    },
  ];

  readonly featuredExperiences = [
    {
      id: 'tapas-tour-madrid',
      title: 'Tapas Tour in Madrid',
      description: 'Taste the best tapas in the capital with a local guide.',
      image: '/images/spain/experiences/tapas-tour-madrid.webp',
      category: 'Gastronomy',
      destination: 'Madrid',
    },
    {
      id: 'sagrada-familia-tour',
      title: 'Sagrada Família Guided Tour',
      description: "Discover Gaudí's masterpiece with an expert architect.",
      image: '/images/spain/experiences/sagrada-familia-tour.webp',
      category: 'Art & Culture',
      destination: 'Barcelona',
    },
    {
      id: 'alhambra-tour',
      title: 'Alhambra Guided Visit',
      description: 'Explore the Moorish palace of Granada and its gardens.',
      image: '/images/spain/experiences/alhambra-tour.webp',
      category: 'History',
      destination: 'Granada',
    },
  ];

  readonly featuredDestinations = SPAIN_DATA.destinations.slice(0, 3);

  cultureDestination(id: string): string {
    const map: Record<string, string> = {
      flamenco: 'seville',
      gaudi: 'barcelona',
      tapas: 'madrid',
    };
    return map[id] ?? '';
  }
}
