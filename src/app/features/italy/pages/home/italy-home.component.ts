import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';
import { ItalySafeImageDirective } from '../../components/safe-image/italy-safe-image.directive';
import { DESTINATION_DETAILS } from '../../data/destination-details.data';
import { EXPERIENCE_DETAILS, ExperienceCategory } from '../../data/experience-details.data';

interface HeritageFact {
  value: string;
  label: string;
  detail: string;
}

interface CultureNote {
  title: string;
  text: string;
  image?: string;
  alt?: string;
  link?: string[];
  linkLabel?: string;
}

const CATEGORY_LABELS: Record<ExperienceCategory, string> = {
  'food-wine': 'Food & Wine',
  'art-culture': 'Art & Culture',
  'coast-beaches': 'Coast & Beaches',
  'mountains-lakes': 'Mountains & Lakes',
};

@Component({
  selector: 'app-italy-home',
  standalone: true,
  imports: [RouterLink, RevealOnScrollDirective, ItalySafeImageDirective],
  templateUrl: './italy-home.component.html',
  styleUrl: './italy-home.component.css',
})
export class ItalyHomeComponent {
  readonly destinations = DESTINATION_DETAILS;
  readonly experiences = EXPERIENCE_DETAILS.filter((experience) => experience.kind === 'guide');

  readonly heritageFacts: HeritageFact[] = [
    {
      value: '20',
      label: 'Regions',
      detail: 'Twenty regions, from Alpine valleys to Sicilian shores, each with its own kitchen and dialect.',
    },
    {
      value: '753 BC',
      label: 'Traditional founding of Rome',
      detail: 'The legendary date of Romulus and Remus, at the heart of a city layered with nearly three millennia of history.',
    },
    {
      value: '1861',
      label: 'Italian unification',
      detail: 'The Kingdom of Italy was proclaimed; Rome became the capital in 1871.',
    },
    {
      value: '2010',
      label: 'Mediterranean diet',
      detail: 'Inscribed by UNESCO as intangible cultural heritage, recognising a way of eating rooted in the region.',
    },
  ];

  readonly cultureNotes: CultureNote[] = [
    {
      title: 'A table worth travelling for',
      text: 'Regional cooking changes at almost every border: Tuscan steak, Ligurian farinata, Milanese panettone. Food is one of the clearest maps of Italy.',
      image: '/images/italy/food/bistecca-alla-fiorentina.jpg',
      alt: 'Bistecca alla Fiorentina, a thick grilled T-bone steak',
    },
    {
      title: 'Architecture as a timeline',
      text: 'Roman ruins, Byzantine domes, Romanesque squares, Renaissance palazzi and modernist stations often share the same street.',
      image: '/images/italy/destinations/rome/rome-colosseum.jpg',
      alt: 'The Colosseum and the Roman Forum in Rome',
      link: ['/italy/destinations', 'florence'],
      linkLabel: 'See Florence',
    },
    {
      title: 'Landscapes that change by the kilometre',
      text: 'Alpine lakes, Po-valley plains, Apennine ridges, volcanic south and long Mediterranean coasts fit into one narrow peninsula.',
      image: '/images/italy/culture/dolomites-landscape.jpg',
      alt: 'The Tre Cime di Lavaredo in the Dolomites',
      link: ['/italy/destinations', 'cinque-terre'],
      linkLabel: 'See Cinque Terre',
    },
    {
      title: 'Sweet traditions',
      text: 'Panettone at Christmas, colomba at Easter, gelato almost any day: Italy turns seasonal ingredients into shared rituals.',
      image: '/images/italy/food/panettone.jpg',
      alt: 'Sliced panettone with candied fruit',
    },
  ];

  categoryLabel(category: ExperienceCategory): string {
    return CATEGORY_LABELS[category];
  }
}
