import { Component, Input } from '@angular/core';

export type FeatureCardTone = 'green' | 'terracotta' | 'gold' | 'clay';

@Component({
  selector: 'app-feature-card',
  standalone: true,
  imports: [],
  templateUrl: './feature-card.component.html',
  styleUrl: './feature-card.component.scss',
})
export class FeatureCardComponent {
  @Input() icon = '🌿';
  @Input() title = '';
  @Input() description = '';
  @Input() tone: FeatureCardTone = 'green';
}
