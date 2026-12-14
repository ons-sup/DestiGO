import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ItalySafeImageDirective } from '../../components/safe-image/italy-safe-image.directive';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';
import {
  ITALY_ABOUT_SECTIONS,
  ITALY_PRACTICAL_FACTS,
} from '../../data/italy-about.data';

@Component({
  selector: 'app-italy-about',
  standalone: true,
  imports: [RouterLink, ItalySafeImageDirective, RevealOnScrollDirective],
  templateUrl: './italy-about.component.html',
  styleUrl: './italy-about.component.css',
})
export class ItalyAboutComponent {
  readonly sections = ITALY_ABOUT_SECTIONS;
  readonly practicalFacts = ITALY_PRACTICAL_FACTS;
}
